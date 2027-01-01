(()=>{globalThis.document||={getElementById:()=>null,createElement:()=>({getContext:()=>null,style:{}}),createElementNS:()=>({style:{}}),querySelectorAll:()=>[],body:{dataset:{}},addEventListener(){},baseURI:""};globalThis.Image||=class{decode(){return Promise.resolve()}};globalThis.innerWidth||=400;globalThis.innerHeight||=800;globalThis.window||=globalThis;globalThis.localStorage||={getItem:()=>null,setItem(){}};var Pa=0,Oo=1,$t=2;var js=1;var Js=100;var $s=204,za=205;var Zs=0,Qs=1,eo=2,zi=3,to=4,no=5,io=6,ao=7,fh=0;var so="attached",ph="detached",Go=300;var Li=1e3,fi=1001,oo=1002,La=1003;var Qa=1006;var mh=1008;var gh=1009;var es=1015;var Gi=1023;var Hi=2300,Ha=2301,la=2302,ro=2400,ho=2401,lo=2402;var yh=0;var Vo="",Pe="srgb",Wo="srgb-linear",qo="linear",Da="srgb";var pn=7680;var co=519;var uo=35044;var An=2e3,Fa=2001,Cn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,o=a.length;s<o;s++)a[s].call(this,e);e.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fo=1234567,Xo=Math.PI/180,Ko=180/Math.PI;function Zt(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_e[t&255]+_e[t>>8&255]+_e[t>>16&255]+_e[t>>24&255]+"-"+_e[e&255]+_e[e>>8&255]+"-"+_e[e>>16&15|64]+_e[e>>24&255]+"-"+_e[n&63|128]+_e[n>>8&255]+"-"+_e[n>>16&255]+_e[n>>24&255]+_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]).toLowerCase()}function ke(t,e,n){return Math.max(e,Math.min(n,t))}function ts(t,e){return(t%e+e)%e}function wh(t,e,n,i,a){return i+(t-e)*(a-i)/(n-e)}function bh(t,e,n){return t!==e?(n-t)/(e-t):0}function Vn(t,e,n){return(1-n)*t+n*e}function vh(t,e,n,i){return Vn(t,e,1-Math.exp(-n*i))}function xh(t,e=1){return e-Math.abs(ts(t,e*2)-e)}function Mh(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function _h(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Th(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Sh(t,e){return t+Math.random()*(e-t)}function Eh(t){return t*(.5-Math.random())}function Ah(t){t!==void 0&&(fo=t);let e=fo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kh(t){return t*Xo}function Ch(t){return t*Ko}function Rh(t){return(t&t-1)===0&&t!==0}function Ih(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Ph(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function zh(t,e,n,i,a){let s=Math.cos,o=Math.sin,r=s(n/2),h=o(n/2),d=s((e+i)/2),c=o((e+i)/2),l=s((e-i)/2),f=o((e-i)/2),u=s((i-e)/2),p=o((i-e)/2);switch(a){case"XYX":t.set(r*c,h*l,h*f,r*d);break;case"YZY":t.set(h*f,r*c,h*l,r*d);break;case"ZXZ":t.set(h*l,h*f,r*c,r*d);break;case"XZX":t.set(r*c,h*p,h*u,r*d);break;case"YXY":t.set(h*u,r*c,h*p,r*d);break;case"ZYZ":t.set(h*p,h*u,r*c,r*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function En(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ae(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Kn={DEG2RAD:Xo,RAD2DEG:Ko,generateUUID:Zt,clamp:ke,euclideanModulo:ts,mapLinear:wh,inverseLerp:bh,lerp:Vn,damp:vh,pingpong:xh,smoothstep:Mh,smootherstep:_h,randInt:Th,randFloat:Sh,randFloatSpread:Eh,seededRandom:Ah,degToRad:kh,radToDeg:Ch,isPowerOfTwo:Rh,ceilPowerOfTwo:Ih,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:zh,normalize:Ae,denormalize:En},fe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*a+e.x,this.y=s*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},X=class t{constructor(e,n,i,a,s,o,r,h,d){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,o,r,h,d)}set(e,n,i,a,s,o,r,h,d){let c=this.elements;return c[0]=e,c[1]=a,c[2]=r,c[3]=n,c[4]=s,c[5]=h,c[6]=i,c[7]=o,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,a=n.elements,s=this.elements,o=i[0],r=i[3],h=i[6],d=i[1],c=i[4],l=i[7],f=i[2],u=i[5],p=i[8],w=a[0],b=a[3],m=a[6],v=a[1],M=a[4],y=a[7],_=a[2],g=a[5],E=a[8];return s[0]=o*w+r*v+h*_,s[3]=o*b+r*M+h*g,s[6]=o*m+r*y+h*E,s[1]=d*w+c*v+l*_,s[4]=d*b+c*M+l*g,s[7]=d*m+c*y+l*E,s[2]=f*w+u*v+p*_,s[5]=f*b+u*M+p*g,s[8]=f*m+u*y+p*E,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],h=e[6],d=e[7],c=e[8];return n*o*c-n*r*d-i*s*c+i*r*h+a*s*d-a*o*h}invert(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],h=e[6],d=e[7],c=e[8],l=c*o-r*d,f=r*h-c*s,u=d*s-o*h,p=n*l+i*f+a*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/p;return e[0]=l*w,e[1]=(a*d-c*i)*w,e[2]=(r*i-a*o)*w,e[3]=f*w,e[4]=(c*n-a*h)*w,e[5]=(a*s-r*n)*w,e[6]=u*w,e[7]=(i*h-d*n)*w,e[8]=(o*n-i*s)*w,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,o,r){let h=Math.cos(s),d=Math.sin(s);return this.set(i*h,i*d,-i*(h*o+d*r)+o+e,-a*d,a*h,-a*(-d*o+h*r)+r+n,0,0,1),this}scale(e,n){return this.premultiply(ca.makeScale(e,n)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,n){return this.premultiply(ca.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ca=new X;function Lh(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function po(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var We={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Da&&(t.r=bt(t.r),t.g=bt(t.g),t.b=bt(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Da&&(t.r=kn(t.r),t.g=kn(t.g),t.b=kn(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Vo?qo:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function bt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function kn(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var mo=[.64,.33,.3,.6,.15,.06],go=[.2126,.7152,.0722],yo=[.3127,.329],wo=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Wo]:{primaries:mo,whitePoint:yo,transfer:qo,toXYZ:wo,fromXYZ:bo,luminanceCoefficients:go,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:mo,whitePoint:yo,transfer:Da,toXYZ:wo,fromXYZ:bo,luminanceCoefficients:go,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var mn,Na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=po("canvas")),mn.width=e.width,mn.height=e.height;let i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mn}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=po("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let o=0;o<s.length;o++)s[o]=bt(s[o]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(bt(n[i]/255)*255):n[i]=bt(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hh=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Zt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let o=0,r=a.length;o<r;o++)a[o].isDataTexture?s.push(da(a[o].image)):s.push(da(a[o]))}else s=da(a);i.url=s}return n||(e.images[this.uuid]=i),i}};function da(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Na.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dh=0,Rt=class t extends Cn{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=fi,a=fi,s=Qa,o=mh,r=Gi,h=gh,d=t.DEFAULT_ANISOTROPY,c=Vo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Zt(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=r,this.internalFormat=null,this.type=h,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Go)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Go;Rt.DEFAULT_ANISOTROPY=1;var be=class t{constructor(e=0,n=0,i=0,a=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,a=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*a+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*a+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*a+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*a+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s,h=e.elements,d=h[0],c=h[4],l=h[8],f=h[1],u=h[5],p=h[9],w=h[2],b=h[6],m=h[10];if(Math.abs(c-f)<.01&&Math.abs(l-w)<.01&&Math.abs(p-b)<.01){if(Math.abs(c+f)<.1&&Math.abs(l+w)<.1&&Math.abs(p+b)<.1&&Math.abs(d+u+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(d+1)/2,y=(u+1)/2,_=(m+1)/2,g=(c+f)/4,E=(l+w)/4,I=(p+b)/4;return M>y&&M>_?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=g/i,s=E/i):y>_?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=g/a,s=I/a):_<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(_),i=E/s,a=I/s),this.set(i,a,s,n),this}let v=Math.sqrt((b-p)*(b-p)+(l-w)*(l-w)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(b-p)/v,this.y=(l-w)/v,this.z=(f-c)/v,this.w=Math.acos((d+u+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var se=class{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,o,r){let h=i[a+0],d=i[a+1],c=i[a+2],l=i[a+3],f=s[o+0],u=s[o+1],p=s[o+2],w=s[o+3];if(r===0){e[n+0]=h,e[n+1]=d,e[n+2]=c,e[n+3]=l;return}if(r===1){e[n+0]=f,e[n+1]=u,e[n+2]=p,e[n+3]=w;return}if(l!==w||h!==f||d!==u||c!==p){let b=1-r,m=h*f+d*u+c*p+l*w,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let _=Math.sqrt(M),g=Math.atan2(_,m*v);b=Math.sin(b*g)/_,r=Math.sin(r*g)/_}let y=r*v;if(h=h*b+f*y,d=d*b+u*y,c=c*b+p*y,l=l*b+w*y,b===1-r){let _=1/Math.sqrt(h*h+d*d+c*c+l*l);h*=_,d*=_,c*=_,l*=_}}e[n]=h,e[n+1]=d,e[n+2]=c,e[n+3]=l}static multiplyQuaternionsFlat(e,n,i,a,s,o){let r=i[a],h=i[a+1],d=i[a+2],c=i[a+3],l=s[o],f=s[o+1],u=s[o+2],p=s[o+3];return e[n]=r*p+c*l+h*u-d*f,e[n+1]=h*p+c*f+d*l-r*u,e[n+2]=d*p+c*u+r*f-h*l,e[n+3]=c*p-r*l-h*f-d*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,a=e._y,s=e._z,o=e._order,r=Math.cos,h=Math.sin,d=r(i/2),c=r(a/2),l=r(s/2),f=h(i/2),u=h(a/2),p=h(s/2);switch(o){case"XYZ":this._x=f*c*l+d*u*p,this._y=d*u*l-f*c*p,this._z=d*c*p+f*u*l,this._w=d*c*l-f*u*p;break;case"YXZ":this._x=f*c*l+d*u*p,this._y=d*u*l-f*c*p,this._z=d*c*p-f*u*l,this._w=d*c*l+f*u*p;break;case"ZXY":this._x=f*c*l-d*u*p,this._y=d*u*l+f*c*p,this._z=d*c*p+f*u*l,this._w=d*c*l-f*u*p;break;case"ZYX":this._x=f*c*l-d*u*p,this._y=d*u*l+f*c*p,this._z=d*c*p-f*u*l,this._w=d*c*l+f*u*p;break;case"YZX":this._x=f*c*l+d*u*p,this._y=d*u*l+f*c*p,this._z=d*c*p-f*u*l,this._w=d*c*l-f*u*p;break;case"XZY":this._x=f*c*l-d*u*p,this._y=d*u*l-f*c*p,this._z=d*c*p+f*u*l,this._w=d*c*l+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],a=n[4],s=n[8],o=n[1],r=n[5],h=n[9],d=n[2],c=n[6],l=n[10],f=i+r+l;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-h)*u,this._y=(s-d)*u,this._z=(o-a)*u}else if(i>r&&i>l){let u=2*Math.sqrt(1+i-r-l);this._w=(c-h)/u,this._x=.25*u,this._y=(a+o)/u,this._z=(s+d)/u}else if(r>l){let u=2*Math.sqrt(1+r-i-l);this._w=(s-d)/u,this._x=(a+o)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+l-i-r);this._w=(o-a)/u,this._x=(s+d)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,a=e._y,s=e._z,o=e._w,r=n._x,h=n._y,d=n._z,c=n._w;return this._x=i*c+o*r+a*d-s*h,this._y=a*c+o*h+s*r-i*d,this._z=s*c+o*d+i*h-a*r,this._w=o*c-i*r-a*h-s*d,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,a=this._y,s=this._z,o=this._w,r=o*e._w+i*e._x+a*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=i,this._y=a,this._z=s,this;let h=1-r*r;if(h<=Number.EPSILON){let u=1-n;return this._w=u*o+n*this._w,this._x=u*i+n*this._x,this._y=u*a+n*this._y,this._z=u*s+n*this._z,this.normalize(),this}let d=Math.sqrt(h),c=Math.atan2(d,r),l=Math.sin((1-n)*c)/d,f=Math.sin(n*c)/d;return this._w=o*l+this._w*f,this._x=i*l+this._x*f,this._y=a*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(vo.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(vo.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,a=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,a=this.z,s=e.x,o=e.y,r=e.z,h=e.w,d=2*(o*a-r*i),c=2*(r*n-s*a),l=2*(s*i-o*n);return this.x=n+h*d+o*l-r*c,this.y=i+h*c+r*d-s*l,this.z=a+h*l+s*c-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,a=e.y,s=e.z,o=n.x,r=n.y,h=n.z;return this.x=a*h-s*r,this.y=s*o-i*h,this.z=i*r-a*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new S,vo=new se,It=class{constructor(e=new S(1/0,1/0,1/0),n=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ze.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ze.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ze.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,Ze):Ze.fromBufferAttribute(s,o),Ze.applyMatrix4(e.matrixWorld),this.expandByPoint(Ze);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pi.copy(i.boundingBox)),pi.applyMatrix4(e.matrixWorld),this.union(pi)}let a=e.children;for(let s=0,o=a.length;s<o;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ze),Ze.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),mi.subVectors(this.max,Un),gn.subVectors(e.a,Un),yn.subVectors(e.b,Un),wn.subVectors(e.c,Un),Tt.subVectors(yn,gn),St.subVectors(wn,yn),Gt.subVectors(gn,wn);let n=[0,-Tt.z,Tt.y,0,-St.z,St.y,0,-Gt.z,Gt.y,Tt.z,0,-Tt.x,St.z,0,-St.x,Gt.z,0,-Gt.x,-Tt.y,Tt.x,0,-St.y,St.x,0,-Gt.y,Gt.x,0];return!fa(n,gn,yn,wn,mi)||(n=[1,0,0,0,1,0,0,0,1],!fa(n,gn,yn,wn,mi))?!1:(gi.crossVectors(Tt,St),n=[gi.x,gi.y,gi.z],fa(n,gn,yn,wn,mi))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ze).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ze).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pt=[new S,new S,new S,new S,new S,new S,new S,new S],Ze=new S,pi=new It,gn=new S,yn=new S,wn=new S,Tt=new S,St=new S,Gt=new S,Un=new S,mi=new S,gi=new S,Vt=new S;function fa(t,e,n,i,a){for(let s=0,o=t.length-3;s<=o;s+=3){Vt.fromArray(t,s);let r=a.x*Math.abs(Vt.x)+a.y*Math.abs(Vt.y)+a.z*Math.abs(Vt.z),h=e.dot(Vt),d=n.dot(Vt),c=i.dot(Vt);if(Math.max(-Math.max(h,d,c),Math.min(h,d,c))>r)return!1}return!0}var Fh=new It,Bn=new S,pa=new S,Xe=class{constructor(e=new S,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Fh.setFromPoints(e).getCenter(i);let a=0;for(let s=0,o=e.length;s<o;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bn.subVectors(e,this.center);let n=Bn.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Bn,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bn.copy(e.center).add(pa)),this.expandByPoint(Bn.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mt=new S,ma=new S,yi=new S,Et=new S,ga=new S,wi=new S,ya=new S,Wn=class{constructor(e=new S,n=new S(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mt)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=mt.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mt.copy(this.origin).addScaledVector(this.direction,n),mt.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){ma.copy(e).add(n).multiplyScalar(.5),yi.copy(n).sub(e).normalize(),Et.copy(this.origin).sub(ma);let s=e.distanceTo(n)*.5,o=-this.direction.dot(yi),r=Et.dot(this.direction),h=-Et.dot(yi),d=Et.lengthSq(),c=Math.abs(1-o*o),l,f,u,p;if(c>0)if(l=o*h-r,f=o*r-h,p=s*c,l>=0)if(f>=-p)if(f<=p){let w=1/c;l*=w,f*=w,u=l*(l+o*f+2*r)+f*(o*l+f+2*h)+d}else f=s,l=Math.max(0,-(o*f+r)),u=-l*l+f*(f+2*h)+d;else f=-s,l=Math.max(0,-(o*f+r)),u=-l*l+f*(f+2*h)+d;else f<=-p?(l=Math.max(0,-(-o*s+r)),f=l>0?-s:Math.min(Math.max(-s,-h),s),u=-l*l+f*(f+2*h)+d):f<=p?(l=0,f=Math.min(Math.max(-s,-h),s),u=f*(f+2*h)+d):(l=Math.max(0,-(o*s+r)),f=l>0?s:Math.min(Math.max(-s,-h),s),u=-l*l+f*(f+2*h)+d);else f=o>0?-s:s,l=Math.max(0,-(o*f+r)),u=-l*l+f*(f+2*h)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,l),a&&a.copy(ma).addScaledVector(yi,f),u}intersectSphere(e,n){mt.subVectors(e.center,this.origin);let i=mt.dot(this.direction),a=mt.dot(mt)-i*i,s=e.radius*e.radius;if(a>s)return null;let o=Math.sqrt(s-a),r=i-o,h=i+o;return h<0?null:r<0?this.at(h,n):this.at(r,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,o,r,h,d=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,a=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,a=(e.min.x-f.x)*d),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>a||((s>i||isNaN(i))&&(i=s),(o<a||isNaN(a))&&(a=o),l>=0?(r=(e.min.z-f.z)*l,h=(e.max.z-f.z)*l):(r=(e.max.z-f.z)*l,h=(e.min.z-f.z)*l),i>h||r>a)||((r>i||i!==i)&&(i=r),(h<a||a!==a)&&(a=h),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,mt)!==null}intersectTriangle(e,n,i,a,s){ga.subVectors(n,e),wi.subVectors(i,e),ya.crossVectors(ga,wi);let o=this.direction.dot(ya),r;if(o>0){if(a)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Et.subVectors(this.origin,e);let h=r*this.direction.dot(wi.crossVectors(Et,wi));if(h<0)return null;let d=r*this.direction.dot(ga.cross(Et));if(d<0||h+d>o)return null;let c=-r*Et.dot(ya);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},G=class t{constructor(e,n,i,a,s,o,r,h,d,c,l,f,u,p,w,b){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,o,r,h,d,c,l,f,u,p,w,b)}set(e,n,i,a,s,o,r,h,d,c,l,f,u,p,w,b){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=a,m[1]=s,m[5]=o,m[9]=r,m[13]=h,m[2]=d,m[6]=c,m[10]=l,m[14]=f,m[3]=u,m[7]=p,m[11]=w,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,a=1/bn.setFromMatrixColumn(e,0).length(),s=1/bn.setFromMatrixColumn(e,1).length(),o=1/bn.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,a=e.y,s=e.z,o=Math.cos(i),r=Math.sin(i),h=Math.cos(a),d=Math.sin(a),c=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){let f=o*c,u=o*l,p=r*c,w=r*l;n[0]=h*c,n[4]=-h*l,n[8]=d,n[1]=u+p*d,n[5]=f-w*d,n[9]=-r*h,n[2]=w-f*d,n[6]=p+u*d,n[10]=o*h}else if(e.order==="YXZ"){let f=h*c,u=h*l,p=d*c,w=d*l;n[0]=f+w*r,n[4]=p*r-u,n[8]=o*d,n[1]=o*l,n[5]=o*c,n[9]=-r,n[2]=u*r-p,n[6]=w+f*r,n[10]=o*h}else if(e.order==="ZXY"){let f=h*c,u=h*l,p=d*c,w=d*l;n[0]=f-w*r,n[4]=-o*l,n[8]=p+u*r,n[1]=u+p*r,n[5]=o*c,n[9]=w-f*r,n[2]=-o*d,n[6]=r,n[10]=o*h}else if(e.order==="ZYX"){let f=o*c,u=o*l,p=r*c,w=r*l;n[0]=h*c,n[4]=p*d-u,n[8]=f*d+w,n[1]=h*l,n[5]=w*d+f,n[9]=u*d-p,n[2]=-d,n[6]=r*h,n[10]=o*h}else if(e.order==="YZX"){let f=o*h,u=o*d,p=r*h,w=r*d;n[0]=h*c,n[4]=w-f*l,n[8]=p*l+u,n[1]=l,n[5]=o*c,n[9]=-r*c,n[2]=-d*c,n[6]=u*l+p,n[10]=f-w*l}else if(e.order==="XZY"){let f=o*h,u=o*d,p=r*h,w=r*d;n[0]=h*c,n[4]=-l,n[8]=d*c,n[1]=f*l+w,n[5]=o*c,n[9]=u*l-p,n[2]=p*l-u,n[6]=r*c,n[10]=w*l+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nh,e,Uh)}lookAt(e,n,i){let a=this.elements;return Ue.subVectors(e,n),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),At.crossVectors(i,Ue),At.lengthSq()===0&&(Math.abs(i.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),At.crossVectors(i,Ue)),At.normalize(),bi.crossVectors(Ue,At),a[0]=At.x,a[4]=bi.x,a[8]=Ue.x,a[1]=At.y,a[5]=bi.y,a[9]=Ue.y,a[2]=At.z,a[6]=bi.z,a[10]=Ue.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,a=n.elements,s=this.elements,o=i[0],r=i[4],h=i[8],d=i[12],c=i[1],l=i[5],f=i[9],u=i[13],p=i[2],w=i[6],b=i[10],m=i[14],v=i[3],M=i[7],y=i[11],_=i[15],g=a[0],E=a[4],I=a[8],L=a[12],H=a[1],F=a[5],B=a[9],J=a[13],Ne=a[2],fn=a[6],Ot=a[10],hi=a[14],li=a[3],ci=a[7],di=a[11],ui=a[15];return s[0]=o*g+r*H+h*Ne+d*li,s[4]=o*E+r*F+h*fn+d*ci,s[8]=o*I+r*B+h*Ot+d*di,s[12]=o*L+r*J+h*hi+d*ui,s[1]=c*g+l*H+f*Ne+u*li,s[5]=c*E+l*F+f*fn+u*ci,s[9]=c*I+l*B+f*Ot+u*di,s[13]=c*L+l*J+f*hi+u*ui,s[2]=p*g+w*H+b*Ne+m*li,s[6]=p*E+w*F+b*fn+m*ci,s[10]=p*I+w*B+b*Ot+m*di,s[14]=p*L+w*J+b*hi+m*ui,s[3]=v*g+M*H+y*Ne+_*li,s[7]=v*E+M*F+y*fn+_*ci,s[11]=v*I+M*B+y*Ot+_*di,s[15]=v*L+M*J+y*hi+_*ui,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],o=e[1],r=e[5],h=e[9],d=e[13],c=e[2],l=e[6],f=e[10],u=e[14],p=e[3],w=e[7],b=e[11],m=e[15];return p*(+s*h*l-a*d*l-s*r*f+i*d*f+a*r*u-i*h*u)+w*(+n*h*u-n*d*f+s*o*f-a*o*u+a*d*c-s*h*c)+b*(+n*d*l-n*r*u-s*o*l+i*o*u+s*r*c-i*d*c)+m*(-a*r*c-n*h*l+n*r*f+a*o*l-i*o*f+i*h*c)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],h=e[6],d=e[7],c=e[8],l=e[9],f=e[10],u=e[11],p=e[12],w=e[13],b=e[14],m=e[15],v=l*b*d-w*f*d+w*h*u-r*b*u-l*h*m+r*f*m,M=p*f*d-c*b*d-p*h*u+o*b*u+c*h*m-o*f*m,y=c*w*d-p*l*d+p*r*u-o*w*u-c*r*m+o*l*m,_=p*l*h-c*w*h-p*r*f+o*w*f+c*r*b-o*l*b,g=n*v+i*M+a*y+s*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=v*E,e[1]=(w*f*s-l*b*s-w*a*u+i*b*u+l*a*m-i*f*m)*E,e[2]=(r*b*s-w*h*s+w*a*d-i*b*d-r*a*m+i*h*m)*E,e[3]=(l*h*s-r*f*s-l*a*d+i*f*d+r*a*u-i*h*u)*E,e[4]=M*E,e[5]=(c*b*s-p*f*s+p*a*u-n*b*u-c*a*m+n*f*m)*E,e[6]=(p*h*s-o*b*s-p*a*d+n*b*d+o*a*m-n*h*m)*E,e[7]=(o*f*s-c*h*s+c*a*d-n*f*d-o*a*u+n*h*u)*E,e[8]=y*E,e[9]=(p*l*s-c*w*s-p*i*u+n*w*u+c*i*m-n*l*m)*E,e[10]=(o*w*s-p*r*s+p*i*d-n*w*d-o*i*m+n*r*m)*E,e[11]=(c*r*s-o*l*s-c*i*d+n*l*d+o*i*u-n*r*u)*E,e[12]=_*E,e[13]=(c*w*a-p*l*a+p*i*f-n*w*f-c*i*b+n*l*b)*E,e[14]=(p*r*a-o*w*a-p*i*h+n*w*h+o*i*b-n*r*b)*E,e[15]=(o*l*a-c*r*a+c*i*h-n*l*h-o*i*f+n*r*f)*E,this}scale(e){let n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),a=Math.sin(n),s=1-i,o=e.x,r=e.y,h=e.z,d=s*o,c=s*r;return this.set(d*o+i,d*r-a*h,d*h+a*r,0,d*r+a*h,c*r+i,c*h-a*o,0,d*h-a*r,c*h+a*o,s*h*h+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,o){return this.set(1,i,s,0,e,1,o,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){let a=this.elements,s=n._x,o=n._y,r=n._z,h=n._w,d=s+s,c=o+o,l=r+r,f=s*d,u=s*c,p=s*l,w=o*c,b=o*l,m=r*l,v=h*d,M=h*c,y=h*l,_=i.x,g=i.y,E=i.z;return a[0]=(1-(w+m))*_,a[1]=(u+y)*_,a[2]=(p-M)*_,a[3]=0,a[4]=(u-y)*g,a[5]=(1-(f+m))*g,a[6]=(b+v)*g,a[7]=0,a[8]=(p+M)*E,a[9]=(b-v)*E,a[10]=(1-(f+w))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){let a=this.elements,s=bn.set(a[0],a[1],a[2]).length(),o=bn.set(a[4],a[5],a[6]).length(),r=bn.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],Qe.copy(this);let d=1/s,c=1/o,l=1/r;return Qe.elements[0]*=d,Qe.elements[1]*=d,Qe.elements[2]*=d,Qe.elements[4]*=c,Qe.elements[5]*=c,Qe.elements[6]*=c,Qe.elements[8]*=l,Qe.elements[9]*=l,Qe.elements[10]*=l,n.setFromRotationMatrix(Qe),i.x=s,i.y=o,i.z=r,this}makePerspective(e,n,i,a,s,o,r=An){let h=this.elements,d=2*s/(n-e),c=2*s/(i-a),l=(n+e)/(n-e),f=(i+a)/(i-a),u,p;if(r===An)u=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(r===Fa)u=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return h[0]=d,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,a,s,o,r=An){let h=this.elements,d=1/(n-e),c=1/(i-a),l=1/(o-s),f=(n+e)*d,u=(i+a)*c,p,w;if(r===An)p=(o+s)*l,w=-2*l;else if(r===Fa)p=s*l,w=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return h[0]=2*d,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-u,h[2]=0,h[6]=0,h[10]=w,h[14]=-p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},bn=new S,Qe=new G,Nh=new S(0,0,0),Uh=new S(1,1,1),At=new S,bi=new S,Ue=new S,xo=new G,Mo=new se,Oe=class t{constructor(e=0,n=0,i=0,a=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let a=e.elements,s=a[0],o=a[4],r=a[8],h=a[1],d=a[5],c=a[9],l=a[2],f=a[6],u=a[10];switch(n){case"XYZ":this._y=Math.asin(ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return xo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xo,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Mo.setFromEuler(this),this.setFromQuaternion(Mo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oe.DEFAULT_ORDER="XYZ";var Di=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bh=0,_o=new S,vn=new se,gt=new G,vi=new S,On=new S,Oh=new S,Gh=new se,To=new S(1,0,0),So=new S(0,1,0),Eo=new S(0,0,1),Ao={type:"added"},Vh={type:"removed"},xn={type:"childadded",child:null},wa={type:"childremoved",child:null},ze=class t extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Zt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new S,n=new Oe,i=new se,a=new S(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new G},normalMatrix:{value:new X}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return vn.setFromAxisAngle(e,n),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,n){return vn.setFromAxisAngle(e,n),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(To,e)}rotateY(e){return this.rotateOnAxis(So,e)}rotateZ(e){return this.rotateOnAxis(Eo,e)}translateOnAxis(e,n){return _o.copy(e).applyQuaternion(this.quaternion),this.position.add(_o.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(To,e)}translateY(e){return this.translateOnAxis(So,e)}translateZ(e){return this.translateOnAxis(Eo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gt.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vi.copy(e):vi.set(e,n,i);let a=this.parent;this.updateWorldMatrix(!0,!1),On.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gt.lookAt(On,vi,this.up):gt.lookAt(vi,On,this.up),this.quaternion.setFromRotationMatrix(gt),a&&(gt.extractRotation(a.matrixWorld),vn.setFromRotationMatrix(gt),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ao),xn.child=e,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Vh),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ao),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let h=r.shapes;if(Array.isArray(h))for(let d=0,c=h.length;d<c;d++){let l=h[d];s(e.shapes,l)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let h=0,d=this.material.length;h<d;h++)r.push(s(e.materials,this.material[h]));a.material=r}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let r=0;r<this.children.length;r++)a.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let r=0;r<this.animations.length;r++){let h=this.animations[r];a.animations.push(s(e.animations,h))}}if(n){let r=o(e.geometries),h=o(e.materials),d=o(e.textures),c=o(e.images),l=o(e.shapes),f=o(e.skeletons),u=o(e.animations),p=o(e.nodes);r.length>0&&(i.geometries=r),h.length>0&&(i.materials=h),d.length>0&&(i.textures=d),c.length>0&&(i.images=c),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=a,i;function o(r){let h=[];for(let d in r){let c=r[d];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};ze.DEFAULT_UP=new S(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var et=new S,yt=new S,ba=new S,wt=new S,Mn=new S,_n=new S,ko=new S,va=new S,xa=new S,Ma=new S,_a=new be,Ta=new be,Sa=new be,Kt=class t{constructor(e=new S,n=new S,i=new S){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),et.subVectors(e,n),a.cross(et);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){et.subVectors(a,n),yt.subVectors(i,n),ba.subVectors(e,n);let o=et.dot(et),r=et.dot(yt),h=et.dot(ba),d=yt.dot(yt),c=yt.dot(ba),l=o*d-r*r;if(l===0)return s.set(0,0,0),null;let f=1/l,u=(d*h-r*c)*f,p=(o*c-r*h)*f;return s.set(1-u-p,p,u)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,wt)===null?!1:wt.x>=0&&wt.y>=0&&wt.x+wt.y<=1}static getInterpolation(e,n,i,a,s,o,r,h){return this.getBarycoord(e,n,i,a,wt)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,wt.x),h.addScaledVector(o,wt.y),h.addScaledVector(r,wt.z),h)}static getInterpolatedAttribute(e,n,i,a,s,o){return _a.setScalar(0),Ta.setScalar(0),Sa.setScalar(0),_a.fromBufferAttribute(e,n),Ta.fromBufferAttribute(e,i),Sa.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(_a,s.x),o.addScaledVector(Ta,s.y),o.addScaledVector(Sa,s.z),o}static isFrontFacing(e,n,i,a){return et.subVectors(i,n),yt.subVectors(e,n),et.cross(yt).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return et.subVectors(this.c,this.b),yt.subVectors(this.a,this.b),et.cross(yt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,a=this.b,s=this.c,o,r;Mn.subVectors(a,i),_n.subVectors(s,i),va.subVectors(e,i);let h=Mn.dot(va),d=_n.dot(va);if(h<=0&&d<=0)return n.copy(i);xa.subVectors(e,a);let c=Mn.dot(xa),l=_n.dot(xa);if(c>=0&&l<=c)return n.copy(a);let f=h*l-c*d;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),n.copy(i).addScaledVector(Mn,o);Ma.subVectors(e,s);let u=Mn.dot(Ma),p=_n.dot(Ma);if(p>=0&&u<=p)return n.copy(s);let w=u*d-h*p;if(w<=0&&d>=0&&p<=0)return r=d/(d-p),n.copy(i).addScaledVector(_n,r);let b=c*p-u*l;if(b<=0&&l-c>=0&&u-p>=0)return ko.subVectors(s,a),r=(l-c)/(l-c+(u-p)),n.copy(a).addScaledVector(ko,r);let m=1/(b+w+f);return o=w*m,r=f*m,n.copy(i).addScaledVector(Mn,o).addScaledVector(_n,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kt={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Ea(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var te=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,n),this}setRGB(e,n,i,a=We.workingColorSpace){return this.r=e,this.g=n,this.b=i,We.toWorkingColorSpace(this,a),this}setHSL(e,n,i,a=We.workingColorSpace){if(e=ts(e,1),n=ke(n,0,1),i=ke(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ea(o,s,e+1/3),this.g=Ea(o,s,e),this.b=Ea(o,s,e-1/3)}return We.toWorkingColorSpace(this,a),this}setStyle(e,n=Pe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=a[1],r=a[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Pe){let i=Yo[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}copyLinearToSRGB(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return We.fromWorkingColorSpace(Te.copy(this),e),Math.round(ke(Te.r*255,0,255))*65536+Math.round(ke(Te.g*255,0,255))*256+Math.round(ke(Te.b*255,0,255))}getHexString(e=Pe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=We.workingColorSpace){We.fromWorkingColorSpace(Te.copy(this),n);let i=Te.r,a=Te.g,s=Te.b,o=Math.max(i,a,s),r=Math.min(i,a,s),h,d,c=(r+o)/2;if(r===o)h=0,d=0;else{let l=o-r;switch(d=c<=.5?l/(o+r):l/(2-o-r),o){case i:h=(a-s)/l+(a<s?6:0);break;case a:h=(s-i)/l+2;break;case s:h=(i-a)/l+4;break}h/=6}return e.h=h,e.s=d,e.l=c,e}getRGB(e,n=We.workingColorSpace){return We.fromWorkingColorSpace(Te.copy(this),n),e.r=Te.r,e.g=Te.g,e.b=Te.b,e}getStyle(e=Pe){We.fromWorkingColorSpace(Te.copy(this),e);let n=Te.r,i=Te.g,a=Te.b;return e!==Pe?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(kt),this.setHSL(kt.h+e,kt.s+n,kt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(kt),e.getHSL(xi);let i=Vn(kt.h,xi.h,n),a=Vn(kt.s,xi.s,n),s=Vn(kt.l,xi.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new te;te.NAMES=Yo;var Wh=0,Fi=class extends Cn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Zt(),this.name="",this.blending=js,this.side=Pa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$s,this.blendDst=za,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pn,this.stencilZFail=pn,this.stencilZPass=pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==Pa&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$s&&(i.blendSrc=this.blendSrc),this.blendDst!==za&&(i.blendDst=this.blendDst),this.blendEquation!==Js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==co&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let o=[];for(let r in s){let h=s[r];delete h.metadata,o.push(h)}return o}if(n){let s=a(e.textures),o=a(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ni=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ce=new S,Mi=new fe,qe=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=uo,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mi.fromBufferAttribute(this,n),Mi.applyMatrix3(e),this.setXY(n,Mi.x,Mi.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)ce.fromBufferAttribute(this,n),ce.applyMatrix3(e),this.setXYZ(n,ce.x,ce.y,ce.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)ce.fromBufferAttribute(this,n),ce.applyMatrix4(e),this.setXYZ(n,ce.x,ce.y,ce.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)ce.fromBufferAttribute(this,n),ce.applyNormalMatrix(e),this.setXYZ(n,ce.x,ce.y,ce.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)ce.fromBufferAttribute(this,n),ce.transformDirection(e),this.setXYZ(n,ce.x,ce.y,ce.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ae(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=En(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=En(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=En(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=En(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array),a=Ae(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array),a=Ae(a,this.array),s=Ae(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}};var Ba=class extends qe{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Oa=class extends qe{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rn=class extends qe{constructor(e,n,i){super(new Float32Array(e),n,i)}},qh=0,Ve=new G,Aa=new ze,Tn=new S,Be=new It,Gn=new It,ge=new S,Pt=class t extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Zt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?Oa:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new X().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ve.makeRotationFromQuaternion(e),this.applyMatrix4(Ve),this}rotateX(e){return Ve.makeRotationX(e),this.applyMatrix4(Ve),this}rotateY(e){return Ve.makeRotationY(e),this.applyMatrix4(Ve),this}rotateZ(e){return Ve.makeRotationZ(e),this.applyMatrix4(Ve),this}translate(e,n,i){return Ve.makeTranslation(e,n,i),this.applyMatrix4(Ve),this}scale(e,n,i){return Ve.makeScale(e,n,i),this.applyMatrix4(Ve),this}lookAt(e){return Aa.lookAt(e),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let a=0,s=e.length;a<s;a++){let o=e[a];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rn(i,3))}else{for(let i=0,a=n.count;i<a;i++){let s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){let s=n[i];Be.setFromBufferAttribute(s),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){let i=this.boundingSphere.center;if(Be.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let r=n[s];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(Be.min,Gn.min),Be.expandByPoint(ge),ge.addVectors(Be.max,Gn.max),Be.expandByPoint(ge)):(Be.expandByPoint(Gn.min),Be.expandByPoint(Gn.max))}Be.getCenter(i);let a=0;for(let s=0,o=e.count;s<o;s++)ge.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(ge));if(n)for(let s=0,o=n.length;s<o;s++){let r=n[s],h=this.morphTargetsRelative;for(let d=0,c=r.count;d<c;d++)ge.fromBufferAttribute(r,d),h&&(Tn.fromBufferAttribute(e,d),ge.add(Tn)),a=Math.max(a,i.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,a=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),r=[],h=[];for(let I=0;I<i.count;I++)r[I]=new S,h[I]=new S;let d=new S,c=new S,l=new S,f=new fe,u=new fe,p=new fe,w=new S,b=new S;function m(I,L,H){d.fromBufferAttribute(i,I),c.fromBufferAttribute(i,L),l.fromBufferAttribute(i,H),f.fromBufferAttribute(s,I),u.fromBufferAttribute(s,L),p.fromBufferAttribute(s,H),c.sub(d),l.sub(d),u.sub(f),p.sub(f);let F=1/(u.x*p.y-p.x*u.y);isFinite(F)&&(w.copy(c).multiplyScalar(p.y).addScaledVector(l,-u.y).multiplyScalar(F),b.copy(l).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(F),r[I].add(w),r[L].add(w),r[H].add(w),h[I].add(b),h[L].add(b),h[H].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,L=v.length;I<L;++I){let H=v[I],F=H.start,B=H.count;for(let J=F,Ne=F+B;J<Ne;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let M=new S,y=new S,_=new S,g=new S;function E(I){_.fromBufferAttribute(a,I),g.copy(_);let L=r[I];M.copy(L),M.sub(_.multiplyScalar(_.dot(L))).normalize(),y.crossVectors(g,L);let F=y.dot(h[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,L=v.length;I<L;++I){let H=v[I],F=H.start,B=H.count;for(let J=F,Ne=F+B;J<Ne;J+=3)E(e.getX(J+0)),E(e.getX(J+1)),E(e.getX(J+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let a=new S,s=new S,o=new S,r=new S,h=new S,d=new S,c=new S,l=new S;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),w=e.getX(f+1),b=e.getX(f+2);a.fromBufferAttribute(n,p),s.fromBufferAttribute(n,w),o.fromBufferAttribute(n,b),c.subVectors(o,s),l.subVectors(a,s),c.cross(l),r.fromBufferAttribute(i,p),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,b),r.add(c),h.add(c),d.add(c),i.setXYZ(p,r.x,r.y,r.z),i.setXYZ(w,h.x,h.y,h.z),i.setXYZ(b,d.x,d.y,d.z)}else for(let f=0,u=n.count;f<u;f+=3)a.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),c.subVectors(o,s),l.subVectors(a,s),c.cross(l),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ge.fromBufferAttribute(e,n),ge.normalize(),e.setXYZ(n,ge.x,ge.y,ge.z)}toNonIndexed(){function e(r,h){let d=r.array,c=r.itemSize,l=r.normalized,f=new d.constructor(h.length*c),u=0,p=0;for(let w=0,b=h.length;w<b;w++){r.isInterleavedBufferAttribute?u=h[w]*r.data.stride+r.offset:u=h[w]*c;for(let m=0;m<c;m++)f[p++]=d[u++]}return new qe(f,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,a=this.attributes;for(let r in a){let h=a[r],d=e(h,i);n.setAttribute(r,d)}let s=this.morphAttributes;for(let r in s){let h=[],d=s[r];for(let c=0,l=d.length;c<l;c++){let f=d[c],u=e(f,i);h.push(u)}n.morphAttributes[r]=h}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,h=o.length;r<h;r++){let d=o[r];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let h in i){let d=i[h];e.data.attributes[h]=d.toJSON(e.data)}let a={},s=!1;for(let h in this.morphAttributes){let d=this.morphAttributes[h],c=[];for(let l=0,f=d.length;l<f;l++){let u=d[l];c.push(u.toJSON(e.data))}c.length>0&&(a[h]=c,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let a=e.attributes;for(let d in a){let c=a[d];this.setAttribute(d,c.clone(n))}let s=e.morphAttributes;for(let d in s){let c=[],l=s[d];for(let f=0,u=l.length;f<u;f++)c.push(l[f].clone(n));this.morphAttributes[d]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let d=0,c=o.length;d<c;d++){let l=o[d];this.addGroup(l.start,l.count,l.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Co=new G,Wt=new Wn,_i=new Xe,Ro=new S,Ti=new S,Si=new S,Ei=new S,ka=new S,Ai=new S,Io=new S,ki=new S,zt=class extends ze{constructor(e=new Pt,n=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=a.length;s<o;s++){let r=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,n){let i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(a,e);let r=this.morphTargetInfluences;if(s&&r){Ai.set(0,0,0);for(let h=0,d=s.length;h<d;h++){let c=r[h],l=s[h];c!==0&&(ka.fromBufferAttribute(l,e),o?Ai.addScaledVector(ka,c):Ai.addScaledVector(ka.sub(n),c))}n.add(Ai)}return n}raycast(e,n){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_i.copy(i.boundingSphere),_i.applyMatrix4(s),Wt.copy(e.ray).recast(e.near),!(_i.containsPoint(Wt.origin)===!1&&(Wt.intersectSphere(_i,Ro)===null||Wt.origin.distanceToSquared(Ro)>(e.far-e.near)**2))&&(Co.copy(s).invert(),Wt.copy(e.ray).applyMatrix4(Co),!(i.boundingBox!==null&&Wt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wt)))}_computeIntersections(e,n,i){let a,s=this.geometry,o=this.material,r=s.index,h=s.attributes.position,d=s.attributes.uv,c=s.attributes.uv1,l=s.attributes.normal,f=s.groups,u=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,w=f.length;p<w;p++){let b=f[p],m=o[b.materialIndex],v=Math.max(b.start,u.start),M=Math.min(r.count,Math.min(b.start+b.count,u.start+u.count));for(let y=v,_=M;y<_;y+=3){let g=r.getX(y),E=r.getX(y+1),I=r.getX(y+2);a=Ci(this,m,e,i,d,c,l,g,E,I),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=b.materialIndex,n.push(a))}}else{let p=Math.max(0,u.start),w=Math.min(r.count,u.start+u.count);for(let b=p,m=w;b<m;b+=3){let v=r.getX(b),M=r.getX(b+1),y=r.getX(b+2);a=Ci(this,o,e,i,d,c,l,v,M,y),a&&(a.faceIndex=Math.floor(b/3),n.push(a))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,w=f.length;p<w;p++){let b=f[p],m=o[b.materialIndex],v=Math.max(b.start,u.start),M=Math.min(h.count,Math.min(b.start+b.count,u.start+u.count));for(let y=v,_=M;y<_;y+=3){let g=y,E=y+1,I=y+2;a=Ci(this,m,e,i,d,c,l,g,E,I),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=b.materialIndex,n.push(a))}}else{let p=Math.max(0,u.start),w=Math.min(h.count,u.start+u.count);for(let b=p,m=w;b<m;b+=3){let v=b,M=b+1,y=b+2;a=Ci(this,o,e,i,d,c,l,v,M,y),a&&(a.faceIndex=Math.floor(b/3),n.push(a))}}}};function Xh(t,e,n,i,a,s,o,r){let h;if(e.side===Oo?h=i.intersectTriangle(o,s,a,!0,r):h=i.intersectTriangle(a,s,o,e.side===Pa,r),h===null)return null;ki.copy(r),ki.applyMatrix4(t.matrixWorld);let d=n.ray.origin.distanceTo(ki);return d<n.near||d>n.far?null:{distance:d,point:ki.clone(),object:t}}function Ci(t,e,n,i,a,s,o,r,h,d){t.getVertexPosition(r,Ti),t.getVertexPosition(h,Si),t.getVertexPosition(d,Ei);let c=Xh(t,e,n,i,Ti,Si,Ei,Io);if(c){let l=new S;Kt.getBarycoord(Io,Ti,Si,Ei,l),a&&(c.uv=Kt.getInterpolatedAttribute(a,r,h,d,l,new fe)),s&&(c.uv1=Kt.getInterpolatedAttribute(s,r,h,d,l,new fe)),o&&(c.normal=Kt.getInterpolatedAttribute(o,r,h,d,l,new S),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:r,b:h,c:d,normal:new S,materialIndex:0};Kt.getNormal(Ti,Si,Ei,f.normal),c.face=f,c.barycoord=l}return c}function Kh(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let a=t[n][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone():Array.isArray(a)?e[n][i]=a.slice():e[n][i]=a}}return e}function Ie(t){let e={};for(let n=0;n<t.length;n++){let i=Kh(t[n]);for(let a in i)e[a]=i[a]}return e}var Ca=new S,Yh=new S,jh=new X,Ct=class{constructor(e=new S(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let a=Ca.subVectors(i,n).cross(Yh.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Ca),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||jh.getNormalMatrix(e),a=this.coplanarPoint(Ca).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qt=new Xe,Ri=new S,Ui=class{constructor(e=new Ct,n=new Ct,i=new Ct,a=new Ct,s=new Ct,o=new Ct){this.planes=[e,n,i,a,s,o]}set(e,n,i,a,s,o){let r=this.planes;return r[0].copy(e),r[1].copy(n),r[2].copy(i),r[3].copy(a),r[4].copy(s),r[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=An){let i=this.planes,a=e.elements,s=a[0],o=a[1],r=a[2],h=a[3],d=a[4],c=a[5],l=a[6],f=a[7],u=a[8],p=a[9],w=a[10],b=a[11],m=a[12],v=a[13],M=a[14],y=a[15];if(i[0].setComponents(h-s,f-d,b-u,y-m).normalize(),i[1].setComponents(h+s,f+d,b+u,y+m).normalize(),i[2].setComponents(h+o,f+c,b+p,y+v).normalize(),i[3].setComponents(h-o,f-c,b-p,y-v).normalize(),i[4].setComponents(h-r,f-l,b-w,y-M).normalize(),n===An)i[5].setComponents(h+r,f+l,b+w,y+M).normalize();else if(n===Fa)i[5].setComponents(r,l,w,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qt.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qt)}intersectsSprite(e){return qt.center.set(0,0,0),qt.radius=.7071067811865476,qt.applyMatrix4(e.matrixWorld),this.intersectsSphere(qt)}intersectsSphere(e){let n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let a=n[i];if(Ri.x=a.normal.x>0?e.max.x:e.min.x,Ri.y=a.normal.y>0?e.max.y:e.min.y,Ri.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ri)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,el=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nl=`#ifdef USE_AOMAP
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
#endif`,il=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,al=`#ifdef USE_BATCHING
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
#endif`,sl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ol=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ll=`#ifdef USE_IRIDESCENCE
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
#endif`,cl=`#ifdef USE_BUMPMAP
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
#endif`,dl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ul=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ml=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bl=`#define PI 3.141592653589793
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
} // validated`,vl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xl=`vec3 transformedNormal = objectNormal;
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
#endif`,Ml=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_l=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,El="gl_FragColor = linearToOutputTexel( gl_FragColor );",Al=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kl=`#ifdef USE_ENVMAP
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
#endif`,Cl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rl=`#ifdef USE_ENVMAP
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
#endif`,Il=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ll=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fl=`#ifdef USE_GRADIENTMAP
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
}`,Nl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ul=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ol=`uniform bool receiveShadow;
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
#endif`,Gl=`#ifdef USE_ENVMAP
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
#endif`,Vl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ql=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kl=`PhysicalMaterial material;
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
#endif`,Yl=`struct PhysicalMaterial {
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
}`,jl=`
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
#endif`,Jl=`#if defined( RE_IndirectDiffuse )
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
#endif`,$l=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ql=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ec=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ic=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ac=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sc=`#if defined( USE_POINTS_UV )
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
#endif`,oc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dc=`#ifdef USE_MORPHTARGETS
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
#endif`,uc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wc=`#ifdef USE_NORMALMAP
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
#endif`,bc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_c=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ec=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ac=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ic=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lc=`float getShadowMask() {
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
}`,Hc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dc=`#ifdef USE_SKINNING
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
#endif`,Fc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nc=`#ifdef USE_SKINNING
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
#endif`,Uc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vc=`#ifdef USE_TRANSMISSION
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
#endif`,Wc=`#ifdef USE_TRANSMISSION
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
#endif`,qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jc=`uniform sampler2D t2D;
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
}`,$c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,nd=`#if DEPTH_PACKING == 3200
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
}`,id=`#define DISTANCE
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
}`,ad=`#define DISTANCE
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,od=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,hd=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 diffuse;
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
}`,dd=`#define LAMBERT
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
}`,ud=`#define LAMBERT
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
}`,fd=`#define MATCAP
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
}`,pd=`#define MATCAP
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
}`,md=`#define NORMAL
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
}`,gd=`#define NORMAL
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
}`,yd=`#define PHONG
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
}`,wd=`#define PHONG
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
}`,bd=`#define STANDARD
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
}`,vd=`#define STANDARD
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
}`,xd=`#define TOON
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
}`,Md=`#define TOON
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
}`,_d=`uniform float size;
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
}`,Td=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,Ed=`uniform vec3 color;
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
}`,Ad=`uniform float rotation;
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
}`,kd=`uniform vec3 diffuse;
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
}`,W={alphahash_fragment:Jh,alphahash_pars_fragment:$h,alphamap_fragment:Zh,alphamap_pars_fragment:Qh,alphatest_fragment:el,alphatest_pars_fragment:tl,aomap_fragment:nl,aomap_pars_fragment:il,batching_pars_vertex:al,batching_vertex:sl,begin_vertex:ol,beginnormal_vertex:rl,bsdfs:hl,iridescence_fragment:ll,bumpmap_pars_fragment:cl,clipping_planes_fragment:dl,clipping_planes_pars_fragment:ul,clipping_planes_pars_vertex:fl,clipping_planes_vertex:pl,color_fragment:ml,color_pars_fragment:gl,color_pars_vertex:yl,color_vertex:wl,common:bl,cube_uv_reflection_fragment:vl,defaultnormal_vertex:xl,displacementmap_pars_vertex:Ml,displacementmap_vertex:_l,emissivemap_fragment:Tl,emissivemap_pars_fragment:Sl,colorspace_fragment:El,colorspace_pars_fragment:Al,envmap_fragment:kl,envmap_common_pars_fragment:Cl,envmap_pars_fragment:Rl,envmap_pars_vertex:Il,envmap_physical_pars_fragment:Gl,envmap_vertex:Pl,fog_vertex:zl,fog_pars_vertex:Ll,fog_fragment:Hl,fog_pars_fragment:Dl,gradientmap_pars_fragment:Fl,lightmap_pars_fragment:Nl,lights_lambert_fragment:Ul,lights_lambert_pars_fragment:Bl,lights_pars_begin:Ol,lights_toon_fragment:Vl,lights_toon_pars_fragment:Wl,lights_phong_fragment:ql,lights_phong_pars_fragment:Xl,lights_physical_fragment:Kl,lights_physical_pars_fragment:Yl,lights_fragment_begin:jl,lights_fragment_maps:Jl,lights_fragment_end:$l,logdepthbuf_fragment:Zl,logdepthbuf_pars_fragment:Ql,logdepthbuf_pars_vertex:ec,logdepthbuf_vertex:tc,map_fragment:nc,map_pars_fragment:ic,map_particle_fragment:ac,map_particle_pars_fragment:sc,metalnessmap_fragment:oc,metalnessmap_pars_fragment:rc,morphinstance_vertex:hc,morphcolor_vertex:lc,morphnormal_vertex:cc,morphtarget_pars_vertex:dc,morphtarget_vertex:uc,normal_fragment_begin:fc,normal_fragment_maps:pc,normal_pars_fragment:mc,normal_pars_vertex:gc,normal_vertex:yc,normalmap_pars_fragment:wc,clearcoat_normal_fragment_begin:bc,clearcoat_normal_fragment_maps:vc,clearcoat_pars_fragment:xc,iridescence_pars_fragment:Mc,opaque_fragment:_c,packing:Tc,premultiplied_alpha_fragment:Sc,project_vertex:Ec,dithering_fragment:Ac,dithering_pars_fragment:kc,roughnessmap_fragment:Cc,roughnessmap_pars_fragment:Rc,shadowmap_pars_fragment:Ic,shadowmap_pars_vertex:Pc,shadowmap_vertex:zc,shadowmask_pars_fragment:Lc,skinbase_vertex:Hc,skinning_pars_vertex:Dc,skinning_vertex:Fc,skinnormal_vertex:Nc,specularmap_fragment:Uc,specularmap_pars_fragment:Bc,tonemapping_fragment:Oc,tonemapping_pars_fragment:Gc,transmission_fragment:Vc,transmission_pars_fragment:Wc,uv_pars_fragment:qc,uv_pars_vertex:Xc,uv_vertex:Kc,worldpos_vertex:Yc,background_vert:jc,background_frag:Jc,backgroundCube_vert:$c,backgroundCube_frag:Zc,cube_vert:Qc,cube_frag:ed,depth_vert:td,depth_frag:nd,distanceRGBA_vert:id,distanceRGBA_frag:ad,equirect_vert:sd,equirect_frag:od,linedashed_vert:rd,linedashed_frag:hd,meshbasic_vert:ld,meshbasic_frag:cd,meshlambert_vert:dd,meshlambert_frag:ud,meshmatcap_vert:fd,meshmatcap_frag:pd,meshnormal_vert:md,meshnormal_frag:gd,meshphong_vert:yd,meshphong_frag:wd,meshphysical_vert:bd,meshphysical_frag:vd,meshtoon_vert:xd,meshtoon_frag:Md,points_vert:_d,points_frag:Td,shadow_vert:Sd,shadow_frag:Ed,sprite_vert:Ad,sprite_frag:kd},z={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},Po={basic:{uniforms:Ie([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:Ie([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new te(0)}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:Ie([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:Ie([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:Ie([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new te(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:Ie([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:Ie([z.points,z.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:Ie([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:Ie([z.common,z.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:Ie([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:Ie([z.sprite,z.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distanceRGBA:{uniforms:Ie([z.common,z.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distanceRGBA_vert,fragmentShader:W.distanceRGBA_frag},shadow:{uniforms:Ie([z.lights,z.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};Po.physical={uniforms:Ie([Po.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var Xt=(1+Math.sqrt(5))/2,Sn=1/Xt,xp=[new S(-Xt,Sn,0),new S(Xt,Sn,0),new S(-Sn,0,Xt),new S(Sn,0,Xt),new S(0,Xt,-Sn),new S(0,Xt,Sn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];var Mp=new Float32Array(16),_p=new Float32Array(9),Tp=new Float32Array(4);var Sp={[Zs]:Qs,[eo]:io,[to]:ao,[zi]:no,[Qs]:Zs,[io]:eo,[ao]:to,[no]:zi};var rt=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var zo=new S,Lo=new be,Ho=new be,Cd=new S,Do=new G,Ii=new S,Ra=new Xe,Fo=new G,Ia=new Wn,qn=class extends zt{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=so,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Ii),this.boundingBox.expandByPoint(Ii)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xe),this.boundingSphere.makeEmpty();let n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Ii),this.boundingSphere.expandByPoint(Ii)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,n){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(a),e.ray.intersectsSphere(Ra)!==!1&&(Fo.copy(a).invert(),Ia.copy(e.ray).applyMatrix4(Fo),!(this.boundingBox!==null&&Ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,Ia)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new be,n=this.geometry.attributes.skinWeight;for(let i=0,a=n.count;i<a;i++){e.fromBufferAttribute(n,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),n.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===so?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ph?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){let i=this.skeleton,a=this.geometry;Lo.fromBufferAttribute(a.attributes.skinIndex,e),Ho.fromBufferAttribute(a.attributes.skinWeight,e),zo.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let s=0;s<4;s++){let o=Ho.getComponent(s);if(o!==0){let r=Lo.getComponent(s);Do.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),n.addScaledVector(Cd.copy(zo).applyMatrix4(Do),o)}}return n.applyMatrix4(this.bindMatrixInverse)}},In=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pn=class extends Rt{constructor(e=null,n=1,i=1,a,s,o,r,h,d=La,c=La,l,f){super(null,o,r,h,d,c,a,s,l,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},No=new G,Rd=new G,Xn=class t{constructor(e=[],n=[]){this.uuid=Zt(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){let i=new G;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,n=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let r=e[s]?e[s].matrixWorld:Rd;No.multiplyMatrices(r,n[s]),No.toArray(i,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let n=new Float32Array(e*e*4);n.set(this.boneMatrices);let i=new Pn(n,e,e,Gi,es);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(e){for(let n=0,i=this.bones.length;n<i;n++){let a=this.bones[n];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let s=e.bones[i],o=n[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new In),this.bones.push(o),this.boneInverses.push(new G().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let a=0,s=n.length;a<s;a++){let o=n[a];e.bones.push(o.uuid);let r=i[a];e.boneInverses.push(r.toArray())}return e}};var Yt=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Pi(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Id(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var zn=class{constructor(e,n,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,a=n[i],s=n[i-1];n:{e:{let o;t:{i:if(!(e<a)){for(let r=i+2;;){if(a===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=a,a=n[++i],e<a)break e}o=n.length;break t}if(!(e>=s)){let r=n[1];e<r&&(i=2,s=r);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(a=s,s=n[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let r=i+o>>>1;e<n[r]?o=r:i=r+1}if(a=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let o=0;o!==a;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends zn{constructor(e,n,i,a){super(e,n,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ro,endingEnd:ro}}intervalChanged_(e,n,i){let a=this.parameterPositions,s=e-2,o=e+1,r=a[s],h=a[o];if(r===void 0)switch(this.getSettings_().endingStart){case ho:s=e,r=2*n-i;break;case lo:s=a.length-2,r=n+a[s]-a[s+1];break;default:s=e,r=i}if(h===void 0)switch(this.getSettings_().endingEnd){case ho:o=e,h=2*i-n;break;case lo:o=1,h=i+a[1]-a[0];break;default:o=e-1,h=n}let d=(i-n)*.5,c=this.valueSize;this._weightPrev=d/(n-r),this._weightNext=d/(h-i),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,n,i,a){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,h=e*r,d=h-r,c=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-n)/(a-n),w=p*p,b=w*p,m=-f*b+2*f*w-f*p,v=(1+f)*b+(-1.5-2*f)*w+(-.5+f)*p+1,M=(-1-u)*b+(1.5+u)*w+.5*p,y=u*b-u*w;for(let _=0;_!==r;++_)s[_]=m*o[c+_]+v*o[d+_]+M*o[h+_]+y*o[l+_];return s}},Va=class extends zn{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e,n,i,a){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,h=e*r,d=h-r,c=(i-n)/(a-n),l=1-c;for(let f=0;f!==r;++f)s[f]=o[d+f]*l+o[h+f]*c;return s}},Wa=class extends zn{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},tt=class{constructor(e,n,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pi(n,this.TimeBufferType),this.values=Pi(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Hi:n=this.InterpolantFactoryMethodDiscrete;break;case Ha:n=this.InterpolantFactoryMethodLinear;break;case la:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]*=e}return this}trim(e,n){let i=this.times,a=i.length,s=0,o=a-1;for(;s!==a&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==a){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==s;r++){let h=i[r];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,h,o),e=!1;break}o=h}if(a!==void 0&&Id(a))for(let r=0,h=a.length;r!==h;++r){let d=a[r];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===la,s=e.length-1,o=1;for(let r=1;r<s;++r){let h=!1,d=e[r],c=e[r+1];if(d!==c&&(r!==1||d!==e[0]))if(a)h=!0;else{let l=r*i,f=l-i,u=l+i;for(let p=0;p!==i;++p){let w=n[l+p];if(w!==n[f+p]||w!==n[u+p]){h=!0;break}}}if(h){if(r!==o){e[o]=e[r];let l=r*i,f=o*i;for(let u=0;u!==i;++u)n[f+u]=n[l+u]}++o}}if(s>0){e[o]=e[s];for(let r=s*i,h=o*i,d=0;d!==i;++d)n[h+d]=n[r+d];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,a=new i(this.name,e,n);return a.createInterpolant=this.createInterpolant,a}};tt.prototype.TimeBufferType=Float32Array;tt.prototype.ValueBufferType=Float32Array;tt.prototype.DefaultInterpolation=Ha;var jt=class extends tt{constructor(e,n,i){super(e,n,i)}};jt.prototype.ValueTypeName="bool";jt.prototype.ValueBufferType=Array;jt.prototype.DefaultInterpolation=Hi;jt.prototype.InterpolantFactoryMethodLinear=void 0;jt.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends tt{};qa.prototype.ValueTypeName="color";var Xa=class extends tt{};Xa.prototype.ValueTypeName="number";var Ka=class extends zn{constructor(e,n,i,a){super(e,n,i,a)}interpolate_(e,n,i,a){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,h=(i-n)/(a-n),d=e*r;for(let c=d+r;d!==c;d+=4)se.slerpFlat(s,0,o,d-r,o,d,h);return s}},Bi=class extends tt{InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends tt{constructor(e,n,i){super(e,n,i)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=Hi;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends tt{};Ya.prototype.ValueTypeName="vector";var ja=class{constructor(e,n,i){let a=this,s=!1,o=0,r=0,h,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(c){r++,s===!1&&a.onStart!==void 0&&a.onStart(c,o,r),s=!0},this.itemEnd=function(c){o++,a.onProgress!==void 0&&a.onProgress(c,o,r),o===r&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,l){return d.push(c,l),this},this.removeHandler=function(c){let l=d.indexOf(c);return l!==-1&&d.splice(l,2),this},this.getHandler=function(c){for(let l=0,f=d.length;l<f;l+=2){let u=d[l],p=d[l+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null}}},Pd=new ja,Ja=class{constructor(e){this.manager=e!==void 0?e:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(a,s){i.load(e,a,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns="\\[\\]\\.:\\/",zd=new RegExp("["+ns+"]","g"),is="[^"+ns+"]",Ld="[^"+ns.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",is),Dd=/(WCOD+)?/.source.replace("WCOD",Ld),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",is),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",is),Ud=new RegExp("^"+Hd+Dd+Fd+Nd+"$"),Bd=["material","materials","bones","map"],$a=class{constructor(e,n,i){let a=i||ie.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,a)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},ie=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zd,"")}static parseTrackName(e){let n=Ud.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);Bd.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===n||r.uuid===n)return r;let h=i(r.children);if(h)return h}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[n++]=i[a]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,a=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===d){d=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let o=e[a];if(o===void 0){let d=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+a+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=$a;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ep=new Float32Array(1);var Uo=new G,Oi=class{constructor(e,n,i=0,a=1/0){this.ray=new Wn(e,n),this.near=i,this.far=a,this.camera=null,this.layers=new Di,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Uo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uo),this}intersectObject(e,n=!0,i=[]){return Za(e,this,i,n),i.sort(Bo),i}intersectObjects(e,n=!0,i=[]){for(let a=0,s=e.length;a<s;a++)Za(e[a],this,i,n);return i.sort(Bo),i}};function Bo(t,e){return t.distance-e.distance}function Za(t,e,n,i){let a=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(a=!1),a===!0&&i===!0){let s=t.children;for(let o=0,r=s.length;o<r;o++)Za(s[o],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ke={models:null,scen:null,clips:null,tex:{},mats:{},nat:{}},Lt=(t=0,e=0,n=0)=>new S(t,e,n),Jn={time:{value:0},wind:{value:new S(.8,0,.5)}};var as="vec3 fogTone(vec3 d){vec3 n=normalize(d);float s=max(dot(n,normalize(vec3(.30,.10,-.95))),0.);return mix(vec3(.43,.48,.54),vec3(.88,.75,.58),pow(s,2.)*.8)+vec3(.02,.03,.04)*smoothstep(-.1,.3,n.y);}";W.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;W.fog_vertex=`#ifdef USE_FOG
{vec4 fp=vec4(transformed,1.);
#ifdef USE_INSTANCING
fp=instanceMatrix*fp;
#endif
vFogP=(modelMatrix*fp).xyz;}
#endif`;W.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;`+as+`
#endif`;W.fog_fragment=`#ifdef USE_FOG
{vec3 fd=vFogP-cameraPosition;float fl=length(fd),fh=exp(-max(vFogP.y,0.)*.16);float fa=1.-exp(-fogDensity*fogDensity*fl*fl);float gm=smoothstep(40.,210.,length(vFogP.xz))*fh*.62*clamp(fogDensity/.0036,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTone(fd),clamp(max(fa,gm),0.,1.));}
#endif`;var Vd=[0,`{vec3 t=diffuseColor.rgb,k=vColor.rgb*vColor.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,mix(.60,1.,vColor.a))*mix(.86,1.,vColor.a);float au=smoothstep(.28,.46,t.r-t.b)*smoothstep(.10,.20,t.g),me=vColor.a,w=bn(vRest*5.)*.6+bn(vRest*19.)*.4,l=dot(k,vec3(.3,.59,.11));vec3 c=t*k*1.12;c=mix(c,c*vec3(.62,.60,.66)+vec3(.004),uDark);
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
vec2 b=vec2(abs(vRest.z+.09)-.36,.92-vRest.y);float e=max(b.x,b.y);if(e<0.&&abs(vRest.x)>.02){float bd=step(-.05,e)*step(e,-.02),wv=bn(vRest*vec3(90.,90.,90.));vec3 k=uBlk.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,.7)*(.45+.6*wv);float sd=step(abs(vRest.z+.07),.25)*step(1.16,vRest.y);k=mix(k,vec3(.075,.040,.022)*(.6+.8*bn(vRest*22.)),sd);c=mix(k,vec3(.24,.16,.06),bd*(1.-sd));sR=.85-.3*sd;}else c*=mix(.5,1.,smoothstep(0.,.05,e));diffuseColor.rgb=c;}`];function Vi(t){t.userData.burn=t.userData.burn&&t.userData.fresh?t.userData.burn:{value:0};let e=t.userData.dark,n=t.userData.stone,i=t.userData.nat||0;return t.onBeforeCompile=a=>{a.uniforms.uBurn=t.userData.burn,a.uniforms.uVein={value:e?Ke.tex.m2_d:Ke.tex.m1_d},a.uniforms.uDark={value:e?1:0},a.uniforms.uBlk={value:t.userData.blk||new be},a.uniforms.uTeam={value:t.userData.team||new be(0,0,0,0)},a.uniforms.uCap={value:t.userData.cap||new te(1,1,1)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform float uBurn,uDark; uniform vec3 uCap; uniform vec4 uBlk,uTeam; uniform sampler2D uVein; float sM,sR,sA;
float bh(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float bE=0.;if(uBurn>0.){float q=bn(vRest*7.)*.6+bn(vRest*21.)*.4;float k=uBurn*1.25-q;if(k>.12)discard;bE=smoothstep(-.10,.12,k);}`).replace("#include <color_fragment>",i?Vd[i]:n?`{vec3 t=diffuseColor.rgb;float au=smoothstep(.09,.24,t.r-t.b),st=smoothstep(.05,.13,t.b-t.r);float cv=clamp(dot(t,vec3(.333)),0.,1.);vec2 uv=vRest.xy*.62+vRest.zx*vec2(.37,.29);vec3 vn=texture2D(uVein,uv).rgb;
vec3 ms=uDark>.5?(vn*vec3(1.0,.90,.82)*1.1+vec3(.019,.018,.020)):(pow(vn,vec3(2.0))*vec3(1.28,1.20,1.06));ms*=uDark>.5?vec3(mix(.35,1.,smoothstep(.16,.72,cv))):mix(vec3(.50,.44,.38),vec3(1.),smoothstep(.12,.66,cv));
vec3 gd=mix(vec3(.86,.60,.30),vec3(.70,.46,.22),uDark)*(.45+.65*cv),sl=mix(vec3(.62,.62,.62),vec3(.20,.20,.21),uDark)*(.35+.9*cv);
diffuseColor.rgb=mix(mix(ms,gd,au),sl,st);sM=max(au,st);sR=mix(mix(.40,.20,uDark)+.22*(bn(vRest*9.)-.4),.27+.16*bn(vRest*30.),sM);if(uBlk.a>1.5){float ey=smoothstep(.035,.15,cv);diffuseColor.rgb*=mix(.07,1.,ey);sR=mix(.10,sR,ey);}}`:`sM=0.;sR=roughness;
#include <color_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(sR,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(sM,metalness);").replace("#include <aomap_fragment>",i===5?"{float k=sA*sA*(3.-2.*sA);reflectedLight.indirectDiffuse*=mix(.34,1.15,k);reflectedLight.indirectSpecular*=mix(.10,1.,k);reflectedLight.directDiffuse*=mix(.45,1.,k);reflectedLight.directSpecular*=mix(.15,1.,k);float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6)*k;reflectedLight.indirectDiffuse+=(diffuseColor.rgb*1.2+vec3(.10,.085,.06))*rm*.9;}":"#include <aomap_fragment>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(bE>0.){diffuseColor.rgb*=1.-bE*.95;totalEmissiveRadiance+=vec3(4.,1.45,.34)*smoothstep(.45,1.,bE);}`)},t.customProgramCacheKey=()=>"carved"+i+(n?1:0)+(t.vertexColors?1:0),t}var Yn=new se,jo=new se,Wd=new se,qd=new se,Jo=new Oe,nt={};{let t=(e,n,i)=>new se().setFromEuler(new Oe(e,n,i,"ZYX"));nt.LeftUpLeg=t(-1.02,.1,.52),nt.RightUpLeg=t(-1.02,-.1,-.52),nt.LeftLeg=t(1.12,0,-.32),nt.RightLeg=t(1.12,0,.32),nt.LeftFoot=t(-.28,.15,0),nt.RightFoot=t(-.28,-.15,0),nt.LeftToeBase=t(0,0,0),nt.RightToeBase=t(0,0,0),nt.Hips=t(-.04,0,0)}var en=class{constructor(e,n,i){let a=i&&i.m[e]||Ke.models[e],s=i?i.mats:Ke.mats[n];this.m=a,this.model=e,this.side=n,this.root=new rt,this.root.scale.setScalar(a.scale),this.bones=a.bones.map(h=>{let d=new In;return d.name=h,d}),this.ix={},a.bones.forEach((h,d)=>this.ix[h]=d);let o=[];a.bones.forEach((h,d)=>{let c=a.par[d],l=a.j[d],f=this.bones[d];if(c<0)f.position.set(...l),this.root.add(f);else{let u=a.j[c];f.position.set(l[0]-u[0],l[1]-u[1],l[2]-u[2]),this.bones[c].add(f)}o.push(new G().makeTranslation(-l[0],-l[1],-l[2]))}),this.skel=new Xn(this.bones,o),this.meshes=[];let r=e==="horse";for(let h of a.parts){let d=new qn(h.geo,s[h.mat]||s.nc);d.bind(this.skel,new G),d.castShadow=!0,d.receiveShadow=!0,d.boundingSphere=new Xe(Lt(0,1,0),r?2.6:2.4),this.root.add(d),this.meshes.push(d)}this.base=Lt(...a.j[0]),this.cur=null,this.prev=null,this.mix=1,this.mixT=.25,this.speed=1,this.ride=!1,this.capes=r?null:[0,1,2].map(()=>({p:.1,r:0,vp:0,vr:0})),this.vel=Lt(),this.seed=Math.random()*100,this.nb=r?this.bones.length:22,this.tmp=Array.from({length:this.nb},()=>new se)}play(e,{fade:n=.25,speed:i=1,at:a=0,loop:s,hold:o=!0}={}){let r=Ke.clips[e];if(!r)throw new Error("clip "+e);return this.cur&&n>0?(this.prev=this.cur,this.mix=0,this.mixT=n):(this.prev=null,this.mix=1),this.cur={c:r,t:a*r.dur,speed:i,loop:s??r.loop,name:e},r.dur/i}get left(){let e=this.cur;return e?(e.c.dur-e.t)/e.speed:0}sample(e,n,i){let a=e.c,s=Math.min(e.t/a.dur,1)*(a.n-1),o=Math.min(s|0,a.n-2),r=s-o,h=a.Q,d=a.b*4;for(let f=0;f<a.b&&f<n.length;f++){let u=o*d+f*4,p=u+d;n[f].set(h[u]+(h[p]-h[u])*r,h[u+1]+(h[p+1]-h[u+1])*r,h[u+2]+(h[p+2]-h[u+2])*r,h[u+3]+(h[p+3]-h[u+3])*r).normalize()}let c=a.P,l=o*3;i.set(c[l]+(c[l+3]-c[l])*r,c[l+1]+(c[l+4]-c[l+1])*r,c[l+2]+(c[l+5]-c[l+2])*r)}update(e){let n=this.cur;if(!n)return;let i=h=>{h.t+=e*h.speed,h.loop?h.t=(h.t%h.c.dur+h.c.dur)%h.c.dur:h.t=Math.min(h.t,h.c.dur)};i(n);let a=this._p||(this._p=Lt()),s=this._pp||(this._pp=Lt());this.sample(n,this.tmp,a);let o=this.bones;if(this.prev){i(this.prev),this.mix=Math.min(1,this.mix+e/this.mixT);let h=this.mix*this.mix*(3-2*this.mix),d=this._o||(this._o=Array.from({length:this.nb},()=>new se));this.sample(this.prev,d,s);for(let c=0;c<this.nb;c++)o[c].quaternion.copy(d[c]).slerp(this.tmp[c],h);a.lerpVectors(s,a,h),this.mix>=1&&(this.prev=null)}else for(let h=0;h<this.nb;h++)o[h].quaternion.copy(this.tmp[h]);let r=this.model==="horse"?1:this.base.y;if(o[0].position.set(this.base.x+a.x*r,this.base.y+a.y*r,this.base.z+a.z*r),this.ride){for(let d in nt)o[this.ix[d]].quaternion.copy(nt[d]);o[0].position.copy(this.base),o[this.ix.Spine].quaternion.slerp(Yn.identity(),.55)}this.pose&&this.pose(o,this.ix,e),this.capes&&this.cloth(Math.min(e,.05))}cloth(e){let n=this.bones,i=this.ix,a=Wd.copy(n[i.Hips].quaternion).multiply(n[i.Spine].quaternion).multiply(n[i.Spine1].quaternion).multiply(n[i.Spine2].quaternion),s=Lt(0,1,0).applyQuaternion(a),o=Kn.clamp((n[0].position.y/this.base.y-.32)/.25,0,1)*Kn.clamp((s.y+.1)/.3,0,1),r=Math.max(0,Math.acos(Math.min(1,s.y))*(s.z>0?1:0)-.1),h=Jn.time.value+this.seed,d=this.vel.z,c=this.vel.x,l=a,f=Math.atan2(2*(a.w*a.y+a.x*a.z),1-2*(a.y*a.y+a.x*a.x));for(let u=0;u<3;u++){let p=this.capes[u],w=Math.sin(h*1.3+u*.8)*.5+Math.sin(h*2.9+u*1.3)*.3,b=({king:.4,queen:.13,bishop:.15}[this.model]||.05)+u*.035+Math.min(d,6)*(.13+u*.055)+(.05+w*.055)*(1+u*.6),m=-c*.1+Math.sin(h*.9+u)*.03*(u+1);p.vp+=((b-p.p)*34-p.vp*6.5)*e,p.vr+=((m-p.r)*34-p.vr*6.5)*e,p.p=Kn.clamp(p.p+p.vp*e,0,1.35),p.r=Kn.clamp(p.r+p.vr*e,-.5,.5),Jo.set(u?p.p:Math.max(p.p,r*.55),f,p.r,"YXZ"),Yn.setFromEuler(Jo),jo.copy(l).invert().multiply(Yn),n[22+u].quaternion.identity().slerp(jo,o),l=u===0?qd.copy(Yn):(this._cq||(this._cq=new se)).copy(Yn)}}burnMats(){let e=new Map;for(let n of this.meshes){let i=e.get(n.material);if(!i){let a=n.material;i=a.clone(),i.userData={dark:a.userData.dark,stone:a.userData.stone,nat:a.userData.nat,cap:a.userData.cap,blk:a.userData.blk},Vi(i),e.set(a,i)}n.material=i}this.burnSet=[...e.values()]}setBurn(e){this.burnSet||this.burnMats();for(let n of this.burnSet)n.userData.burn.value=e;if(e>.55)for(let n of this.meshes)n.castShadow=!1}},Xd=new G,jn=class{constructor(e,n){let i=Ke.steed;this.m=i,this.model="horse",this.side=e,this.root=new rt,this.bones=Array.from({length:i.nb},()=>{let o=new In;return o.matrixAutoUpdate=!1,this.root.add(o),o}),this.skel=new Xn(this.bones,this.bones.map(()=>Xd.clone())),i.marble||={};let a=n?n.coat:i.marble[e]||=(()=>{let o=new Yt({roughness:1,metalness:0,map:i.mat.map,normalMap:i.mat.normalMap,side:$t});return o.normalScale.set(.8,-.8),o.userData.dark=e==="b",o.userData.stone=!0,o.userData.blk=new be(0,0,0,2),Vi(o)})(),s=new qn(i.parts[0].geo,a);s.geometry.setIndex(i.parts[0].lods[0]),s.bind(this.skel,new G),s.castShadow=s.receiveShadow=!0,s.boundingSphere=new Xe(Lt(0,1,0),2.6),this.root.add(s),this.meshes=[s],this.seat=new rt,this.seat.position.set(0,i.seat,-.06),this.bones[i.sb].add(this.seat),this.cur=this.prev=null,this.mix=1,this.mixT=.25,this.vel=Lt(),this.now=new Float32Array(i.nb*12),this.was=new Float32Array(i.nb*12)}play(e,{fade:n=.25,speed:i=1,at:a=0}={}){let s=this.m.clips[e];if(!s)throw new Error("clip "+e);return this.cur&&n>0?(this.was.set(this.now),this.prev=!0,this.mix=0,this.mixT=n):(this.prev=null,this.mix=1),this.cur={c:s,t:a*s.d,speed:i,name:e},s.d/i}get left(){let e=this.cur;return e?(e.c.d-e.t)/e.speed:0}update(e){let n=this.cur;if(!n)return;let i=n.c,a=this.now,s=a.length;n.t+=e*n.speed,n.t=i.loop?n.t%i.d:Math.min(n.t,i.d);let o=i.loop?n.t/i.d*i.n:n.t/i.d*(i.n-1),r=Math.min(i.n-1,Math.floor(o)),h=i.loop?(r+1)%i.n:Math.min(r+1,i.n-1),d=o-r,c=r*s,l=h*s,f=1;this.prev&&(this.mix=Math.min(1,this.mix+e/this.mixT),f=this.mix*this.mix*(3-2*this.mix),this.mix>=1&&(this.prev=null));for(let w=0;w<s;w++){let b=i.M[c+w]*(1-d)+i.M[l+w]*d;a[w]=f<1?this.was[w]*(1-f)+b*f:b}let u=this.pose&&this.pose()||0,p=this.m.clips.h_kick.M;this.bones.forEach((w,b)=>{let m=b*12,v=M=>u?a[m+M]*(1-u)+p[m+M]*u:a[m+M];w.matrix.set(v(0),v(1),v(2),v(3),v(4),v(5),v(6),v(7),v(8),v(9),v(10),v(11),0,0,0,1),w.matrixWorldNeedsUpdate=!0})}};jn.prototype.burnMats=en.prototype.burnMats;jn.prototype.setBurn=en.prototype.setBurn;var Wi={ma:["Morocco","Saadian army","1578","#d8d2c6","#7a1420","#c98a5a","#e8dcc4"],es:["Spain","The Tercios","1580","#3a2114","#a3171d","#cdb07a","#e6cf96"],pt:["Portugal","Discoveries","1510","#5a3218","#1d5c33","#d8cdb4","#efe6d2"],fr:["France","The Musketeers","1628","#8d8880","#16308c","#d6cbb2","#efe8d8"],en:["England","Cr\xE9cy","1346","#5a3218","#e6e0d2","#a8a294","#c9c3b4"],sc:["Scotland","The Clans","1600","#2a1a12","#21406e","#7f7c76","#a19c92"],no:["Norway","The Vikings","870","#8a6440","#6b2a1c","#6f553c","#93704c"],ru:["Russia","The Tsardom","1550","#2a1a12","#8d1a24","#a8402e","#efe6d2"],it:["Italy","The Legions","AD 50","#e2dccf","#8c1518","#d9c6a4","#b85c3c"],gr:["Greece","The Hoplites","480 BC","#e2dccf","#1f4e8c","#e6dcc4","#c9a25a"],tr:["T\xFCrkiye","The Janissaries","1526","#8d8880","#1f6b3f","#b8a888","#4a7a86"],eg:["Egypt","The Mamluks","1260","#d8d2c6","#d6a02a","#d2b27c","#b0603c"],ir:["Iran","The Immortals","480 BC","#4a2a16","#a3306b","#c9a878","#2f8c9c"],in:["India","The Mughals","1576","#e2dccf","#e0701e","#b0543c","#efe2cc"],mn:["Mongolia","The Horde","1220","#7a5230","#8c2f2a","#8f6f4c","#d9cba8"],cn:["China","The Ming","1600","#3a2114","#a81a1c","#8f8a80","#a83a24"],de:["Germany","The Landsknechts","1525","#3a2114","#b8431a","#b9b2a2","#8f877a"],ml:["Mali","The Songhai","1591","#8a6440","#b8862a","#c08a55","#8a5a32"],jp:["Japan","The Samurai","1600","#2a1a12","#a81a1c","#e9e4d8","#3a3a40"],mx:["Mexico","The Aztecs","1500","#7a4a2a","#1f8a7a","#c9b08a","#a8402e"]};Wi.mx.foot=!0;var $o=2.5,Yd=3/$o;var Lp=14.2/Yd;var Le=(t=0,e=0,n=0)=>new S(t,e,n),Qo=()=>new se;var Jd=t=>t*t*(3-2*t),Ln=(t,e,n)=>t+(e-t)*n,Y=(t,e,n={})=>({p:t,d:e,u:n.u||[0,1,0],r:n.r??0,l:n.l??null,tw:n.tw||0,lean:n.lean||0,w:n.w??1});function er(t,e,n){let i=(a,s)=>a.map((o,r)=>Ln(o,s[r],n));return{p:i(t.p,e.p),d:i(t.d,e.d),u:i(t.u,e.u),r:t.r===null||e.r===null?n<.5?t.r:e.r:Ln(t.r,e.r,n),l:t.l===null||e.l===null?n<.5?t.l:e.l:Ln(t.l,e.l,n),tw:Ln(t.tw,e.tw,n),lean:Ln(t.lean,e.lean,n),w:Ln(t.w,e.w,n)}}var ht=t=>e=>{if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<t[n][0])return er(t[n-1][1],t[n][1],Jd((e-t[n-1][0])/(t[n][0]-t[n-1][0])));return t[t.length-1][1]},$d=Math.sin,je=t=>()=>t,oe=(t,e=.01,n=2)=>i=>({...t,p:[t.p[0],t.p[1]+$d(i*n)*e,t.p[2]]}),it={slope:Y([.19,1.13,.13],[-.1,.86,-.5],{r:null,l:.3,u:[0,.5,.86]}),port:Y([-.13,1.03,.27],[.62,.78,.05],{r:.02,l:-.4,u:[0,0,1]}),aim:Y([-.115,1.425,.3],[.05,.01,1],{r:.03,l:-.42,tw:-.55,lean:.04}),ready:Y([-.17,1.16,.2],[.12,.22,1],{r:.03,l:-.4,tw:-.4}),load:Y([.05,.5,.36],[-.03,1,-.16],{r:null,l:-.42,u:[0,.1,1],lean:.1}),kick:Y([-.13,1.455,.22],[.05,.15,1],{r:.03,l:-.42,tw:-.62,lean:-.05})},Ce={rest:Y([-.31,1.22,.17],[0,1,.015],{u:[0,0,1],r:-.05}),walk:Y([-.27,1.12,.2],[.05,1,-.1],{u:[0,0,1],r:-.12,l:.28}),run:Y([-.24,1.08,.06],[.1,.42,1],{r:.1,l:-.42,tw:-.35}),low:Y([-.2,1.17,-.1],[.07,.03,1],{r:.18,l:-.42,tw:-.62,lean:.1}),back:Y([-.21,1.21,-.36],[.06,.02,1],{r:.18,l:-.55,tw:-.75,lean:.03}),out:Y([-.12,1.22,.46],[.04,.02,1],{r:.22,l:-.26,tw:-.1,lean:.24}),slant:Y([-.22,1.24,.02],[.05,.85,1],{r:.16,l:-.4,tw:-.45})},Se={rest:Y([-.31,1.16,.17],[0,1,.02],{u:[0,0,1],r:-.05}),walk:Y([-.21,1.06,.2],[.18,1,-.08],{u:[0,0,1],r:-.04,l:-.4}),run:Y([-.16,1.02,.2],[.4,.8,.55],{r:.1,l:-.4,tw:-.3}),low:Y([-.22,1.1,.06],[.1,.42,1],{r:.22,l:-.36,tw:-.55,lean:.08}),up:Y([-.17,1.62,-.02],[.1,.72,-.7],{r:.26,l:-.22,tw:-.5,lean:-.1}),hit:Y([-.04,1.18,.42],[.02,-.1,1],{r:.28,l:-.26,tw:.05,lean:.3}),thr:Y([-.12,1.2,.4],[.04,.08,1],{r:.26,l:-.3,tw:-.1,lean:.22})},Re={rest:Y([-.33,1.14,.16],[0,1,.02],{u:[0,0,1]}),walk:Y([-.3,1.08,.18],[0,1,.16],{u:[0,0,1]}),run:Y([-.34,1.1,.02],[.03,.4,1],{tw:-.2}),low:Y([-.32,1.24,-.04],[.08,.04,1],{tw:-.35,lean:.05}),back:Y([-.36,1.5,-.22],[.12,-.02,1],{tw:-.6}),out:Y([-.16,1.46,.52],[.02,-.1,1],{tw:.25,lean:.2})},$n={back:Y([-.4,1.62,-.34],[.1,.24,1],{tw:-.85,lean:-.12}),out:Y([-.17,1.66,.5],[.02,.06,1],{tw:.35,lean:.26}),gone:Y([-.1,1.2,.42],[0,-.4,1],{tw:.45,lean:.3,w:0}),draw:Y([-.33,1.1,.12],[0,1,.1],{w:0})},Ye={rest:Y([-.35,1.18,.2],[0,1,.05],{u:[0,0,1]}),run:Y([-.33,1.14,.16],[.04,.75,.62],{}),couch:Y([-.27,1.2,.02],[.07,-.09,1],{r:.06,lean:.22,tw:-.12}),thr:Y([-.24,1.32,.3],[.05,-.32,1],{r:.06,lean:.3,tw:.1})},Ht={rest:Y([.3,1.06,.26],[.75,0,.66],{r:null,l:0}),hold:Y([.4,1.46,.44],[.55,.1,.84],{r:.3,l:0,tw:.1}),drawn:Y([.42,1.5,.46],[.55,.12,.84],{r:.52,l:0,tw:-.3}),sent:Y([.43,1.5,.47],[.55,.12,.84],{r:.72,l:0,tw:-.42})},Zo=ht([[0,Ht.rest],[.45,Ht.hold],[1.15,Ht.drawn],[1.45,Ht.drawn],[1.56,Ht.sent],[2.2,Ht.rest]]),$="hand",ee="hip",qi="back",D="no",tn=(t,e)=>({impact:["impact",0,0,t,0,e],death:["death",0,0,"drop",0,e],death2:["death2",0,0,"drop",0,e],death3:["death3",0,0,"drop",0,e]});var Xi={gun:{idle:["nidle",6,1,oe(it.slope),.8,ee],walk:["walk",0,1,oe(it.slope,.012,11.6),.8,ee],run:["run",0,1,oe(it.port,.02,15),.6,ee],ready:["nidle",6,1,oe(it.ready,.006),.85,ee],aim:["nidle",1.1,0,ht([[0,it.ready],[.6,it.aim]]),.9,ee],fire:["nidle",1,0,ht([[0,it.aim],[.07,it.kick],[.45,it.aim],[1,it.ready]]),.9,ee],load:["nidle",3.48,1,je(it.load),.8,ee],slash:["slash",0,0,qi,0,$],attack2:["attack2",0,0,qi,0,$],cheer:["cheer",0,1,qi,0,$],...tn(qi,ee)},pike:{idle:["nidle",6,1,je(Ce.rest),.8,D],walk:["walk",0,1,oe(Ce.walk,.012,11.6),.75,D],run:["run",0,1,oe(Ce.run,.02,15),.5,D],level:["nidle",6,1,oe(Ce.low,.008,2.4),.8,D],slant:["nidle",6,1,oe(Ce.slant,.008,2),.8,D],lwalk:["walk",0,1,oe(Ce.low,.014,11.6),.7,D],swalk:["walk",0,1,oe(Ce.slant,.014,11.6),.7,D],thrust:["nidle",1.15,0,ht([[0,Ce.low],[.32,Ce.back],[.55,Ce.out],[.72,Ce.out],[1.15,Ce.low]]),.8,D],cheer:["cheer",0,1,je(Ce.rest),.4,D],...tn(je(Ce.low),D)},pole:{idle:["nidle",6,1,je(Se.rest),.8,D],walk:["walk",0,1,oe(Se.walk,.012,11.6),.75,D],run:["run",0,1,oe(Se.run,.02,15),.5,D],level:["nidle",6,1,oe(Se.low,.01,2.4),.8,D],lwalk:["walk",0,1,oe(Se.low,.014,11.6),.7,D],chop:["nidle",1.25,0,ht([[0,Se.low],[.42,Se.up],[.62,Se.hit],[.82,Se.hit],[1.25,Se.low]]),.7,D],thrust:["nidle",1.05,0,ht([[0,Se.low],[.28,Ce.back],[.5,Se.thr],[.65,Se.thr],[1.05,Se.low]]),.8,D],cheer:["cheer",0,1,je(Se.rest),.4,D],...tn(je(Se.low),D)},spear:{idle:["nidle",6,1,je(Re.rest),.8,D],walk:["walk",0,1,oe(Re.walk,.012,11.6),.6,D],run:["run",0,1,oe(Re.run,.02,15),.5,D],level:["idle",0,1,oe(Re.low,.008,2.4),.4,D],lwalk:["walk",0,1,oe(Re.low,.014,11.6),.6,D],thrust:["idle",1.05,0,ht([[0,Re.low],[.32,Re.back],[.52,Re.out],[.68,Re.out],[1.05,Re.low]]),.5,D],cheer:["cheer",0,1,$,0,D],...tn(je(Re.low),D)},jav:{idle:["nidle",6,1,je(Re.rest),.8,ee],walk:["walk",0,1,oe(Re.walk,.012,11.6),.6,ee],run:["run",0,1,oe(Re.run,.02,15),.5,ee],throw:["idle",1.5,0,ht([[0,Re.rest],[.5,$n.back],[.74,$n.out],[.76,{...$n.out,w:0}],[1,$n.gone],[1.5,$n.draw]]),.5,ee],slash:["slash",0,0,D,0,$],attack2:["attack2",0,0,D,0,$],level:["idle",0,1,D,0,$],cheer:["cheer",0,1,D,0,$],...tn(D,$)},sword:{idle:["idle",0,1,D,.3,$],walk:["walk",0,1,D,0,$],run:["run",0,1,D,0,$],slash:["slash",0,0,D,0,$],attack2:["attack2",0,0,D,0,$],cheer:["cheer",0,1,D,0,$],...tn(D,$)},bow:{idle:["nidle",6,1,"lhand",.6,ee],walk:["walk",0,1,"lhand",.4,ee],run:["run",0,1,"lhand",0,ee],draw:["draw",0,0,"lhand",0,ee],aim:["aim",0,1,"lhand",0,ee],slash:["slash",0,0,"lhand",0,$],cheer:["cheer",0,1,"lhand",0,$],...tn("lhand",ee)},king:{idle:["gsidle",0,1,D,0,$],walk:["gswalk",0,1,D,0,$],run:["run",0,1,D,0,$],slash:["gsattack",0,0,D,0,$],impact:["impact",0,0,D,0,$],death:["gsdeath",0,0,D,0,$],cheer:["cheer",0,1,D,0,$]}};Xi.longbow=Xi.bow;var ss=(t,e,n,i,a=[])=>[["idle","h_idle","idle",0,1,t,.5,ee],["run","h_gallop","idle",0,1,e,.5,ee],["walk","h_gallop","idle",0,1,e,.5,ee],["slash","h_idle","slash",1.5,0,D,0,$],["charge","h_gallop","idle",1.2,0,n,.7,ee],["rear","h_rear","slash",1.7,0,D,0,$],["death","h_fall","death3",1.7,0,D,0,ee],["cheer","h_rear","cheer",1.8,0,D,0,$],...a],Zd=ss(D,D,D).map(t=>(t=t.slice(),t[7]=$,t[0]==="charge"&&(t[2]="slash",t[3]=1.5,t[6]=0),t)),tr={sabre:Zd,lance:ss(je(Ye.rest),oe(Ye.run,.02,10),ht([[0,Ye.couch],[.35,Ye.couch],[.6,Ye.thr],[1.2,Ye.couch]]),0,[["couch","h_gallop","idle",0,1,oe(Ye.couch,.015,10),.7,ee],["thrust","h_idle","idle",1.1,0,ht([[0,Ye.run],[.35,{...Ye.couch,p:[-.32,1.36,-.12]}],[.55,Ye.thr],[.7,Ye.thr],[1.1,Ye.run]]),.6,ee]]),harch:ss(je(Ht.rest),oe(Ht.rest,.015,10),D,0,[["shoot","h_idle","idle",2.2,0,Zo,.8,ee],["rshoot","h_gallop","idle",2.4,0,Zo,.8,ee]]).map(t=>(t[0]==="charge"&&(t[2]="slash",t[3]=1.5,t[7]=$,t[6]=0),t))},Fp=Le(),Np=Le(),Up=Le(),Bp=Le(),Op=Le(),Gp=Le(),Vp=Qo(),Wp=Qo(),qp=new G,Xp=new G,Kp=new G,Yp=new Oe;var Qd={level:Le(0,1.2,.4),lwalk:Le(0,1.19,.39),thrust:Le(.1,1.2,.36),throw:Le(.12,1.18,.4),run:Le(.1,1.12,.3)},eu={Left:Le(.27,.86,.06),Right:Le(-.27,.86,.06)},tu=Le(0,-.2,1);var nn=(t=0,e=0,n=0)=>new S(t,e,n);var cm=new G,dm=new G,um=new G,fm=new G,pm=new G().makeScale(0,0,0);var mm=(t=>{let e=new G,n=nn(.1,-.62,-.78).normalize(),i=nn(1,.1,0),a=nn().crossVectors(n,i).normalize();return i.crossVectors(a,n),e.makeBasis(i,a,n).setPosition(t),e})(nn(.205,1.01,.1)),gm=(()=>{let t=nn(-.52,.84,.05).normalize(),e=nn(0,0,-1),n=nn().crossVectors(e,t).normalize();return e.crossVectors(t,n),new G().makeBasis(n,e,t).setPosition(.1,1.13,-.19)})();var rr=()=>new G,Tm=rr(),Sm=rr();var Ki=(t,e,n,i="XYZ")=>new se().setFromEuler(new Oe(t,e,n,i)),Om={a:Ki(0,0,1.18).premultiply(Ki(-.22,0,0)),f:Ki(0,1.42,0),h:Ki(0,0,0)};var Gm=new S;var Vm=new ze;var Yi={ma:["1549 to 1603. Sultan of Morocco for twenty-five years.","He came to the throne on the day of Wadi al-Makhazin in 1578, where his brother the sultan died. People called him al-Dhahabi, the Golden. In 1591 his army crossed the Sahara and beat the Songhai at Tondibi. He built the Badi palace in Marrakesh.",'Probably him: "Sharif, King of Fez and Morocco", engraving by Andr\xE9 Thevet, 1584'],es:["1507 to 1582. The most feared Spanish general of his age.","He won at M\xFChlberg in 1547 for Charles V, and ruled the Netherlands with an iron hand from 1567. At seventy-two he was called back to take Portugal, and did it in a few weeks in 1580.","Painted by Antonis Mor, 1557"],pt:["About 1453 to 1515. Governor of Portuguese India.","He took Goa in 1510, Malacca in 1511 and Hormuz in 1515, which gave Portugal hold of the spice routes. He died on his ship within sight of Goa.","Portrait from Goa, 16th century"],fr:["1579 to 1646. Marshal of France from 1622.","A favourite at the court of Henri IV, he fought for Louis XIII at the siege of La Rochelle. Cardinal Richelieu locked him in the Bastille for twelve years, where he wrote his memoirs.","Portrait at the Ch\xE2teau de Beauregard, 17th century"],en:["About 1312 to 1360. William de Bohun, Constable of the English army.","He fought at sea at Sluys in 1340, won at Morlaix in 1342, and was one of the commanders beside Edward III at Cr\xE9cy in 1346.","No portrait of him survives. These are arms of his time"],sc:["Died 1604. Chief of the MacGregors of Glenstrae.","He beat the Colquhouns at Glen Fruin in February 1603. The Crown answered by banning the very name MacGregor, and he was hanged in Edinburgh the next year.","No portrait of him survives. These are arms of his people"],no:["9th century. Uncle of King Harald Fairhair.","Harald became king at about ten years old, and Guthorm led his army for him. What we know comes from the sagas, written some three hundred years later.","No portrait of him survives. These are arms of his time"],ru:["Died 1565. Prince Alexander Gorbaty-Shuisky.","The leading Russian general at the taking of Kazan in 1552. Ivan the Terrible had him executed in 1565.","Ivan the Terrible gives him his command. Miniature from the 1560s"],it:["Died AD 52. Roman governor of Britain.","He beat the British leader Caratacus in the hills of Wales and sent him to Rome in chains. Tacitus says he died in Britain, worn out by the war.","No portrait of him survives. These are arms of Rome"],gr:["About 524 to 459 BC. General and statesman of Athens.","He talked Athens into building a fleet, and with it beat the Persians at Salamis in 480 BC. The Athenians later drove him out, and he ended his life governing a city for the Persian king.","Roman bust after a Greek original, Ostia"],tr:["About 1495 to 1536. Grand Vizier to Suleiman.","Taken as a slave when young, he became the Sultan\u2019s closest friend. He commanded at Moh\xE1cs in 1526 and at the siege of Vienna in 1529. Suleiman had him put to death in 1536.","Engraving, 16th century"],eg:["About 1223 to 1277. Sultan of Egypt and Syria.","Sold as a slave when young, he rose through the Mamluk guard. He led the vanguard that beat the Mongols at Ain Jalut in 1260, took the throne that same year, and ruled for seventeen.","Thought to show him: from a Mamluk brass basin, about 1330"],ir:["5th century BC. Commander of the Immortals.","He led the ten thousand royal guards of King Xerxes. Herodotus tells how he took them over the mountain by night, behind the Spartans at Thermopylae in 480 BC.","No portrait of him survives. This is a Persian guard from Persepolis"],in:["1550 to 1614. Raja of Amber, general of Akbar.","He commanded the Mughal army at Haldighati in 1576, and later governed Kabul and Bengal. He was one of the highest-ranking men in the empire.","Mughal portrait, about 1590"],mn:["About 1175 to 1248. General of Genghis Khan and \xD6gedei.","He rode around the Caspian Sea with twenty thousand men between 1220 and 1223, and planned the invasion of Hungary in 1241. Few commanders in history covered more ground.","Chinese drawing, 16th century"],cn:["Died 1619. General of the Ming.","He fought the Japanese in Korea in the 1590s, and crushed the revolt at Bozhou in 1600. He was killed at Sarhu, fighting the Manchus. Stories say his great blade weighed more than any other man could swing.","No portrait of him that we could find. These are arms of his army"],de:["1473 to 1528. Called the father of the Landsknechts.","He won at Bicocca in 1522 and at Pavia in 1525, where the King of France was captured. In 1527 his unpaid men turned on him, and the shock ended his career.","Painted by Christoph Amberger"],ml:["16th century. Prince and commander of the Songhai.","Brother of Askia Ishaq II. After the defeat at Tondibi in 1591 the army chose him as ruler, and he was killed soon after while in Moroccan hands.","No portrait of him survives. These are arms from his part of the world"],jp:["1548 to 1610. General of Tokugawa Ieyasu.","They said he fought in more than fifty battles and was never wounded. He was known for his antler helmet and his spear, Tonbokiri. He fought at Sekigahara in 1600.","Portrait from the early 17th century"],mx:["Died in the early 1500s. Prince and general of Tenochtitlan.","Elder brother of Moctezuma II. He was passed over for the throne, and was killed in war against Huexotzinco.","No portrait of him survives. These are arms of his people"]};var U=(t,e,n,i,a,s,o,r={})=>({n:t,d:e,at:n,won:i,t:a,g:s,land:{town:!1,fort:!1,...o},...r}),k=(t,e,n,i,a=1,s=0)=>({k:"hill",x:t,z:e,r:n,h:i,l:a,a:s}),ye=(t,e,n,i,a,s=1,o=0)=>({k:"mesa",x:t,z:e,r:n,h:i,ramp:a,l:s,a:o}),Ee=(t,e,n,i,a)=>({k:"ridge",p:t,w:e,h:n,gaps:i,flat:a}),os=(t,e,n,i,a)=>({k:"step",x:t,z:e,n,w:i,h:a}),cr={"ma-pt":U("Wadi al-Makhazin","4 August 1578","near Ksar el-Kebir, Morocco","ma","A hot, open plain with rivers at the Portuguese back. When their line broke there was nowhere to go. Two kings and a pretender died that day.",{ma:"abd",pt:"sebastian"},{river:!0,riverAt:[[-130,-66],[-30,-80],[40,-72],[130,-84]],bridge:26,s:[k(-62,54,32,9),k(66,30,26,6),k(50,-46,22,4)],woods:[[-64,-50,12],[70,62,12]],look:{dry:.75,rough:.5,trees:.5,far:30}}),"ma-ml":U("Tondibi","13 March 1591","on the Niger, north of Gao","ma","Sandy ground beside the Niger. The Songhai drove a thousand cattle at the Moroccan guns, and the noise sent the herd back into their own men.",{ma:"judar",ml:"ishaq"},{sea:{n:[-1,0],at:66},s:[k(54,-30,26,6),k(60,44,24,5)],woods:[[66,6,10]],look:{sand:.85,dune:5,grass:.28,trees:.3,rough:.5,far:16}}),"ma-es":U("Zallaqa","23 October 1086","north of Badajoz, Spain","ma","The Almoravids from Morocco came to help the emirs of Spain. Yusuf let the Castilians wear themselves out on his front ranks, then went round and hit their camp.",{ma:"tashfin",es:"alfonso"},{river:!0,riverAt:[[-130,6],[-40,-6],[50,4],[130,-4]],s:[k(-44,46,30,10),k(48,-48,32,11),k(54,52,22,6),k(-60,-50,22,6)],woods:[[-66,20,13],[66,-18,13],[30,70,11]],look:{dry:.45,rough:.7,far:30}},{m:["ma","es"]}),"ma-tr":U("Wadi al-Laban","spring of 1558","in the hills north of Fes",null,"The Ottomans of Algiers marched on Fes, and the Sultan met them in the hills by this river. The sources do not agree on who won, but the Ottomans turned back.",{ma:"ghalib",tr:"hasan"},{river:!0,riverAt:[[-130,-8],[-50,8],[30,-6],[130,10]],s:[ye(-34,46,23,15,0,1.4),k(46,52,30,17),ye(36,-46,22,14,Math.PI,1.4),k(-52,-50,30,16),Ee([[86,-100],[78,0],[90,100]],24,24)],look:{dry:.5,far:60}}),"ma-fr":U("Isly","14 August 1844","near Oujda, Morocco","fr","Dry open country by the river Isly. Morocco had sheltered the emir Abd el-Kader, and France crossed the border. The horsemen charged the French squares again and again, and could not break them.",{ma:"muh4",fr:"bugeaud"},{river:!0,riverAt:[[-130,-26],[-40,-16],[40,-30],[130,-18]],s:[k(-30,48,34,12,1.5),k(52,40,26,10),{k:"ravine",p:[[60,-130],[44,-40],[66,20],[60,130]],w:9,h:7,gaps:[[52,4,9],[58,70,10]]},k(-56,-56,26,8)],woods:[[-70,8,10]],look:{dry:.9,sand:.2,grass:.5,trees:.25,far:36}},{m:["ma","fr"]}),"ma-en":U("Jew\u2019s Hill, Tangier","4 May 1664","outside Tangier, Morocco","ma","England held Tangier. Its governor led 500 men across the river to clear the woods on this hill, and Ghailan was waiting with thousands. About thirty of the English came back.",{ma:"ghailan",en:"teviot"},{river:!0,riverAt:[[-130,-22],[-40,-12],[40,-24],[130,-14]],bridge:!1,s:[ye(0,42,27,17,0,1.7),k(-58,40,24,13),k(60,34,24,13),{k:"ravine",p:[[-34,10],[-38,44],[-30,90]],w:8,h:7,gaps:[[-36,58,8]]},k(-40,-52,26,8),k(50,-54,24,9)],woods:[[-22,22,13],[26,20,14],[0,58,13],[-60,24,13],[62,18,13]],look:{dry:.25,far:30}},{m:["en"]}),"es-fr":U("Rocroi","19 May 1643","in the Ardennes, France","fr","Flat ground closed in by woods and marsh, with one way through. The French horse went right round, and the last Spanish squares stood alone against the guns.",{es:"melo",fr:"conde"},{s:[k(-20,-48,36,7,1.6),k(28,44,32,5,1.5)],marsh:[[-62,18,20],[66,-26,18]],woods:[[-66,-36,18],[-70,56,17],[68,30,19],[72,66,16],[64,-62,16],[-38,2,9]],look:{rough:.45,far:18}}),"es-pt":U("Alcantara","25 August 1580","by the walls of Lisbon","es","The stream of Alcantara in its steep little valley, one bridge, and the Tagus on the side. Alba held them at the bridge and sent men across higher up.",{pt:"antonio"},{river:!0,riverAt:[[-130,4],[-40,-4],[40,3],[130,-2]],bridge:30,sea:{n:[1,0],at:72},s:[ye(-10,42,24,13,0,2.2),ye(6,-42,24,14,Math.PI,2.2),k(-70,30,24,15),k(-70,-34,24,15)],town:[46,-66],look:{dry:.6,far:30}}),"es-mx":U("Otumba","7 July 1520","east of Mexico City",null,"The high plain of Otumba. The Spaniards were worn out and far fewer, running from Tenochtitlan. Cortes later said he won it by riding down the man who carried the great standard. Historians doubt that.",{es:"cortes",mx:"mat"},{s:[k(-56,-40,30,15),k(60,-50,28,18),k(58,50,24,10),ye(-34,46,15,8,0)],look:{dry:.65,grass:.7,trees:.5,rough:.6,far:78}}),"es-en":U("Najera","3 April 1367","in La Rioja, Spain","en","An open plain with a river and one narrow bridge behind the Castilians. The Black Prince marched in the dark and came out from behind a hill where nobody was looking.",{es:"henry2",en:"prince"},{river:!0,riverAt:[[-130,78],[-20,84],[40,76],[130,84]],bridge:-12,s:[ye(-40,-48,25,15,Math.PI,1.5),k(58,-40,26,9),k(-66,34,22,8),Ee([[88,-100],[84,100]],20,15)],town:[54,62],look:{dry:.3,rough:.5,far:44}},{m:["es"]}),"es-de":U("Muhlberg","24 April 1547","on the Elbe, Saxony","es","Thick fog on the Elbe. A few Spanish soldiers swam the river, and the army crossed before the Saxons understood what was happening.",{de:"saxony"},{river:!0,riverAt:[[-130,14],[-40,6],[40,16],[130,8]],bridge:!1,s:[k(50,-50,26,6),k(-50,50,26,5)],woods:[[-58,-56,18],[-24,-68,18],[14,-70,18],[52,-66,18],[76,-34,16],[-76,-22,15],[66,56,13]],look:{gloom:.85,rough:.4,far:14}}),"en-fr":U("Crecy","26 August 1346","in Picardy, France","en","The English stood on a slope by a windmill, with pits dug in front of them. The French came uphill through the mud, charge after charge, into the arrows.",{en:"edward3",fr:"philip6"},{s:[Ee([[-110,50],[0,40],[110,52]],40,15,null,.34),k(40,-56,32,6)],woods:[[-70,30,17],[-74,62,16],[-58,78,15],[72,70,16],[-70,-50,13]],lone:[16,62],marsh:[[14,-8,13]],look:{rough:.5,gloom:.35,far:18}},{works:{w:[["pit",-16,12],["pit",12,14]]},m:["fr"]}),"en-sc":U("Bannockburn","24 June 1314","below Stirling, Scotland","sc","The English camped on the wet ground between the burns. Bruce came out of the wood on the slope and pushed them back into the bog, where their horse could not turn.",{en:"edward2",sc:"bruce"},{river:!0,riverAt:[[-130,62],[-40,74],[40,66],[130,78]],bridge:!1,s:[os(0,-44,[0,-1],30,15),k(-60,-20,22,7)],marsh:[[-52,30,21],[54,38,22],[6,50,11]],woods:[[-46,-62,18],[-8,-74,17],[34,-66,18],[70,-50,16],[-76,-40,15]],look:{rough:.4,far:46}},{works:{b:[["pit",-34,-6],["pit",34,-8]]},m:["sc","en"]}),"en-no":U("Stamford Bridge","25 September 1066","east of York, England","en","One narrow bridge over the Derwent. The story says a single Viking with an axe held it alone against the whole English army.",{en:"harold",no:"hardrada"},{river:!0,riverAt:[[-130,10],[-40,2],[40,12],[130,2]],bridge:2,s:[k(-36,-44,34,8,1.5),k(50,-50,26,6),k(44,48,30,5)],woods:[[-70,44,14],[72,30,14],[74,-24,13]],look:{rough:.5,far:18}},{m:["en","no"]}),"sc-no":U("Largs","2 October 1263","on the Firth of Clyde, Scotland",null,"A storm drove Norwegian ships ashore. The crews fought on the beach and round a mound above it while the Scots came down from the hills. Both sides said they had won.",{sc:"stewart",no:"haakon"},{sea:{n:[0,-1],at:74},s:[Ee([[-110,92],[0,84],[110,94]],42,26,null,.2),ye(-8,-34,15,9,0,1.3),k(58,34,26,13),k(-62,30,24,11)],look:{rough:.6,gloom:.6,trees:.35,far:44}},{m:["sc","no"]}),"it-gr":U("Cynoscephalae","197 BC","in the hills of Thessaly","it","Hills in thick fog. Both armies stumbled on each other at the top. The phalanx was deadly downhill and came apart on the broken ground.",{it:"flamininus",gr:"philip5"},{s:[Ee([[-100,10],[-36,-4],[30,8],[100,-6]],30,17,[[-8,2,9]],.16),k(-46,48,26,11),k(44,46,24,9),k(-40,-52,26,12),k(48,-50,26,11)],look:{gloom:.95,dry:.45,trees:.5,far:52}},{m:["it","gr"]}),"it-ir":U("Carrhae","53 BC","in the desert of Upper Mesopotamia","ir","Flat desert with nothing to hide behind. The Parthians rode round the legions all day and never ran short of arrows, because camels kept bringing more.",{it:"crassus",ir:"surena"},{s:[k(-60,-52,30,5),k(62,48,30,5)],woods:[],look:{sand:1,dune:4,grass:.06,trees:0,rough:.35,far:12}},{m:["ir"]}),"it-de":U("The Teutoburg Forest","September, AD 9","in Lower Saxony, Germany","de","Three legions strung out on a path between a wooded hill and a bog, in the rain. Arminius had served with Rome, and knew exactly how they marched.",{it:"varus",de:"arminius"},{s:[Ee([[46,-110],[40,-20],[52,40],[46,110]],30,19),k(-20,-50,24,8)],marsh:[[-54,24,22],[-58,-26,21],[-34,62,13]],woods:[[22,-30,16],[44,6,17],[34,44,16],[62,-40,18],[66,40,18],[-4,-62,17],[34,-70,17],[-34,-66,15],[70,2,16],[10,76,14],[-76,52,14],[-12,26,10],[-10,-18,9]],look:{gloom:.9,rough:.6,trees:1.6,far:20}},{works:{b:[["wall",8,-12,29,-14]]},m:["de"]}),"it-eg":U("The Nile","early 47 BC","in the Nile delta, Egypt","it","Young Ptolemy camped on high ground with the Nile on one side and a marsh on the other. Caesar\u2019s men found a way round, and the king drowned trying to get away.",{it:"caesar",eg:"ptolemy"},{river:!0,riverAt:[[-130,10],[-40,2],[40,8],[130,4]],bridge:!1,sea:{n:[1,0],at:68},s:[ye(4,-46,26,14,Math.PI,1.5)],marsh:[[-56,-42,21],[-50,44,14]],look:{dry:.4,sand:.45,grass:.8,trees:.6,rough:.4,far:8}},{m:["eg"]}),"it-sc":U("Mons Graupius","AD 83 or 84","somewhere in the north of Scotland","it","The Caledonians stood in tiers up the side of a hill, chariots on the flat below. Nobody knows today which hill it was.",{it:"agricola",sc:"calgacus"},{s:[os(0,-40,[0,-1],34,24),k(-40,-28,24,8),k(44,-30,24,8),k(-60,50,26,8)],woods:[[-74,20,13],[76,24,13]],look:{dry:.4,rough:.6,trees:.6,gloom:.45,far:66}},{m:["sc"]}),"it-en":U("Boudica\u2019s last battle","AD 60 or 61","somewhere in the Midlands, Britain","it","The Romans chose a narrow place with a wood behind them, so that numbers would not count. The Britons parked their wagons at the back and were trapped against them.",{it:"paulinus",en:"boudica"},{s:[Ee([[-52,8],[-44,50],[-50,112]],24,19),Ee([[52,8],[44,50],[50,112]],24,19),k(0,-66,40,6,1.6)],woods:[[-22,78,16],[4,84,17],[30,78,16],[-70,-40,13],[72,-44,13]],look:{rough:.45,far:20}},{m:["en"]}),"it-fr":U("Alesia","September, 52 BC","in Burgundy, France","it","Vercingetorix held the flat top of a hill. Caesar shut him in with miles of ditches, walls, stakes and hidden pits, and built a second ring facing outwards.",{it:"caesar",fr:"vercingetorix"},{s:[ye(0,-58,34,20,Math.PI,1.9),k(-66,40,28,14),k(66,46,28,15)],river:!0,riverAt:[[-130,-6],[-40,-14],[40,-8],[130,-16]],bridge:!1,woods:[[-72,70,14],[74,72,14]],look:{rough:.5,far:40}},{works:{w:[["wall",-34,18,-13,17],["wall",13,17,34,18],["stakes",-10,13,10,13],["pit",-22,7],["pit",22,7]]},m:["fr"]}),"gr-ir":U("Marathon","490 BC","on the coast of Attica, Greece","gr","A plain between the mountains and the sea, with a great marsh at one end. The Athenians ran at the Persians, and the wings closed on the middle.",{gr:"miltiades",ir:"datis"},{sea:{n:[0,-1],at:78},marsh:[[56,-42,23]],s:[Ee([[-110,92],[-20,86],[110,96]],38,28,[[8,88,12]],.2),k(-64,44,28,17),k(-74,-20,20,14)],woods:[[30,52,11],[-30,50,11]],look:{dry:.55,rough:.4,far:50}}),"gr-tr":U("Manzikert","26 August 1071","north of Lake Van, Anatolia","tr","Wide steppe with mountains all round. The Seljuk horsemen gave way all day, and when the Byzantine army turned for its camp at dusk they closed the circle.",{gr:"romanos",tr:"alparslan"},{s:[k(-60,-44,30,14),k(60,-52,32,17),k(64,44,26,11),k(-56,52,24,8)],look:{dry:.85,grass:.7,trees:.08,rough:.6,far:84}},{m:["gr","tr"]}),"gr-in":U("The Hydaspes","May 326 BC","on the Jhelum, now in Pakistan","gr","The rains had swollen the river and the ground was mud. Alexander got across in a storm at night, upstream, and fought with the water behind him.",{gr:"alexander",in:"porus"},{river:!0,riverAt:[[-130,78],[-40,70],[40,80],[130,72]],bridge:!1,s:[k(-58,-40,28,7),k(60,-30,24,5),k(-50,40,20,4)],marsh:[[46,30,14],[-22,-6,10]],woods:[[-70,20,15],[72,50,14],[70,-60,15],[-66,-70,14]],look:{gloom:.75,rough:.4,trees:1.2,far:14}},{m:["gr","in"]}),"ir-tr":U("Chaldiran","23 August 1514","in the far north-west of Iran","tr","A plain under bare mountains. The Ottomans chained their wagons together in front of the cannon. The Safavids had almost no guns, and rode straight at them.",{ir:"ismail",tr:"selim"},{s:[k(-64,40,30,16),k(62,46,30,15),k(-60,-52,28,13),k(66,-44,28,14),k(0,-62,34,7,1.6)],look:{dry:.85,grass:.6,trees:.05,rough:.5,far:86}},{works:{b:[["wall",-24,-30,-4,-30],["wall",3,-30,23,-30]]},m:["ir"]}),"ir-eg":U("Pelusium","525 BC","at the eastern mouth of the Nile","ir","Desert on one side, the sea and the marshes of the delta on the other. A late story says the Persians drove cats in front of them, because no Egyptian would hurt one.",{ir:"cambyses",eg:"psamtik"},{sea:{n:[-1,0],at:68},marsh:[[-34,-56,17],[30,-68,15]],s:[k(56,30,28,7),k(60,-40,26,6)],woods:[[6,-76,10]],look:{sand:.9,dune:6,grass:.25,trees:.3,rough:.4,far:10}},{m:["eg"]}),"ir-in":U("Karnal","24 February 1739","north of Delhi, India","ir","A broad plain beside a canal. The Mughals sat in a camp behind a mud wall and trenches. Nader Shah drew them out of it a few at a time.",{ir:"nader",in:"muhshah"},{river:!0,riverAt:[[-130,-80],[0,-82],[130,-80]],bridge:20,s:[k(-62,40,28,5),k(60,52,26,5)],town:[60,-48],woods:[[-60,-10,14],[-72,-56,14],[66,6,12]],look:{dry:.5,rough:.35,far:8}},{works:{b:[["wall",-34,-26,-13,-26],["wall",8,-26,29,-26]]},m:["ir"]}),"ir-mn":U("Parwan","September 1221","north of Kabul, Afghanistan","ir","A narrow rocky valley, bad for horses. Jalal al-Din made his riders get down and shoot on foot. It was one of the few times the Mongols lost.",{ir:"jalal",mn:"qutuqu"},{s:[Ee([[58,-110],[46,-30],[54,30],[60,110]],28,30,[[50,2,10]]),Ee([[-60,-110],[-50,-24],[-46,34],[-62,110]],28,32,[[-48,6,10]]),ye(8,8,10,7,.6),ye(-16,-24,8,6,2)],look:{dry:.8,grass:.5,trees:.2,far:96}},{m:["ir"]}),"tr-eg":U("Marj Dabiq","24 August 1516","north of Aleppo, Syria","tr","A flat meadow in the August heat, with a fog of dust between the armies. One wing of the Mamluks left in the middle of it, and people called it treason.",{tr:"selim",eg:"ghuri"},{s:[k(-60,-46,28,7),k(62,44,28,7),k(60,-52,24,5)],woods:[[-70,30,11]],look:{dry:1,sand:.25,grass:.6,trees:.2,rough:.4,far:18}},{m:["eg"]}),"tr-de":U("Saint Gotthard","1 August 1664","on the Raab, Hungary","de","The Ottomans crossed the Raab at a bend, and part of the army was still on the other bank when the Emperor\u2019s men pushed the rest back into the water.",{tr:"fazil",de:"montecuccoli"},{river:!0,riverAt:[[-130,30],[-60,22],[-10,-4],[40,18],[130,28]],bridge:-6,s:[k(-44,-54,30,8),k(50,-52,30,9),k(56,62,24,7)],woods:[[-66,-18,16],[66,-14,16],[-30,-72,15],[72,60,14],[-72,62,14]],look:{rough:.5,gloom:.25,far:24}},{m:["tr","de"]}),"tr-ru":U("Molodi","29 July to 2 August 1572","south of Moscow","ru","The Crimean khan, with Janissaries beside him, was a day from Moscow. The Russians put a wall of wagons on a hill behind a little river and would not move.",{tr:"devlet",ru:"vorotynsky"},{river:!0,riverAt:[[-130,-6],[-40,0],[40,-8],[130,0]],bridge:!1,s:[ye(0,-44,25,11,Math.PI,1.7),k(-60,46,26,5)],woods:[[-64,-50,18],[66,-46,18],[-72,14,16],[72,24,16],[-50,74,15],[44,-76,15]],look:{rough:.5,trees:1.4,far:12}},{works:{b:[["wall",-24,-27,-4,-26],["wall",4,-26,24,-27]]}}),"tr-fr":U("Nicopolis","25 September 1396","on the Danube, Bulgaria","tr","A slope with a ravine at the bottom and rows of sharp stakes near the top. The French knights would not wait for the others. They got through the stakes, mostly on foot, and found the Sultan behind the hill.",{tr:"bayezid",fr:"nevers"},{s:[os(0,30,[0,1],32,19),{k:"ravine",p:[[-130,-14],[-40,-6],[40,-14],[130,-6]],w:11,h:7,gaps:[[-16,-8,9],[34,-13,9]]}],sea:{n:[0,-1],at:88},woods:[[-66,50,17],[68,54,17],[-74,14,13]],look:{dry:.3,rough:.5,far:30}},{works:{w:[["stakes",-32,17,-12,15],["stakes",-9,15,11,15],["stakes",14,15,34,17]]},m:["tr","fr"]}),"tr-mn":U("Kose Dag","26 June 1243","in the mountains of eastern Anatolia","mn","The Seljuk sultan had a strong place in the mountains and left it. His vanguard went down through a steep ravine, and the Mongols caught it on the far side.",{tr:"kaykhusraw",mn:"baiju"},{s:[{k:"ravine",p:[[-130,6],[-40,-4],[30,4],[130,-4]],w:14,h:13,gaps:[[0,0,9],[54,2,9]]},k(-54,54,34,26),k(58,56,32,24),k(-62,-50,30,20),k(64,-54,30,22),ye(0,48,18,8,0,1.4)],look:{dry:.5,trees:.4,far:100}},{m:["tr"]}),"eg-mn":U("Ain Jalut","3 September 1260","in the Jezreel Valley, Galilee","eg","A valley under the slopes of Gilboa. Baybars rode out with a few men, ran, and brought the Mongols into the hills where the rest of the Mamluks were waiting.",{eg:"qutuz",mn:"kitbuqa"},{s:[Ee([[-110,60],[-50,62],[-28,92]],34,24),Ee([[110,56],[52,60],[30,92]],34,24),Ee([[84,-100],[78,0]],26,22),k(-60,-50,30,11)],woods:[[-36,40,13],[38,38,13],[-70,0,10]],look:{dry:.8,trees:.4,rough:.5,far:44}}),"eg-fr":U("Mansurah","February 1250","in the Nile delta, Egypt","eg","A canal between the two camps. A local man sold the French the secret of a ford. The king\u2019s brother crossed first, did not wait, and was killed in the streets of the town.",{fr:"louis9"},{river:!0,riverAt:[[-130,-6],[-40,-2],[40,-8],[130,-2]],bridge:!1,town:[44,44],s:[k(-56,-44,24,4)],marsh:[[-58,40,16],[60,-48,15]],woods:[[-36,66,12],[-70,-20,12],[30,-66,12]],look:{dry:.25,sand:.3,rough:.3,far:6}},{m:["fr"]}),"ru-de":U("The Battle on the Ice","5 April 1242","on Lake Peipus","ru","The crusaders charged in a wedge, and Alexander let them through and closed in from the sides. The chronicles put it on the frozen lake. Later writers doubt how much of it was on the ice.",{ru:"nevsky",de:"hermann"},{ice:{z:-8,w:46},s:[k(-56,64,26,7),k(58,68,26,8),k(0,-84,40,5,1.6)],woods:[[-50,76,15],[30,80,15],[70,62,15],[-66,-74,14],[56,-78,14]],look:{snow:1,grass:.35,gloom:.7,rough:.25,trees:.8,far:8}},{m:["ru","de"]}),"ru-mn":U("The Kalka","31 May 1223","on the steppe north of the Sea of Azov","mn","The Mongols had been running for nine days. At this river they turned round. The princes of Rus had chased them in a long line, and crossed without waiting for each other.",{ru:"mstislav"},{river:!0,riverAt:[[-130,12],[-40,4],[40,14],[130,4]],bridge:!1,s:[ye(-40,46,19,13,.4,1.3),k(54,-44,32,8),k(-50,-50,30,7)],look:{dry:.6,trees:.08,rough:.7,far:12}},{m:["ru"]}),"mn-cn":U("Tumu","1 September 1449","north-west of Beijing","mn","The Ming army camped by a post station with no water, and the Mongols held the river. When the thirsty men broke ranks to drink, the riders came in. The Emperor was taken alive.",{mn:"esen",cn:"yingzong"},{s:[k(-58,-40,32,20),k(60,-46,32,22),k(0,-62,30,9,1.5),k(-54,52,28,14),k(60,54,26,12)],town:[34,-46],look:{dry:.9,grass:.7,trees:.25,far:76}},{m:["cn"]}),"mn-jp":U("Hakata Bay","November 1274","on the coast of Kyushu, Japan",null,"Kublai Khan\u2019s fleet landed here. The samurai rode up to fight one at a time and were met with drums, clouds of arrows and bombs that exploded. By morning the ships were gone.",{mn:"hongdagu",jp:"kagesuke"},{sea:{n:[0,1],at:80},s:[ye(-28,-44,21,14,Math.PI,1.4),k(44,-52,30,16),k(-66,-10,22,11),k(66,6,20,10)],woods:[[-20,46,11],[26,44,11],[60,-30,14],[-60,-50,14],[8,-72,13]],look:{gloom:.55,rough:.5,far:44}},{m:["jp","mn"]}),"cn-jp":U("Byeokjegwan","27 January 1593","north of Seoul, Korea","jp","A narrow muddy valley in winter. The Ming horsemen ran ahead of their guns, and the Japanese came down on them from the hills with muskets.",{cn:"lirusong",jp:"takakage"},{s:[Ee([[-58,-110],[-46,-20],[-54,110]],26,18,[[-50,8,10]]),Ee([[58,-110],[48,10],[56,110]],26,19,[[50,-14,10]]),ye(-6,-44,17,11,Math.PI,1.5)],marsh:[[2,12,15],[-16,-12,9]],look:{snow:.55,gloom:.6,grass:.6,trees:.8,far:52}}),"in-mn":U("Kili","late 1299","outside Delhi, India",null,"The Yamuna on one side and thorn bush on the other. One Delhi general chased the Mongols too far and was cut off. Two days later the Mongols left.",{in:"alauddin",mn:"qutlugh"},{sea:{n:[1,0],at:70},s:[k(-40,50,28,6),k(20,-56,30,5)],woods:[[-68,-50,15],[-72,-16,15],[-66,20,15],[-74,54,14]],look:{dry:.85,sand:.15,trees:.9,rough:.4,far:8}},{m:["in"]}),"in-pt":U("The ford of Cochin","March to July 1504","in Kerala, India","pt","A tidal ford with about a hundred and fifty Portuguese and their friends on one bank and an army of tens of thousands on the other. Pacheco filled the water with sharp stakes.",{in:"zamorin",pt:"pacheco"},{river:!0,riverAt:[[-130,4],[-40,-3],[40,5],[130,-3]],bridge:!1,s:[k(-50,-50,26,4)],marsh:[[-46,30,14],[52,-30,14]],woods:[[-60,54,17],[-24,66,16],[20,62,17],[60,52,17],[-66,-46,15],[30,-70,15],[70,-64,15]],look:{rough:.25,trees:1.5,far:6}},{works:{b:[["stakes",-24,-12,-4,-12],["stakes",4,-12,24,-12]]},m:["in"]}),"fr-de":U("Bouvines","27 July 1214","near Lille, France","fr","A Sunday, on a flat plain. The French had half crossed their bridge when the Emperor attacked, and turned round to fight with the river behind them.",{fr:"philip2",de:"otto4"},{river:!0,riverAt:[[-130,84],[-20,78],[40,86],[130,80]],bridge:4,marsh:[[-54,62,16],[58,60,15]],s:[k(0,20,44,5,1.6),k(50,-52,26,4)],woods:[[-70,-44,14],[72,-20,13],[-74,14,12]],look:{dry:.35,rough:.35,far:8}},{m:["fr","de"]}),"fr-no":U("Chartres","20 July 911","on the Eure, France","fr","Rollo and his Vikings had the town shut in when the Franks came to break the siege. Soon after, the king gave Rollo the land that became Normandy.",{fr:"robert1",no:"rollo"},{river:!0,riverAt:[[-130,-30],[-40,-20],[40,-32],[130,-22]],fort:[-46,46],town:[50,54],s:[ye(-46,46,26,9,0,1.2),k(50,-58,28,8)],woods:[[-70,-50,15],[72,10,13],[-20,-72,13]],look:{rough:.5,far:14}},{m:["fr","no"]})},hs={abd:["Abd al-Malik","Sultan of Morocco","Died 1578. Sultan for two years.","He had fought beside the Ottomans and knew their way of war. He was dying when the battle began, gave his orders from a litter, and did not live to see it won. His brother Ahmad was sultan that evening."],sebastian:["Sebastian","King of Portugal","1554 to 1578. King from the age of three.","He had dreamed of a crusade in Morocco since he was a boy. He disappeared in this battle at twenty-four, and for centuries people in Portugal said he would come back."],judar:["Judar Pasha","Commander of the Moroccan army","Died about 1605. Born in southern Spain.","Taken as a boy and raised in the Sultan\u2019s service. He led a few thousand men across the Sahara, four months on the road, and broke the Songhai empire in a day."],ishaq:["Askia Ishaq II","Ruler of the Songhai","Ruled 1588 to 1591.","He came out of a civil war onto the throne. After Tondibi he offered gold and slaves for peace, and his own army put him aside."],tashfin:["Yusuf ibn Tashfin","Emir of the Almoravids","Died 1106. He built up Marrakesh.","He ruled from the Sahara to Algiers, and was an old man when he crossed to Spain. Within a few years most of Muslim Spain was his as well."],alfonso:["Alfonso VI","King of Leon and Castile","About 1040 to 1109.","He took Toledo in 1085, and that is why the emirs called Yusuf. He was wounded in this battle and got away with a few hundred riders. El Cid had been his man."],ghalib:["Abdallah al-Ghalib","Sultan of Morocco","1517 to 1574. Sultan from 1557.","The Ottomans had had his father killed the year before. He kept Morocco out of their hands, and he rebuilt the Ben Youssef madrasa in Marrakesh."],hasan:["Hasan Pasha","Governor of Algiers","About 1517 to 1572.","Son of Hayreddin Barbarossa. He governed Algiers for the Ottomans three times, and later fought at the siege of Malta and at Lepanto."],muh4:["Muhammad ibn Abd al-Rahman","The Sultan\u2019s son","1803 to 1873. Later Sultan Muhammad IV.","He commanded for his father. After this defeat he set about building a modern army for Morocco."],bugeaud:["Thomas Bugeaud","Marshal of France","1784 to 1849. Governor of Algeria.","A veteran of Napoleon\u2019s war in Spain. His way of war in Algeria, burning crops and villages, was harsh even to people of his own time. The King made him Duke of Isly."],ghailan:["Khadir Ghailan","Lord of the north-west","Died 1673.","He held the country around Tangier, Asilah and Ksar el-Kebir when Morocco had no single ruler, and he pressed the English in Tangier for years."],teviot:["The Earl of Teviot","Governor of Tangier","Andrew Rutherford. Died 1664.","A Scot who had served the King of France for many years. He built a ring of forts round Tangier. He was killed on this hill."],melo:["Francisco de Melo","Governor of the Spanish Netherlands","1597 to 1651. A Portuguese in Spanish service.","He had beaten the French at Honnecourt the year before. At Rocroi he waited for more men to come, and they came too late."],conde:["The Duke of Enghien","Later the Great Conde","1621 to 1686. He was twenty-one.","This was his first great battle. The King of France had died five days before, and Louis XIV was four years old. He fought for another thirty years."],antonio:["Antonio, Prior of Crato","Claimed the crown of Portugal","1531 to 1595.","Grandson of a king, and proclaimed king himself that summer. He had been taken prisoner at Wadi al-Makhazin two years before. He spent the rest of his life asking France and England for help."],cortes:["Hernan Cortes","Captain of the Spaniards","About 1485 to 1547.","A week before he had lost most of his men getting out of Tenochtitlan. He went back the next year with thousands of Tlaxcalan allies and destroyed the city."],mat:["The Cihuacoatl","Commander of the Aztec army","Killed at Otumba, 1520.","The second man of the empire after the ruler. Spanish accounts say the army stopped fighting when he fell and his standard was lost. Later historians doubt it."],henry2:["Henry of Trastamara","King of Castile","1334 to 1379.","He had taken the throne from his half-brother Pedro, who came back with the English. Henry lost here and fled. Two years later he killed Pedro with his own hand."],prince:["The Black Prince","Edward of Woodstock","1330 to 1376. Son of Edward III.","He fought at Crecy at sixteen and took the King of France prisoner at Poitiers. He came back from Spain ill and never got well."],saxony:["John Frederick of Saxony","Elector, leader of the Protestants","1503 to 1554.","A very large man, called the Magnanimous. He was taken on the field with a cut across the face, and lost his title and half his land."],edward3:["Edward III","King of England","1312 to 1377. King for fifty years.","He watched from the windmill. When they asked him to help his son, he is said to have answered: let the boy win his spurs."],philip6:["Philip VI","King of France","1293 to 1350.","First king of the house of Valois. He could not hold his knights back that evening. Two horses were killed under him and an arrow hit him in the jaw."],edward2:["Edward II","King of England","1284 to 1327.","He inherited his father\u2019s war with Scotland. He had to be led off this field by the reins. His wife and her lover took his throne thirteen years later."],bruce:["Robert the Bruce","King of Scots","1274 to 1329.","The day before the battle an English knight charged him alone. He stood in his stirrups and split the man\u2019s head, then complained that he had broken a good axe."],harold:["Harold Godwinson","King of England","About 1022 to 1066.","He marched his men from London to York in four days. Three weeks after this victory he was dead at Hastings, at the other end of the country."],hardrada:["Harald Hardrada","King of Norway","About 1015 to 1066.","As a young man he served in the guard of the emperor in Constantinople and came home rich. An arrow in the throat killed him here. Many call him the last great Viking."],stewart:["Alexander Stewart","High Steward of Scotland","About 1214 to 1283.","Alexander of Dundonald. Later stories put him in command at Largs. The Stewart kings of Scotland came from his family."],haakon:["Haakon IV","King of Norway","1204 to 1263.","He ruled Norway for forty-six years and brought a great fleet to keep the Hebrides. He fell ill on the way home and died in Orkney that winter."],flamininus:["Titus Quinctius Flamininus","Consul of Rome","About 229 to 174 BC.","He was about thirty and spoke fluent Greek. The year after this battle he told the crowd at the Isthmian Games that the Greeks were free."],philip5:["Philip V","King of Macedon","238 to 179 BC.","He had sided with Hannibal against Rome. After this battle he kept his kingdom but lost Greece."],crassus:["Marcus Crassus","The richest man in Rome","About 115 to 53 BC.","He had put down Spartacus, and wanted a victory like those of Caesar and Pompey. His son was killed in this battle, and he was killed soon after while trying to make terms."],surena:["Surena","General of the Parthians","About 84 to 52 BC.","Not yet thirty. He is said to have travelled with a thousand camels for his baggage. His king was so afraid of his fame that he had him put to death."],varus:["Publius Quinctilius Varus","Roman governor of Germany","About 46 BC to AD 9.","He trusted Arminius and would not hear the warnings. When all was lost he fell on his sword. Augustus is said to have cried: Varus, give me back my legions."],arminius:["Arminius","Chief of the Cherusci","About 18 BC to AD 21.","He grew up among Romans, served in their army and was a Roman knight. He was murdered by his own relatives at about thirty-seven."],caesar:["Julius Caesar","General of Rome","100 to 44 BC.","He conquered Gaul in eight years and then the whole Roman world. He wrote his own accounts of his wars, and they are still read in schools."],ptolemy:["Ptolemy XIII","King of Egypt","About 62 to 47 BC.","Brother and rival of Cleopatra, and still in his teens. His boat turned over in the Nile as he fled from this battle."],agricola:["Gnaeus Julius Agricola","Roman governor of Britain","AD 40 to 93.","What we know of him comes from a book by his son-in-law, the historian Tacitus. The Emperor called him home soon after this victory."],calgacus:["Calgacus","Chief of the Caledonians","1st century.","We know him only from Tacitus, who gives him a famous speech before the battle: they make a desert and call it peace."],paulinus:["Gaius Suetonius Paulinus","Roman governor of Britain","1st century.","He had been the first Roman to cross the Atlas mountains in Morocco. He let London burn rather than fight on bad ground."],boudica:["Boudica","Queen of the Iceni","Died AD 60 or 61.","The Romans took her kingdom, flogged her and assaulted her daughters. She burned Colchester, London and St Albans before this battle."],vercingetorix:["Vercingetorix","Chief of the Gauls","About 80 to 46 BC.","He got the tribes of Gaul to fight together for once. When food ran out he rode down and laid his arms in front of Caesar. He was put to death in Rome six years later."],miltiades:["Miltiades","General of Athens","About 550 to 489 BC.","He had once served the Persian king and knew how his army fought. A year after his great day the Athenians put him on trial, and he died in prison of a wound."],datis:["Datis","Commander of the Persians","Late 6th and early 5th century BC.","A Mede, and an admiral of King Darius. He brought the army across the islands by ship, burned Eretria and landed at Marathon."],romanos:["Romanos IV Diogenes","Emperor of Byzantium","Emperor 1068 to 1071.","He was taken prisoner, and the Sultan treated him with honour and let him go. His own people blinded him, and he died of it."],alparslan:["Alp Arslan","Sultan of the Seljuks","1029 to 1072.","His name means heroic lion. He had wanted to fight in Egypt, and turned back when he heard the Emperor was coming. A prisoner stabbed him the next year."],alexander:["Alexander the Great","King of Macedon","356 to 323 BC.","He had beaten Persia and marched to India by the age of thirty. His horse Bucephalus died after this battle. Soon his men would go no further."],porus:["Porus","King in the Punjab","Died about 317 BC.","A very tall man who fought from his elephant to the end. Asked how he wished to be treated, he said: like a king. Alexander gave him back his land."],ismail:["Shah Ismail","First of the Safavids","1487 to 1524.","He became shah at fourteen and made Iran a Shia country. He also wrote poetry. He had never lost a battle before this one, and never led an army again."],selim:["Selim the Grim","Ottoman Sultan","1470 to 1520. Sultan for eight years.","In those eight years he took Syria, Egypt and the holy cities, and made the empire more than half as big again. He was the father of Suleiman."],cambyses:["Cambyses II","King of Persia","King 530 to 522 BC.","Son of Cyrus the Great. He added Egypt to the empire. Herodotus says he went mad there, but the stones of Egypt show him honouring its customs."],psamtik:["Psamtik III","Pharaoh of Egypt","King for six months, 526 to 525 BC.","His father died just before the Persians came. He was the last of his house."],nader:["Nader Shah","Shah of Iran","1688 to 1747.","The son of a poor herdsman, and one of the great generals of his century. He took the Peacock Throne home from Delhi. He grew cruel, and his own officers killed him."],muhshah:["Muhammad Shah","Mughal Emperor","1702 to 1748.","A lover of music and painting. He surrendered after this battle and rode into Delhi beside Nader. The massacre that followed broke the empire."],jalal:["Jalal al-Din","The last Khwarazmshah","Died 1231.","He had lost his father\u2019s empire and fought on. Weeks after Parwan, with Genghis Khan himself behind him, he jumped his horse off a cliff into the Indus and swam across."],qutuqu:["Shigi Qutuqu","General of Genghis Khan","About 1180 to 1260.","A foundling brought up in Genghis Khan\u2019s own household. He was the Mongols\u2019 chief judge. Genghis took him over the ground after this defeat and showed him his mistakes."],ghuri:["Qansuh al-Ghuri","Mamluk Sultan of Egypt","About 1441 to 1516.","He built a great deal in Cairo and was past seventy when he rode out. He died on this field, and his body was never found."],fazil:["Koprulu Fazil Ahmed","Grand Vizier","1635 to 1676.","Son of a grand vizier, and in charge of the empire at twenty-six. He lost this battle and still got good terms. He took Crete five years later."],montecuccoli:["Raimondo Montecuccoli","General of the Emperor","1609 to 1680. Born near Modena.","He wrote books on war that were read for a hundred years. He said war needs three things: money, money and money."],devlet:["Devlet Giray","Khan of Crimea","1512 to 1577.","He had burned Moscow the year before and came back to take it all. He had given out the Russian towns to his nobles in advance."],vorotynsky:["Mikhail Vorotynsky","Russian commander","About 1510 to 1573.","He saved Moscow at Molodi. The next year Ivan the Terrible had him tortured, and he died of it."],bayezid:["Bayezid the Thunderbolt","Ottoman Sultan","About 1360 to 1403.","He got his name from the speed of his marches. Six years after this victory Timur took him prisoner at Ankara."],nevers:["John of Nevers","Later John the Fearless","1371 to 1419.","He was twenty-five and had been given the command because of his father, the Duke of Burgundy. He was taken prisoner and sold back for a fortune."],kaykhusraw:["Kaykhusraw II","Seljuk Sultan of Rum","Sultan 1237 to 1246.","He was young and listened to the young men around him. After this battle the Seljuks paid tribute to the Mongols."],baiju:["Baiju Noyan","Mongol commander","Died about 1258.","He commanded for the Great Khan in Iran and the Caucasus. He later took part in the capture of Baghdad."],qutuz:["Qutuz","Mamluk Sultan of Egypt","Sultan 1259 to 1260.","He killed the envoys who told him to surrender. In the worst moment of the battle he threw his helmet off so his men could see him. He was murdered on the way home, and Baybars took the throne."],kitbuqa:["Kitbuqa","Mongol commander in Syria","Died 1260.","A Christian of the Naiman people. Hulagu had gone home with most of the army and left him with what remained. He was captured and killed after the battle."],louis9:["Louis IX","King of France","1214 to 1270. Saint Louis.","He was taken prisoner two months after this battle and paid a king\u2019s ransom. He died on another crusade, in Tunis."],nevsky:["Alexander Nevsky","Prince of Novgorod","1221 to 1263.","He was twenty when he fought here. He had beaten the Swedes on the Neva two years before, which gave him his name."],hermann:["Hermann of Dorpat","Prince-bishop of Dorpat","1163 to 1248.","A bishop who ruled the land west of the lake and brought the knights of the Livonian Order with him."],mstislav:["Mstislav the Bold","Prince of Halych","Died 1228.","The best soldier among the princes of Rus. He crossed the river without telling the others. He got back over the Dnieper and cut the boats loose behind him."],esen:["Esen Taishi","Leader of the Oirats","Died 1455.","He brought the Mongols together again for a few years. He offered the Emperor for ransom, but Beijing had already chosen a new one."],yingzong:["The Zhengtong Emperor","Emperor of China","1427 to 1464.","He was twenty-one and listened to the eunuch Wang Zhen, who led the army into this. The Mongols let him go after a year, and he later won back his throne."],hongdagu:["Hong Dagu","A commander of the fleet","1244 to 1291.","A Korean in Mongol service. He had built the great ships that carried the army, and he was one of three who led it."],kagesuke:["Shoni Kagesuke","Commander of the defence","1246 to 1285.","He was twenty-eight. Japanese accounts say he shot one of the enemy commanders off his horse. He fought the Mongols again in 1281."],lirusong:["Li Rusong","General of the Ming","1549 to 1598.","He had just taken Pyongyang back. He rode into the valley with his horse guards and nearly lost his life there."],takakage:["Kobayakawa Takakage","Daimyo from western Japan","1533 to 1597.","The third son of the great Mori Motonari, and one of the wisest heads in Hideyoshi\u2019s army. He was nearly sixty."],alauddin:["Alauddin Khalji","Sultan of Delhi","About 1266 to 1316.","He had killed his uncle to take the throne. He stopped the Mongols again and again, and conquered most of southern India."],qutlugh:["Qutlugh Khwaja","Mongol prince","Died soon after 1299.","A son of Duwa, the khan of Central Asia. He marched straight for Delhi and did not stop to plunder. He died on the way home."],zamorin:["The Zamorin","Ruler of Calicut","Ruled around 1500.","The title of the kings of Calicut, the richest port on the coast. His name is not certain. He wanted to punish Cochin for taking in the Portuguese."],pacheco:["Duarte Pacheco Pereira","Captain at Cochin","About 1460 to 1533.","A sailor, soldier and mapmaker. The poet Camoes called him the Portuguese Achilles. He came home a hero and died poor."],philip2:["Philip Augustus","King of France","1165 to 1223.","He made France a great kingdom. In this battle he was pulled off his horse, and his armour saved him."],otto4:["Otto IV","Holy Roman Emperor","1175 to 1218.","Nephew of Richard the Lionheart. He fled from this field and lost his crown."],robert1:["Robert, Marquis of Neustria","Later King of France","About 866 to 923.","The grandfather of Hugh Capet, whose family ruled France for eight hundred years."],rollo:["Rollo","Leader of the Vikings","Died about 930.","The sagas say he was so big that no horse could carry him. William the Conqueror was his descendant."]},ou={"ma-pt":"ma","ma-ml":"ml","ma-es":"es","ma-tr":"ma","ma-fr":"ma","ma-en":"ma","es-fr":"fr","es-pt":"pt","es-mx":"mx","es-en":"es","es-de":"de","en-fr":"fr","en-sc":"sc","en-no":"en","sc-no":"sc","it-gr":"gr","it-ir":"ir","it-de":"de","it-eg":"eg","it-sc":"sc","it-en":"en","it-fr":"fr","gr-ir":"gr","gr-tr":"tr","gr-in":"in","ir-tr":"ir","ir-eg":"eg","ir-in":"in","ir-mn":"ir","tr-eg":"tr","tr-de":"de","tr-ru":"ru","tr-fr":"fr","tr-mn":"tr","eg-mn":"eg","eg-fr":"eg","ru-de":"ru","ru-mn":"ru","mn-cn":"cn","mn-jp":"jp","cn-jp":"jp","in-mn":"in","in-pt":"in","fr-de":"fr","fr-no":"fr"},rs=(t,e)=>Math.abs(t)>30?Math.sign(t)*(30+(Math.abs(t)-30)*e):t;for(let t in cr){let e=cr[t],n=e.land;e.who=ou[t];for(let i of["woods","marsh"])n[i]&&(n[i]=n[i].map(([a,s,o])=>[rs(a,i==="marsh"?.4:.72),s,o]));for(let i of n.s)i.x!==void 0&&(i.x=rs(i.x,.74));n.sea&&n.sea.n[0]&&(n.sea={...n.sea,at:50}),n.town&&(n.town=[rs(n.town[0],.8),n.town[1]])}var ji={sebastian:"Picture: Crist\xF3v\xE3o de Morais, Public domain, Wikimedia Commons.",tashfin:"Picture: Numism\xE1tica Pliego, CC BY-SA 3.0, Wikimedia Commons.",alfonso:"Picture: Public domain, Wikimedia Commons.",muh4:"Picture: Public domain, Wikimedia Commons.",bugeaud:"Picture: Charles-Philippe Larivi\xE8re, Public domain, Wikimedia Commons.",melo:"Picture: Rijksmuseum, CC0, Wikimedia Commons.",conde:"Picture: Justus van Egmont, Public domain, Wikimedia Commons.",antonio:"Picture: Christiaan Hagen, Public domain, Wikimedia Commons.",cortes:"Picture: Public domain, Wikimedia Commons.",henry2:"Picture: Jaume Serra, Public domain, Wikimedia Commons.",prince:"Picture: Josep Renalias, CC BY-SA 2.5, Wikimedia Commons.",saxony:"Picture: Lucas Cranach the Elder, Public domain, Wikimedia Commons.",edward3:"Picture: William Bruges, Public domain, Wikimedia Commons.",philip6:"Picture: Public domain, Wikimedia Commons.",edward2:"Picture: Tilman2007, CC BY-SA 4.0, Wikimedia Commons.",bruce:"Picture: National Museums Liverpool Heather Beeton, 2020-03-24 09:1, CC BY-SA 4.0, Wikimedia Commons.",harold:"Picture: Public domain, Wikimedia Commons.",hardrada:"Picture: Zeichner: C. I. Schive, Lithograf Bucher in Bergen, Public domain, Wikimedia Commons.",stewart:"Picture: Celtus, CC BY-SA 3.0, Wikimedia Commons.",haakon:"Picture: Drawing by Hakon Thorsen (d. before 1924), Public domain, Wikimedia Commons.",flamininus:"Picture: Michael J. taylor, CC BY-SA 3.0, Wikimedia Commons.",philip5:"Picture: Livioandronico2013, CC BY-SA 4.0, Wikimedia Commons.",crassus:"Picture: Sergey Sosnovskiy, CC BY-SA 4.0, Wikimedia Commons.",varus:"Picture: Public domain, Wikimedia Commons.",arminius:"Picture: Daniel Schwen, Public domain, Wikimedia Commons.",caesar:"Picture: \xC1ngel M. Felic\xEDsimo from M\xE9rida, Espa\xF1a, Public domain, Wikimedia Commons.",ptolemy:"Picture: Tangopaso, Public domain, Wikimedia Commons.",agricola:"Picture: Ad Meskens, CC BY-SA 3.0, Wikimedia Commons.",calgacus:"Picture: Public domain, Wikimedia Commons.",paulinus:"Picture: Ad Meskens, CC BY-SA 3.0, Wikimedia Commons.",boudica:"Picture: John Opie, Public domain, Wikimedia Commons.",vercingetorix:"Picture: Public domain, Wikimedia Commons.",miltiades:"Picture: Petar Milo\u0161evi\u0107, CC BY-SA 4.0, Wikimedia Commons.",romanos:"Picture: CNG coins, CC BY-SA 3.0, Wikimedia Commons.",alparslan:"Picture: Hafiz-i Abru, Public domain, Wikimedia Commons.",alexander:"Picture: Public domain, Wikimedia Commons.",porus:"Picture: User PHGCOM, CC0, Wikimedia Commons.",ismail:"Picture: Kam\u0101l ud-D\u012Bn Behz\u0101d, Public domain, Wikimedia Commons.",selim:"Picture: Na\u1E33\u1E33\u0101\u015F \u02BFOs\u0320m\u0101n, Public domain, Wikimedia Commons.",cambyses:"Picture: Jona Lendering, Public domain, Wikimedia Commons.",nader:"Picture: Public domain, Wikimedia Commons.",muhshah:"Picture: Nidha Mal, Public domain, Wikimedia Commons.",ghuri:"Picture: Florentine painter Cristofano dell'Altissimo, 16th century, Public domain, Wikimedia Commons.",montecuccoli:"Picture: Elias Grie\xDFler (1622-1682), Public domain, Wikimedia Commons.",devlet:"Picture: Matrak\xE7\u0131 Nasuh, Public domain, Wikimedia Commons.",bayezid:"Picture: Public domain, Wikimedia Commons.",nevers:"Picture: Public domain, Wikimedia Commons.",louis9:"Picture: Public domain, Wikimedia Commons.",nevsky:"Picture: Collective of Kremlin Armory artists, Public domain, Wikimedia Commons.",mstislav:"Picture: Public domain, Wikimedia Commons.",yingzong:"Picture: Public domain, Wikimedia Commons.",lirusong:"Picture: Public domain, Wikimedia Commons.",alauddin:"Picture: Public domain, Wikimedia Commons.",pacheco:"Picture: Public domain, Wikimedia Commons.",philip2:"Picture: Public domain, Wikimedia Commons.",otto4:"Picture: Otto Posse (1847-1921), Public domain, Wikimedia Commons.",rollo:"Picture: Public domain, Wikimedia Commons.",robert1:"Picture: Public domain, Wikimedia Commons."};var dr={abdelkrim:["In July 1921 General Silvestre had pushed some 25,000 men along one road to Annual, in a string of hilltop posts that depended on mule trains for water. Abd el-Krim attacked the water, not the army. Igueriben fell first, the retreat from Annual became a rout, and between 8,000 and 13,000 of the Spanish side died within three weeks. He then did what guerrilla leaders rarely manage: he turned tribal levies into paid regulars, dug in captured artillery and ran a telephone net across the mountains.","He was a qadi, schooled partly in Fez, and had worked for the Spanish administration in Melilla until it jailed him in 1915. Pennell stresses that the Rifian state rested on Islamic reform and the ending of blood feud, not on a borrowed European republic; nationalist writers later claimed him for the nation. His drive on the French in 1925 is still debated: overreach, or the only way to feed an army once France had cut off the Ouergha valley. It took two European armies, and mustard gas dropped by Spain, to defeat him.","C. R. Pennell, A Country with a Government and a Flag (1986); David Woolman, Rebels in the Rif (1968); Sebastian Balfour, Deadly Embrace (2002)"],abd:["He had watched Ottoman armies from the inside, at Lepanto and at Tunis, and rebuilt the Moroccan one on that pattern, with paid arquebusiers on foot and on horseback, and field guns. In 1578 he let Sebastian march inland through the August heat, away from his fleet, and wrote offering terms while the Portuguese used up their food. At Wadi al-Makhazin he placed Andalusi and renegade gunmen in front and cavalry in a wide crescent, then closed it with a river and a rising tide behind the enemy.","He was dying as he did it, whether of plague, illness or poison the sources do not agree, and his officers hid his death until the field was won. Older European accounts explain the day by Sebastian\u2019s folly. Cook reverses this: the victory was the result of forty years of Moroccan investment in firearms. He had taken the throne with Ottoman troops, then paid them to go home. How far he meant to remain Istanbul\u2019s vassal is an open question.","Weston F. Cook, The Hundred Years War for Morocco (1994); Mercedes Garc\xEDa-Arenal, Ahmad al-Mansur (2009)"],tashfin:["Yusuf ibn Tashfin commanded something new in the western Mediterranean: infantry that held its ground. The Almoravid foot stood in ranks, the first with long spears and the rest with javelins, and moved to drums. At Zallaqa in 1086 he let the Andalusi emirs take the Castilian charge. While Alfonso\u2019s knights were spent in pursuit, he sent one force to shore up the line and led another round to burn the enemy camp, which trapped them between two fights.","He did not follow up the victory, and Toledo stayed Castilian. Some historians put this down to the death of his son at that moment, others to the limits of an army far from its base. He returned to depose the very emirs who had called him, with legal opinions from the jurists to cover it. The Andalusi writers who mocked him as an unlettered man of the desert were the ones who had lost by it. Bennison reads the Almoravids as builders of a state, with Marrakesh as proof.","Amira Bennison, The Almoravid and Almohad Empires (2016); Ronald Messier, The Almoravids and the Meanings of Jihad (2010)"],ma:["Ahmad al-Mansur inherited the army that had won at Wadi al-Makhazin and made it a court institution: Andalusis, European renegades, Ottoman-trained officers, and a uniform system of pay. His great gamble was Songhai. Against the advice of his council he sent about 4,000 picked men with muskets, cannon and eight thousand camels across the Sahara in 1590, arguing that firearms had changed what distance meant.","The ransom of the Portuguese nobility paid for the Badi palace, and the gold of the Sudan for his title, al-Dhahabi. Whether the conquest paid is disputed. Gold came for a decade or so, but the trade routes shifted and the army at Timbuktu slipped out of control. Garc\xEDa-Arenal places him among the universal monarchs of his day: he claimed the caliphate by descent, bargained with Elizabeth I over a joint attack on Spain, and kept both Madrid and Istanbul guessing. Plague killed him in 1603, and his sons tore the state apart.","Mercedes Garc\xEDa-Arenal, Ahmad al-Mansur (2009); Nabil Matar, Europe Through Arab Eyes (2009); Stephen Cory, Reviving the Islamic Caliphate in Early Modern Morocco (2013)"],judar:["Judar crossed the desert from the Draa to the Niger in about four months, with cannon and mortars carried in pieces, and lost perhaps half his men to thirst and desertion. In March 1591 at Tondibi he faced a Songhai army of tens of thousands. The cattle that the Songhai drove at his line turned back at the sound of the guns. The musketeers did the rest, except that the Songhai rearguard tied their legs together and died where they knelt.","He was born in Las Cuevas, in the kingdom of Granada, captured as a boy and raised at the Moroccan court. The decisive factor is contested. Kaba argues that the bow was no worse than the musket in range or rate of fire, and looks instead to shock, discipline and a Songhai state already split by civil war. Judar judged Gao poor and advised making peace for gold and slaves. The Sultan replaced him for it. In the wars after al-Mansur\u2019s death he was beheaded.","Lansin\xE9 Kaba, Archers, Musketeers and Mosquitoes, Journal of African History (1981); John Hunwick, Timbuktu and the Songhay Empire (1999)"],mumin:["The Almoravids owned the plains because of their cavalry, so for years Abd al-Mumin refused to come down to them. From 1139 he marched along the Atlas and the Rif instead, taking the mountain peoples, the iron and the roads, until the cities were cut off. When he had to fight in the open near Tlemcen he used a hollow square: long spears outside, then shields, then javelins and bows, with his horse in the centre, sallying out through lanes that opened for them.","He was a potter\u2019s son of the Kumya, an outsider among the Masmuda who made up the movement, and the sources suggest that Ibn Tumart\u2019s death was concealed while the succession was arranged. Fromherz treats the Almohad order, with its councils and its roll call of tribes, as an instrument of war in itself. The price was the tamyiz, the purges of those judged insincere. By 1160 he held everything from the Atlantic to Tripolitania, the only time the whole Maghreb has been ruled from within it.","Allen Fromherz, The Almohads (2010); Amira Bennison, The Almoravid and Almohad Empires (2016)"],yaqub:["At Alarcos in July 1195 Yaqub gave his own banner to his vizier Abu Yahya and placed him in the centre, and stood back out of sight with the reserve. The Castilian knights charged three times and broke the centre; Abu Yahya was killed. By then light horsemen and archers had closed on both sides, the heat was telling, and the caliph came in with fresh troops on a force that had nothing left to commit.","The decoy, the reserve and the timing have made Alarcos a model of the use of an operational reserve. He did not exploit it with the capture of Toledo, and seventeen years later Las Navas undid the result. His reign was also the high point of Almohad intellectual life, and its contradiction: Averroes was his physician, and was exiled, probably to please the Maliki jurists whose support the war needed. He banned the works of those same jurists elsewhere. The mosque of Hassan at Rabat was left unfinished when he died.","Ambrosio Huici Miranda, Las grandes batallas de la reconquista (1956); Maribel Fierro, The Almohad Revolution (2012)"],tariq:["He crossed the strait in 711, when Roderic was campaigning against the Basques in the far north, with perhaps 7,000 men, most of them Berbers and many only recently Muslim. He had weeks to choose his ground and to be reinforced. When Roderic came south the Visigothic army broke, apparently because part of the nobility had no wish to save him. Tariq then ignored his orders to wait and drove straight for Toledo, before anyone could choose another king.","The tale that he burned his boats, and the speech that goes with it, appear only centuries later. The sources nearest in time, above all the Latin Chronicle of 754, hardly mention him. Collins uses this to argue that the conquest was less a single epic than the collapse of a kingdom already at war with itself. Scholars agree he was a Berber, though not of which people. He was governor of Tangier, and was recalled to Damascus by 714, where he vanishes from the record.","Roger Collins, The Arab Conquest of Spain (1989); Eduardo Manzano Moreno, Conquistadores, emires y califas (2006)"],ismail2:["Moulay Ismail fought by siege and by patience. He took Mahdiyya in 1681, Larache in 1689 and Asilah in 1691 from the Spanish, and pressed the English garrison of Tangier so hard with trenches and mines that London blew up its own mole and left in 1684. Behind this stood a chain of some seventy kasbahs across the country, each with a garrison, granary and mosque, which let him move an army without living off the peasants.","The instrument was the Abid al-Bukhari, a standing army of Black Moroccans. El Hamel has shown how far it rested on the forced enslavement of people who were free Muslims, over the written objection of scholars in Fez, one of whom was put to death. European captives\u2019 narratives made him a monster, and have to be read as the propaganda they were. Ceuta and Melilla held out. After his death in 1727 the army he had made deposed and enthroned sultans for thirty years.","Chouki El Hamel, Black Morocco (2013); Wilfrid Blunt, Black Sunrise (1951)"],ghalib:["In 1558, a year after Ottoman agents had murdered his father, Hasan Pasha marched on Fez. Abdallah al-Ghalib met him on the Wadi al-Laban and the Ottomans drew back to their ships on news that the Spanish were moving at Oran. It was the furthest west an Ottoman field army ever came. From then on he kept his independence by making himself useful to both empires and bound to neither.","Moroccan chroniclers are divided about him. Some give him a saint\u2019s reputation, others hold against him the loss of the Pe\xF1\xF3n de V\xE9lez to Spain in 1564, which they say he had agreed to, and his empty promises to the Morisco rising of 1568. Recent work sees a consistent policy of buffer diplomacy. He spent the peace on Marrakesh, where the Ben Youssef madrasa and the Muwassin mosque are his.","Weston F. Cook, The Hundred Years War for Morocco (1994); Andrew Hess, The Forgotten Frontier (1978)"],ghailan:["Ghailan had no artillery that could breach Tangier, so he made the ground outside it unusable. His horsemen lay hidden in the brush and the ravines and struck at foraging parties. On 4 May 1664 Lord Teviot took about 500 men out to cut the scrub at Jews\u2019 River that gave such cover. They were let into the trees and surrounded. Barely thirty came back.","English writers called him a usurper. He was a local strongman, heir to the holy warriors of al-Ayyashi, in a Morocco that had no sultan whom everyone obeyed, and he signed truces with the English when the Alawis pressed him from the south. Moulay al-Rashid drove him out in 1668. He came back with Algerian help and was killed near Ksar el-Kebir in 1673.","E. M. G. Routh, Tangier: England\u2019s Lost Atlantic Outpost (1912); Linda Colley, Captives (2002)"],cordoba:["At Cerignola in April 1503 Gonzalo had a ditch dug before a vineyard and put his arquebusiers behind it. The French commander Nemours was shot dead in front of the ditch, and the fight was over in about an hour. Eight months later, on the Garigliano, he crossed a flooded river in winter by a prefabricated bridge, at a point the French thought safe. Between the two he had worked pike, shot and sword into companies that could support one another.","Cerignola is usually named as the first battle decided by hand-held firearms, though the ditch mattered as much as the guns. He had learned the value of fieldworks and light infantry in the ten-year war for Granada. Whether he created the tercio is a question of definition: the word comes in the 1530s, the practice from him. Ferdinand feared his popularity in Naples, recalled him and gave him nothing more to do.","J. F. C. Hale, War and Society in Renaissance Europe (1985); Michael Mallett and Christine Shaw, The Italian Wars 1494\u20131559 (2012)"],es:["Alba thought battle was a sign of bad planning. In 1567 he brought about ten thousand men from Milan to Brussels over the Mont Cenis, in stages fixed in advance with food bought ahead, and so opened the Spanish Road that fed the war for two generations. Against William of Orange in 1568 he simply followed, refused to fight, and let an unpaid army dissolve. In 1580 he took Portugal in a campaign of weeks, in step with a fleet.","In the Netherlands his method failed for reasons that were political. The Council of Troubles condemned over a thousand people to death, the new sales tax united merchants against him, and the massacres at Zutphen, Naarden and Haarlem taught towns to hold out. Maltby rejects the monster of Dutch memory and the faultless soldier of Spanish memory alike. Parker calculates that the crown could not pay for the army it was using.","William Maltby, Alba (1983); Geoffrey Parker, The Army of Flanders and the Spanish Road (1972)"],cid:["Rodrigo D\xEDaz made war as an entrepreneur. Exiled by Alfonso VI, he served the Muslim kings of Zaragoza for five years, then lived from tribute, and his men stayed because he paid. At Cuarte outside Valencia in October 1094 he spread word that a relieving army was near, slipped a force out at night and attacked the Almoravid camp from two sides at dawn. It was their first serious defeat in Spain.","The hero of the poem is a pious crusader and loyal vassal. The Historia Roderici, written soon after his death, shows a professional for whom religion drew few lines, and Ibn Alqama describes the burning of Valencia\u2019s qadi from inside the city. Men\xE9ndez Pidal made him a national symbol, which suited Franco. Fletcher took that apart. His widow Jimena held Valencia for three years after he died, then burned it and left.","Richard Fletcher, The Quest for El Cid (1989); Simon Barton and Richard Fletcher, The World of El Cid (2000)"],parma:["Antwerp could be fed by the Scheldt, so in 1584 Farnese set out to close the Scheldt. He sank piles from both banks and joined them with a bridge of ships about 730 metres long, set with guns. The defenders sent fireships packed with powder that killed some 800 of his men in one blast. He repaired the gap overnight and bluffed until it was done. The city gave in after thirteen months.","He won the southern Netherlands back as much by contract as by siege: generous terms, time for Protestants to leave, garrisons paid off. Modern Belgium follows roughly the line he had reached. Philip II then sent him to wait for the Armada and after it into France, each time as the north was within his grasp. He died of a wound in 1592 with his dismissal already on its way.","Geoffrey Parker, The Dutch Revolt (1977); L\xE9on van der Essen, Alexandre Farn\xE8se (1933\u201337)"],cortes:["With about 500 Europeans Cort\xE9s could not have conquered anything alone. His skill lay in reading the politics of central Mexico: Totonacs, then Tlaxcalans, then Texcocans became the bulk of his army. After the disaster of June 1520 he had thirteen brigantines built in Tlaxcala, carried over the mountains and launched on the lake, which cut Tenochtitlan off from food and water. The siege of 1521 was fought by perhaps 200,000 native allies and 900 Spaniards.","Nearly everything we are told of his genius comes from his own letters, written to justify mutiny against the governor of Cuba. Restall and Hassig both argue that it was a Mesoamerican civil war in which the Spaniards were the smaller partner. Smallpox killed the ruler Cuitlahuac and a large part of the defenders. The story that the Mexica took him for a returning god is not found before the 1540s. He beached his ships; he did not burn them.","Matthew Restall, When Montezuma Met Cort\xE9s (2018); Ross Hassig, Mexico and the Spanish Conquest (2006)"],viriato:["Viriathus beat a string of Roman commanders between 147 and 139 BC by making them chase. In his first fight he scattered his foot to agreed meeting points and held the legions in place for two days with a thousand horsemen. He then drew the praetor Vetilius into a wooded defile and killed him. In 140 he trapped the consul Servilianus and, instead of slaughter, took a treaty that named him a friend of the Roman people.","Rome broke that treaty within a year, and its general bribed three of his envoys to stab him in his sleep. Appian and Diodorus made him a noble shepherd as a reproach to their own society, so the humble origins may be a literary device. Portuguese and Spanish nationalism have each claimed him since the sixteenth century. Lusitania in his day matched the borders of neither.","Luis Silva, Viriathus and the Lusitanian Resistance to Rome (2013); Appian, Iberica 60\u201375"],nuno:["At Aljubarrota on 14 August 1385 he picked a narrow spur between two streams, with about 6,500 men against perhaps 30,000. When the Castilians went round to the gentler side he turned the whole position about and dug again. Ditches, and hundreds of small pits dug in a pattern, squeezed the French and Castilian knights into a front where English and Portuguese archers could reach them from both sides. It was over in an hour.","The pits were excavated by Afonso do Pa\xE7o from 1958 and by later teams, so this is one of the few medieval battles that can be read in the soil. How much was borrowed from English practice at Cr\xE9cy and Poitiers is argued; there were English archers and advisers on the field. He had won the year before at Atoleiros with dismounted men in much the same way. He ended his life as a Carmelite brother in Lisbon and was canonised in 2009.","Jo\xE3o Gouveia Monteiro, Aljubarrota, 1385 (2003); Peter Russell, The English Intervention in Spain and Portugal (1955)"],pt:["Albuquerque saw that a small country could not hold an ocean, only its doors. He took Goa in 1510, Malacca in 1511 and Hormuz in 1515, each by landing under the guns of the fleet, and built a fortress at once in each. At Malacca he used a tall junk as a siege tower against the bridge that joined the two halves of the town. He failed once, at Aden in 1513, when the scaling ladders broke.","He justified it in letters to King Manuel that are still the best source on Portuguese strategy. Boxer and Subrahmanyam stress the limits: the Asian trade bent round the Portuguese more than it was ruled by them, and Muslim pepper was reaching Cairo again within decades. He killed the Muslims of Goa without regard to age, and encouraged his men to marry there. He learned that he had been replaced as he lay dying in sight of the city.","Sanjay Subrahmanyam, The Portuguese Empire in Asia (1993); C. R. Boxer, The Portuguese Seaborne Empire (1969)"],pacheco:["In 1504 Pacheco had about 150 Europeans, a few ships and the wavering troops of Cochin to hold off the Zamorin of Calicut, who had tens of thousands. He worked out from the tides that there were only two fords, and that each could be crossed only at certain hours, never both at once. He moved between them by boat, sank stakes in the shallows and fired grapeshot into the crossing. The attacks went on for about four months and then stopped.","The numbers come from Portuguese writers and should be halved at least. Disease in the Zamorin\u2019s camp also counted. He was one of the best navigators of his time: his Esmeraldo de Situ Orbis gives a value for the length of a degree with an error of around four per cent, and one passage has been read as a voyage to Brazil in 1498. Cam\xF5es calls him the Portuguese Achilles. He spent part of his old age in prison on a charge of theft.","K. S. Mathew, Portuguese Trade with India in the Sixteenth Century (1983); Roger Crowley, Conquerors (2015)"],afonso1:["Santar\xE9m had walls that no siege train of his could break. In March 1147 Afonso gave the town three days\u2019 notice that the truce was over, as custom asked, then marched by night with perhaps 250 men and put ladders to a weak stretch before dawn. That autumn he persuaded a crusader fleet on its way to Syria to stop and take Lisbon with him. A priest with the English contingent left an eyewitness account of the siege.","He had won his county from his own mother at S\xE3o Mamede in 1128 and used the title of king from about 1139, after Ourique, a battle whose place and size nobody can establish. The vision of Christ before it was written up in the fifteenth century. Rome recognised the title only in 1179. His frontier war relied on Geraldo Sem Pavor, a freelance who took towns by escalade on stormy nights. Afonso broke his leg at Badajoz in 1169 and never rode to war again.","The Conquest of Lisbon, trans. C. W. David (1936); Stephen Lay, The Reconquest Kings of Portugal (2009)"],guesclin:["Cr\xE9cy and Poitiers had shown what happened when France sought battle with English archers. Du Guesclin and Charles V therefore stopped seeking it. From 1370 he shadowed Knolles\u2019s raiding army until it broke up, rode through the night to destroy one piece of it at Pontvallain, and took castles by assault, bribery or short siege. Within ten years England kept little beyond Calais, Bordeaux and Bayonne.","He lost the set battles that he did fight, Auray in 1364 and N\xE1jera in 1367, and was captured at both. The long poem by Cuvelier, finished soon after his death, made a folk hero of him; Breton nationalists later called him a traitor for serving Paris, and statues of him have been attacked. The strategy itself was the king\u2019s. Du Guesclin\u2019s gift was to make professional companies, men who were otherwise a plague on France, carry it out.","Richard Vernier, The Flower of Chivalry (2003); Jonathan Sumption, Divided Houses (2009)"],conde:["At Rocroi on 19 May 1643 the young Enghien broke the cavalry on his own right, then faced a choice, since his left and centre were collapsing. He rode behind the whole Spanish second line and struck the cavalry that was beating his left from the rear. That left the Spanish infantry alone in the plain. The tercios drove off three assaults before the guns were brought up close.","French tradition has him sleep soundly the night before and win by inspiration. St\xE9phane Thion and other recent work give more credit to the officers Gassion and Sirot, and put Spanish losses well below the legend. Rocroi did not end Spanish power, which fought on for sixteen years. Cond\xE9 himself spent seven of those leading Spanish armies, after the Fronde made him a rebel, and Turenne beat him at the Dunes. Louis XIV forgave him and used him again.","St\xE9phane Thion, Rocroi 1643 (2013); David Parrott, Richelieu\u2019s Army (2001)"],joan:["She arrived at Orl\xE9ans on 29 April 1429, and the siege was lifted on 8 May. The English ring was thin and had gaps, and the captains around Dunois were inclined to wait. She was not. The bastions were stormed one after another, and the attack on the Tourelles went on after she had been hit by an arrow above the breast. She pressed next for Reims, through hostile country, because an anointed king would be worth more than another victory.","What she actually commanded is the chief question. She was never in formal charge, yet fellow captains, among them Alen\xE7on, later testified to her judgement in placing artillery. DeVries takes that seriously; others read the testimony of 1456 as rehabilitation. The trial record of 1431 is the best documentation we have of any medieval peasant\u2019s mind, and it was made by those who wished to burn her. The crown did little to save her.","Kelly DeVries, Joan of Arc: A Military Leader (1999); Helen Castor, Joan of Arc (2014)"],vauban:["Vauban made the siege into a procedure. At Maastricht in 1673 he dug three trenches parallel to the walls and joined them by zigzags, so that the attackers could mass under cover at each step. At Ath in 1697 he used ricochet fire, guns loaded light so that the shot bounced along a rampart and dismounted everything on it. The town fell in two weeks with about fifty of the besiegers killed.","He is remembered for walls, though he conducted far more attacks than defences, and warned Louis XIV that France had too many fortresses to man. His double line of them in the north, the pr\xE9 carr\xE9, did hold in the crisis of 1708 to 1712. He counted things: population, pigs, shovels of earth per man per day. In 1707 he published a plan for one tax on everyone, nobles too. It was banned, and he died a few weeks later.","Jamel Ostwald, Vauban under Siege (2007); Christopher Duffy, The Fortress in the Age of Vauban (1985)"],turenne:["In December 1674 a larger imperial army had gone into winter quarters in Alsace. Turenne marched south behind the Vosges in the snow with his force split into small columns that the enemy took for garrisons, reunited them near Belfort and came up the valley into the scattered quarters. At Turckheim on 5 January he used one wing to hold their attention and led the other over a hillside thought impassable. The Empire recrossed the Rhine.","Napoleon set this campaign before his officers as a model and remarked that Turenne alone had grown bolder with age. The same man burned the Palatinate in 1674 to deny it to the enemy, and villages took their revenge on his stragglers. He was a Protestant until 1668 and had been, for a short time in the Fronde, a rebel. A cannon shot killed him at Salzbach in 1675. Montecuccoli, who faced him, is said to have remarked that a man had died who did honour to mankind.","Jean B\xE9renger, Turenne (1987); John A. Lynn, The Wars of Louis XIV (1999)"],napoleon:["His habit of mind was the gunner\u2019s: find the point where weight of fire will break the whole and bring everything to it. At Friedland in 1807 S\xE9narmont ran his guns forward to within 120 metres of the Russians. At Wagram a battery of over a hundred covered the gap in the line. Behind this was the corps system, in which each part could fight alone for a day while the others marched to its sound.","The corps, the divisional march and the light guns were largely inherited, from Guibert, du Teil and Gribeauval, and the mass army from the Revolution. What was his own was the speed of decision. Historians divide on whether he had a policy at all. Schroeder calls it a criminal enterprise without limit; Roberts sees a lawgiver forced into wars. He re-established slavery in the colonies in 1802. Military deaths from 1803 to 1815 are put between two and a half and three and a half million.","David Chandler, The Campaigns of Napoleon (1966); Paul Schroeder, The Transformation of European Politics (1994)"],bugeaud:["Bugeaud won at Isly in August 1844 with some 11,000 men against a Moroccan army several times as large. He formed them in a great lozenge of small squares, which he called the boar\u2019s head, with cavalry inside. The Moroccan horse charged between the squares and was shot from two sides at once. He had trained his troops to hold fire to close range, and it was over by noon.","In Algeria he had stripped out the heavy guns and baggage and sent light columns to burn crops, cut fruit trees and take herds. He said openly in parliament that this was how to beat a people who had no capital to capture. In 1845 his subordinate P\xE9lissier smoked hundreds of people to death in the caves of Dahra, and Bugeaud defended him. Isly itself showed Morocco how far its army had fallen behind, and the reforms of the century start from there.","Anthony Thrall Sullivan, Thomas-Robert Bugeaud (1983); Bahija Simou, Les r\xE9formes militaires au Maroc (1995)"],henry5:["The army that turned to face the French on 25 October 1415 had marched some 400 kilometres in seventeen days, hungry and sick with dysentery. Henry placed it where two woods narrowed the field, waited, then moved it forward to within bowshot and had the stakes planted again, which made the French come to him over wet plough. Men in armour arrived exhausted and so crowded that many could not lift an arm.","Anne Curry\u2019s work in the pay records has cut the odds from the traditional four or five to one to something nearer four to three, and the argument about that is not finished. The killing of the prisoners is not disputed. Nor was Agincourt decisive in itself. The conquest came from the sieges of 1417 to 1419, Rouen above all, and from the murder of the Duke of Burgundy, which gave him an ally. He died of dysentery two months before he would have inherited France.","Anne Curry, Agincourt: A New History (2005); Christopher Allmand, Henry V (1992)"],prince:["At Poitiers in September 1356 Edward\u2019s army was tired, laden with plunder and looking for a way out. It stood behind a hedge. The French, who had learned something from Cr\xE9cy, came on foot, and the fight lasted most of a day. When King John\u2019s own division advanced, the Prince mounted his knights to meet it, and sent the Captal de Buch with about 160 men round by a hidden track to appear at its back.","The two great raids that came before, across Languedoc and into the Loire, were the real strategy. They ruined tax base and reputation until the French had to fight. His sack of Limoges in 1370 is the charge against him. Froissart gives three thousand dead; local sources found later suggest about three hundred, most of them soldiers. The name Black Prince is not found until the sixteenth century. He died a year before his father and never reigned.","Clifford Rogers, War Cruel and Sharp (2000); Michael Jones, The Black Prince (2017)"],cromwell:["Cavalry of the time charged once and was then gone, after the fugitives and the baggage. Cromwell\u2019s troopers came on at a fast trot, knee to knee, and stopped when told to. At Marston Moor in 1644 and at Naseby in 1645 he beat the wing in front of him, rallied, and turned on the infantry in the centre. Rupert\u2019s horsemen at Naseby were a mile off at the time, among the wagons.","He had no military training before the age of forty-three, and chose men who, in his words, knew what they fought for and loved what they knew. Gentles and Woolrych show how much the New Model Army was Fairfax\u2019s. At Drogheda and Wexford in 1649 he killed garrisons and civilians. Whether that stayed within the laws of war of the day is still fought over in Ireland and England. He then ruled through an army that he could neither pay nor disband.","Austin Woolrych, Britain in Revolution (2002); Ian Gentles, The New Model Army (1992)"],richard:["His best work was logistics. From Acre to Jaffa in 1191 he moved along the shore in step with the fleet, never more than a few miles a day, infantry on the landward side as a wall against Saladin\u2019s archers. At Arsuf he meant to hold the charge until the enemy was fully committed; the Hospitallers went too soon, and he turned it into a victory by sending in the rest at once.","Twice he came within sight of Jerusalem and twice turned back, since he judged that it could be taken but not held. Gillingham calls that the mark of a professional. Earlier English historians blamed him for an absent reign, which is a modern expectation: his inheritance was mostly in France. At Acre he had some 2,700 prisoners killed when the ransom was late. A crossbow bolt at a minor castle in the Limousin ended him.","John Gillingham, Richard I (1999); Thomas Asbridge, The Crusades (2010)"],marlborough:["In 1704 he told the Dutch that he was going to the Moselle and the French that he was going to Alsace, and led 20,000 men to the Danube, about 400 kilometres, in five weeks. They started before dawn and camped by noon, and cash had been sent ahead to pay for bread. At Blenheim he pinned the French in two villages until they had crammed their infantry into them, then broke the thin centre with eighty squadrons.","He repeated the pattern at Ramillies and then, at Malplaquet in 1709, paid over 20,000 casualties for it. He was able to do so because he was also the diplomat who held the alliance together, and the banker. He had deserted James II in 1688 and wrote to the exiled court for years. Macaulay thought him a traitor for that, and his descendant Churchill wrote four volumes in reply. He was dismissed in 1711 for taking a commission on the bread contracts.","David Chandler, Marlborough as Military Commander (1973); J. R. Jones, Marlborough (1993)"],harold:["Harold marched from London to York in about four days, destroyed Hardrada on 25 September 1066, and heard that the Normans had landed. Less than three weeks later he stood on the ridge at Hastings, across the road to London, on foot with a wall of shields. It held from nine in the morning until dusk, which is very long for a medieval battle.","He is blamed for not waiting for more men. He may have meant to surprise William as he had surprised the Norwegians, and to spare his own estates in Sussex. The feigned retreats that drew men off the hill are in every Norman source and have been doubted by some modern readers. The arrow in the eye rests on one scene in the Bayeux Tapestry, which may show two men and has been restored.","Michael Lawson, The Battle of Hastings 1066 (2002); Frank Barlow, The Godwins (2002)"],teviot:["Teviot had learned war in France and brought its methods to Tangier in 1663. He ringed the town with small redoubts, sowed the approaches with caltrops and powder charges, and set his soldiers to clear the scrub that hid Ghailan\u2019s horsemen. It worked until 4 May 1664, when he followed the same routine once too often and led nearly five hundred men into the woods at Jews\u2019 River.","English Tangier came to Charles II in the dowry of Catherine of Braganza and cost about a tenth of the crown\u2019s income. Pepys, who kept its accounts, was appalled by it. Teviot is usually praised for energy and blamed for contempt for his enemy, but the trap had been prepared over weeks with a false calm. The English pulled out twenty years later.","E. M. G. Routh, Tangier: England\u2019s Lost Atlantic Outpost (1912); John Childs, The Army of Charles II (1976)"],bruce:["After six defeats Bruce stopped fighting like a king. From 1307 he had no base to lose: he took castles by night with rope ladders and pulled them down so that they could not be used again. At Bannockburn in 1314 he fought a battle because he had chosen every metre of it, with pits along the road and a wet flood plain behind the English. His spear blocks advanced, which Wallace\u2019s had never been able to do.","He had killed his rival John Comyn in a church in 1306, and for years his war was as much against other Scots as against England. He had also changed sides more than once before. Barrow explained this by the community of the realm; Penman lays more stress on dynastic ambition. The Declaration of Arbroath of 1320 is his government\u2019s case to the Pope and among the finest political letters of the age. The raids on northern England paid for it.","G. W. S. Barrow, Robert Bruce and the Community of the Realm (1965); Michael Penman, Robert the Bruce (2014)"],montrose:["Montrose raised his standard in 1644 with two companions. He won six battles in twelve months by going where an army was not supposed to be able to go. In January 1645 he turned back over the shoulder of Ben Nevis, through snow, and came down on Argyll\u2019s camp at Inverlochy. His core was Irish veterans under Alasdair Mac Colla, who fired one volley, threw down the musket and charged with the sword.","Stevenson argues that the tactics, and the famous Highland charge, were Mac Colla\u2019s, and that Montrose got the credit for writing better prose. Neither could make the clans stay, since they had wars of their own against the Campbells. When they went home David Leslie caught what was left at Philiphaugh. He had signed the National Covenant himself in 1638. He came back for Charles II in 1650, was disowned, and was hanged.","David Stevenson, Alasdair MacColla and the Highland Problem (1980); Edward J. Cowan, Montrose: For Covenant and King (1977)"],wallace:["At Stirling Bridge on 11 September 1297 Wallace and Andrew Moray watched an army crowd over a bridge that took two horsemen abreast. They waited, several hours by most accounts, until about as many had crossed as they could destroy, then sent spearmen to take the bridgehead. The rest looked on from the far bank. It was one of the first times that foot had beaten heavy cavalry in the open.","Moray, who died of his wounds, may have been the better general; Falkirk, the next year, where Wallace stood still in spear rings and Edward\u2019s archers shot them down, suggests so. Most of what people know of him comes from Blind Harry, writing about 1477. What is certain would fill a page: a letter to L\xFCbeck, a seal, a trial. He denied treason on the ground that he had never sworn Edward an oath.","Andrew Fisher, William Wallace (1986); Edward J. Cowan (ed.), The Wallace Book (2007)"],douglas:["Douglas made a method of fear. In 1307 he burned his own castle with the English garrison\u2019s food and bodies in it. In 1314 he took Roxburgh at Shrovetide, his men crawling to the wall under dark cloaks with hooked ladders. In the Weardale campaign of 1327 he refused battle for weeks from strong positions, then rode into the English camp at night and cut the guy ropes of the young Edward III\u2019s tent.","The chief source is John Barbour\u2019s Brus, finished in 1375, which is a poem about loyalty and had Douglas\u2019s descendants among its audience. English chronicles confirm the raids and the terror. The raiding was an economy too, since whole counties paid for truces. He was killed in Andalusia in 1330 at Teba, while on his way with Bruce\u2019s heart; the tale that he threw it ahead of him into the fight is a later addition.","Michael Brown, The Black Douglases (1998); John Barbour, The Bruce, ed. A. A. M. Duncan (1997)"],leslie:["Leslie brought home from Swedish service the habit of holding a cavalry reserve. At Marston Moor in 1644 his small Scottish regiments struck Rupert\u2019s flank at the moment when Cromwell, hurt in the neck, had been checked. At Philiphaugh in September 1645 he forced his march, came up in the morning mist, and finished Montrose\u2019s year of victories in about an hour.","The killing of Irish prisoners and camp women afterwards, on terms that the ministers said did not bind, stains the day. In 1650 he outmanoeuvred Cromwell for two months by scorching the country and keeping to high ground. Then, at Dunbar, he came down the hill. Later accounts blame the Kirk\u2019s committee, which had also purged the army of its veterans, and there is evidence that he agreed to it. He spent nine years in the Tower.","Stuart Reid, Crown, Covenant and Cromwell (2012); Peter Reese, Cromwell\u2019s Masterstroke: Dunbar 1650 (2006)"],sverre:["Sverre took over the Birkebeiner in 1177, when there were about seventy of them wearing birch bark on their legs. He could not win a battle of shield walls, so he changed what a battle was: small groups in loose order with room to turn, attacks at night and over the mountains in winter. At Fimreite in 1184 his enemy Magnus had more ships. Sverre roped none of his together and destroyed the enemy fleet piece by piece at one end of the line.","Our main source is his own saga. The prologue says that the king sat over its author and told him what to write, which makes it unique and suspect. His claim to be a king\u2019s son cannot be proved. He quarrelled with the bishops and died under excommunication, having answered with a pamphlet on the limits of Church power. Historians of a Marxist turn saw a class war in his rise; it is now read more as faction and region.","Sverre Bagge, From Gang Leader to the Lord\u2019s Anointed (1996); The Saga of King Sverri, trans. J. Sephton (1899)"],hardrada:["Harald spent about ten years in Byzantine service, in Sicily, Bulgaria and the Levant, and is named in a Greek manual by a contemporary who served with him. The sagas credit him with stratagems such as birds with burning shavings tied to them, and a mock funeral carried through a gate. These are wandering tales, told of others as well. What he did learn there was siegecraft, pay, and the use of a treasury.","In 1066 he landed in Yorkshire with perhaps 300 ships, beat the northern earls at Fulford, and was surprised five days later at Stamford Bridge with many of his men\u2019s mail left at the ships on a hot day. Of the fleet, we are told, 24 ships were enough to take the survivors home. He had fought Denmark for fifteen years before that and won nothing by it. He is called the last Viking, though he ruled as a Christian king, with a mint.","Kelly DeVries, The Norwegian Invasion of England in 1066 (1999); Snorri Sturluson, Heimskringla"],rollo:["The armies of the Seine carried their own boats round defended bridges, wintered on islands, and could be thirty kilometres away before a count had called in his men. The great siege of Paris in 885 shows what the Franks faced. In 911 Rollo was beaten in the field at Chartres. Charles the Simple understood that the victory would change nothing, and offered land at the mouth of the river to someone who would then have to defend it.","The story of the treaty at Saint-Clair-sur-Epte, and of the follower who tipped the king over while kissing his foot, comes from Dudo of Saint-Quentin, who was paid by Rollo\u2019s grandson. No text survives, though a charter of 918 confirms the grant. Whether he was Danish, as Dudo says, or the Norwegian Hr\xF3lf of the sagas cannot be settled; DNA tests on supposed descendants in 2016 failed. His people were speaking French within two or three generations.","David Bates, Normandy before 1066 (1982); Pierre Bauduin, La premi\xE8re Normandie (2004)"],haakongood:["Haakon had to guard a coast of more than two thousand kilometres against the sons of Erik Bloodaxe, who could land anywhere with Danish help. The sagas give him the answer that Norway used for centuries: the leidang, a levy in which each district had to build and man a set number of ships, with beacons on the headlands. At Rastarkalv about 955 he is said to have spread ten banners along a ridge to suggest a second army.","He had been fostered at the court of Athelstan, and the levy may owe something to English models, if it is as early as that; many historians now date the full system to the twelfth century. He failed to bring in Christianity, and the farmers of Tr\xF8ndelag made him eat horse liver at their feast. The poem in his memory, H\xE1konarm\xE1l, has the heathen gods receive him in Valhalla. He died of an arrow wound at Fitjar.","Sverre Bagge, From Viking Stronghold to Christian Kingdom (2010); Snorri Sturluson, Heimskringla"],olaf2:["Olaf went to sea at about twelve and made his living as a mercenary in the Baltic, England and Normandy. In England he served Ethelred against the Danes, and the sagas place the pulling down of London Bridge then: ships roofed with wicker, ropes round the piles, and the crews rowing away on the tide. He came home in 1015 with experienced men and money, and beat the earls at Nesjar.","The bridge is in the verses of Ottar the Black, close to the time, but not in the Anglo-Saxon Chronicle. He broke the local chiefs who had gained from a distant Danish king, and they took Cnut\u2019s silver against him. At Stiklestad in 1030 he was killed by a farmers\u2019 army. Within a year he was a saint, a cult that served the Church and, before long, Cnut\u2019s opponents. Hardly any medieval king did more for his country by dying.","Sverre Bagge, Warrior, King, and Saint, Journal of English and Germanic Philology (2010); Snorri Sturluson, Heimskringla"],haakon:["In 1263 Haakon IV took the largest fleet Norway had ever sent out, about 120 ships, to hold the Hebrides. Alexander III of Scotland kept talking until the autumn gales came. On 1 October a storm drove several ships ashore at Largs, and the fight on the beach to save them lasted two days and settled nothing.","Scottish tradition made it a great victory. The saga, written within two years for his son, claims it for Norway. In truth the weather and the calendar won. Haakon died in Kirkwall in December, hearing the sagas of his ancestors read aloud, and three years later Norway sold the islands. At home he had ended a century of civil war, brought Iceland and Greenland under the crown, and had French romances put into Norse.","The Saga of Hakon Hakonarson, trans. G. W. Dasent (1894); Knut Helle (ed.), The Cambridge History of Scandinavia I (2003)"],fr:["Bassompierre is most himself in 1629 at the Pas de Suse, where the French had to force a barricaded Alpine gorge in the snow. He asked the King\u2019s leave in the language of a court ballet, then led the storming party on foot. Escalade and a climb round both sides opened the pass in under an hour. At La Rochelle he had commanded one of the three sectors of the siege.","He stands for the last generation of nobles who treated command as a form of courtly distinction. Richelieu was building another kind of army, run by intendants and contracts. In 1631, after the Day of the Dupes, he was put in the Bastille without trial, and he stayed there until the Cardinal died. His memoirs are a leading source for the period, and are best on money, love and precedence.","David Parrott, Richelieu\u2019s Army (2001); Journal de ma vie, M\xE9moires du mar\xE9chal de Bassompierre"],en:["Northampton won at Morlaix in 1342 with a formula that Edward III would use at Cr\xE9cy. He put a small dismounted army on a slope with a wood at its back and had a trench dug in front, hidden with grass. The first French charge fell into it. When it had been filled with men and horses he withdrew into the wood in good order and stood again.","The English method of the Hundred Years War is often put down to the King or to the longbow alone. Morlaix, like Dupplin Moor before it, shows a class of captains working the same problem out together: professionals serving for wages under written contract. Rogers and Ayton have built that case from the pay records. At Cr\xE9cy he shared the command of the second division.","Clifford Rogers, War Cruel and Sharp (2000); Andrew Ayton and Philip Preston, The Battle of Cr\xE9cy, 1346 (2005)"],sc:["At Glen Fruin on 7 February 1603 Alasdair MacGregor had perhaps 400 men against a larger force of Colquhouns with horse. He split them: one party held the head of the glen, and the other went round to close its mouth. The Colquhouns were driven back on to boggy ground where horses were useless, and lost some 140 men.","The clan had been squeezed off its lands for a century by the Campbells of Glenorchy, by charters it could not answer with any of its own. There is good evidence that Argyll, the King\u2019s lieutenant, encouraged the raid and then hunted the raiders. In April the Privy Council abolished the name MacGregor on pain of death, and apart from some respites the ban lasted until 1774. He surrendered on a promise of safe passage to England, was taken over the border, and straight back.","Amelia Murray MacGregor, History of the Clan Gregor (1898\u20131901); Julian Goodare, State and Society in Early Modern Scotland (1999)"],no:["The sagas give Guthorm the command of his nephew Harald\u2019s household troops when the boy was ten, and with it a war on several fronts in the eastern valleys of Norway. He is shown meeting the enemies one after another before they could join: at night he surrounded a hall where several of them were drinking, and burned it with them inside.","Snorri wrote this down about three centuries after the events. Since the work of the Weibull brothers early in the twentieth century, historians have taken the skaldic verses as evidence and the prose as literature. Nothing outside the sagas names Guthorm. Some now doubt whether even Harald was the unifier that later kings needed him to be. What survives is a believable picture of how power was made: a guardian, a retinue, and timing.","Claus Krag, The Early Unification of Norway, in The Cambridge History of Scandinavia I (2003); Snorri Sturluson, Heimskringla"],donskoy:["Dmitry crossed the Don in September 1380 to meet Mamai before the Lithuanians could arrive. The river at his back protected him, and so did ravines on both sides, which took away the room that steppe cavalry needs. He put a regiment in an oak wood on the left under his cousin Vladimir. When the line gave way there, and Mamai\u2019s horsemen rode past the trees, it came out behind them.","The detailed narrative comes from the Zadonshchina and the Tale of the Rout of Mamai, literary works of a later date that raise the numbers enormously; archaeology suggests a front of under two kilometres. Nor did it free Russia. Tokhtamysh burned Moscow two years later and the tribute went on for a century. Halperin sees the event as more important in memory than in fact. Mamai was himself a usurper, whose defeat suited the Horde\u2019s legitimate khan.","Charles Halperin, Russia and the Golden Horde (1985); Donald Ostrowski, Muscovy and the Mongols (1998)"],suvorov:["His Science of Victory, written for soldiers to learn by heart, comes down to three things: judgement by eye, speed, attack. At the Rymnik in 1789 he marched about 80 kilometres in two and a half days to join the Austrians and beat an army four times theirs. For Izmail in 1790 he built a copy of the ditch and wall and practised on it before storming the real one at night.","The bayonet slogan hides a careful trainer, who taught men to march through one another\u2019s lines so that they would not fear an attack. Izmail ended in three days of plunder and some 26,000 Turkish dead; the storm of Praga in 1794 killed thousands of civilians and has made his name hateful in Poland. In 1799, cut off in Switzerland by Mass\xE9na\u2019s victory at Zurich, he got most of his army out over the Panix pass in snow. Paul I then refused to receive him.","Christopher Duffy, Eagles over the Alps (1999); Philip Longworth, The Art of Victory (1965)"],nevsky:["On 5 April 1242 Alexander drew his men up at the edge of Lake Peipus. The knights of Dorpat and their Estonian levies came at the centre in a wedge. The Novgorod foot gave ground without breaking, and the archers and the horse of Vladimir came in on both sides. The Livonian chronicle says that each of the knights had sixty men against him and that twenty of them were killed.","The image of knights falling through the ice belongs to Eisenstein\u2019s film of 1938 and to one line in a chronicle about a different battle. Fennell judged the whole affair a border fight that later politics made large, and points to what Alexander did next: he accepted Mongol rule, went in person to the Horde, and put down his own city when it refused to be counted for tax. Others see that as the only policy that could work. He was made a saint in 1547.","John Fennell, The Crisis of Medieval Russia (1983); Mari Isoaho, The Image of Aleksandr Nevskiy in Medieval Russia (2006)"],vorotynsky:["Devlet Giray had burned Moscow in 1571, and came back in 1572 to finish it. Vorotynsky let him pass the Oka, then hung on to his rear until he had to turn round at Molodi. There the Russians fought from a gulyay-gorod, a fort of wooden shields on wheels, with loopholes for guns. The Tatars charged it for days, pulled at the walls with their hands, and were shot down. Vorotynsky then slipped out along a hollow and took them from behind.","Russian historians rank Molodi with Kulikovo, though it was little known for centuries because Ivan\u2019s court had reasons to keep quiet: the prince arrested its hero within a year. Kurbsky, in exile, says that he was roasted between two fires; he is a hostile witness, and the death itself is certain. Vorotynsky had also given Russia its first regulations for guarding the frontier, in 1571.","Brian Davies, Warfare, State and Society on the Black Sea Steppe (2007); Carol Belkin Stevens, Russia\u2019s Wars of Emergence (2007)"],peter:["Peter spent the nine years after Narva on not fighting Charles XII. His forces drew back, burned the country and took on detachments, as at Lesnaya in 1708. Only when the Swedes were down to 20,000 men, short of powder, at the end of a terrible winter, did he offer battle. At Poltava he put ten redoubts across the gap they had to come through, and six Swedish battalions were lost there before the main fight began.","The army, the navy, the poll tax and the schools all came out of this war, and it is hard to say whether he modernised Russia for war or by it. Hughes estimates the costs soberly. Serfdom grew heavier, and large numbers of conscripted labourers died at Saint Petersburg and Voronezh. He had his own son tried for treason, and Alexei died in prison after torture. At the Pruth in 1711 he made nearly the same mistakes as Charles, and bought himself out.","Lindsey Hughes, Russia in the Age of Peter the Great (1998); Peter Englund, The Battle That Shook Europe (1992)"],ru:["At Kazan in 1552 Gorbaty-Shuisky had the task of protecting the besiegers from Tatar horse who struck from the forests behind them. He drew them out with a feigned retreat on to troops hidden in a fold of the ground, and destroyed them in one day. He then took Arsk and its stores. With its relief force gone, Kazan fell to mines and storm on 2 October.","The fall of Kazan opened the Volga and made Muscovy an empire with Muslim subjects. He was its first governor there. His end belongs to the history of Ivan\u2019s terror: in February 1565, in the first days of the oprichnina, he was beheaded with his seventeen-year-old son. He was of older princely blood than the Tsar\u2019s own advisers and owned great estates. Kurbsky and the later record agree that no charge was proved.","Matthew Romaniello, The Elusive Empire (2012); Isabel de Madariaga, Ivan the Terrible (2005)"],mstislav:["Mstislav had taken Galicia from the Hungarians and was the best tactician of the princes who went out in 1223 to meet the Mongols. On the Kalka he crossed the river with his own men and the Cumans and attacked without telling the others, in camp behind him. The Cumans broke and rode through the Russian lines. The Mongols had retreated for nine days to get exactly this.","The princes of Kiev and Chernigov, who were not on speaking terms with him, fared worse; those who surrendered on terms were crushed under a platform on which the victors feasted. The Novgorod chronicler asks who these people were, and answers that only the Creator knows. Fennell treats the Kalka as proof that Rus was a family of rivals, not a state. It was a reconnaissance in force; the conquest came fourteen years later.","The Chronicle of Novgorod, trans. R. Michell and N. Forbes (1914); John Fennell, The Crisis of Medieval Russia (1983)"],caesar:["At Alesia in 52 BC Caesar had Vercingetorix on a hill with 80,000 men, and a relief army on the way. He built eighteen kilometres of works facing in and twenty-one facing out, with ditches, branches set as thorns, and covered pits with fire-hardened stakes. Attacked from both sides at once, he moved reserves along the space between, and sent cavalry out to come in behind the relief force at the crisis.","We depend on his own Commentaries, which were political reports to Roman voters. The works, though, were excavated under Napoleon III and again in the 1990s, and largely confirm him. His figure of a million Gauls killed is beyond checking; even a fraction would make it one of the worst wars of antiquity, and Cato wanted him handed over to the Germans for breaking a truce. His luck was often a cure for risks that he need not have run, as at Gergovia.","Adrian Goldsworthy, Caesar (2006); Michel Redd\xE9, Al\xE9sia (2003)"],scipio:["At Ilipa in 206 BC Scipio drew up his army the same way for several days, Romans in the centre, late in the morning. Then he came out at dawn with his best troops on the wings and the Spaniards in the middle, and marched the wings in columns against the enemy\u2019s weaker ends, while the enemy centre stood facing men who never came close. In Africa he burned two camps by night. At Zama in 202 he left lanes for the elephants to run through.","He had learned it from Hannibal, whose cavalry he also took, by making an ally of Masinissa of Numidia. Polybius was a friend of the family and is never neutral about him. Zama was won when that cavalry came back in time, which Scipio cannot have been sure of. In old age he was attacked in the courts over money from the war in Asia, and refused on principle to explain himself. He chose not to be buried in Rome.","H. H. Scullard, Scipio Africanus: Soldier and Politician (1970); Polybius, Histories X\u2013XV"],fabius:["Fabius understood after Trasimene that Rome could replace men and Hannibal could not. He kept to high ground, a day\u2019s march off, picked off foragers and had crops burned in the invader\u2019s path. It was strategy by arithmetic. Hannibal once got out of a valley that he had blocked by driving cattle up the slopes at night with burning wood tied to their horns.","It was politically almost unbearable, since it meant watching Italian farms burn. His own second in command was given equal powers over him, and the people then voted for the battle that became Cannae. Livy writes with hindsight. Erdkamp has shown how far the war was about grain on both sides. Fabius later opposed Scipio\u2019s plan to invade Africa, and there he was wrong. His name passed to a socialist society that wished to proceed gradually.","Paul Erdkamp, Hunger and the Sword (1998); Adrian Goldsworthy, The Punic Wars (2000)"],marius:["While the Cimbri and Teutones wandered elsewhere, Marius used two years to make an army. He cut the baggage train by loading each man with his own kit, tools and rations, and kept them fit by digging a canal at the mouth of the Rh\xF4ne. At Aquae Sextiae in 102 BC he sat in his camp while the Teutones filed past for days, followed, and fought them uphill with 3,000 men hidden in the woods behind.","Textbooks credit him with sweeping reforms: the cohort, the eagle, professional service, land for veterans. Recent scholars, Fran\xE7ois Gauthier and Michael Taylor among them, find little evidence that any of it was planned or his. He did enrol men without property in 107, as had been done before in emergencies. He held the consulship five years running, against law, and his return to Rome in 87 was a massacre. He died in his seventh consulship, seventeen days in.","Richard J. Evans, Gaius Marius (1994); Plutarch, Life of Marius"],trajan:["Trajan conquered Dacia in two wars, between 101 and 106, by engineering. Apollodorus of Damascus built him a bridge over the Danube with twenty stone piers, over a kilometre long, and a road was cut into the cliff of the Iron Gates. The column in Rome shows legionaries building about as often as fighting, and light bolt-throwers mounted on carts. The capital, Sarmizegetusa, fell when its water pipes were cut.","The gold of Dacia paid for the last great building programme of the empire. His own account is lost except for five words, so that the column has to serve as a text, which it is not. In 113 he turned on Parthia, reached the Persian Gulf and wept, it is said, that he was too old for India. Everything beyond the Euphrates rose behind him, and Hadrian gave it up at once. Jewish communities across the east were destroyed in the same years.","Julian Bennett, Trajan: Optimus Princeps (1997); Frank Lepper and Sheppard Frere, Trajan\u2019s Column (1988)"],it:["Ostorius Scapula arrived in Britain in winter, when governors did not campaign, and attacked with auxiliaries alone before the tribes knew he was there. In AD 50 he met Caratacus somewhere in Wales on a hill behind a river with stone ramparts along the gentler slopes. The soldiers went up under locked shields, tore the walls down, and the Britons were caught between legion and auxiliaries.","Tacitus is the only source, and writes with an eye on his father-in-law Agricola, who came later. The site has been sought for centuries without agreement. Victory did not end the war: the Silures, whom Ostorius had said should be wiped out, took him at his word and cut up his cohorts one by one. He died, Tacitus says, worn out with care. Caratacus was pardoned in Rome, after a speech that Tacitus will have improved.","Graham Webster, Rome against Caratacus (1981); Tacitus, Annals XII"],alexander:["At Gaugamela in 331 BC he had about 47,000 men on a plain that Darius had levelled for chariots. He advanced at a slant to the right, which pulled the Persian left outwards to stop him from leaving the prepared ground. A gap opened near the centre and he rode into it with the Companions in a wedge, aiming at Darius himself. His own left under Parmenion was at that moment close to collapse.","He had his father\u2019s army, its officers and its plan. His own contribution was nerve and speed of eye, and a supply system that Engels has reconstructed from the weight of grain a mule can carry. Tarn saw a man who dreamed of the unity of mankind. Badian saw a tyrant who killed Parmenion, Cleitus and Callisthenes, and died with no plan for what would follow. All our full accounts were written three centuries or more after him.","A. B. Bosworth, Conquest and Empire (1988); Donald Engels, Alexander the Great and the Logistics of the Macedonian Army (1978)"],gr:["Themistocles had persuaded Athens in 483 to spend a silver strike on 200 triremes. In 480 he needed the Persians to fight in the strait of Salamis, where numbers would count against them, and needed the other Greeks not to sail off home. One message solved both problems: he had Xerxes told that the Greeks were about to escape. The Persian crews rowed all night to close the exits and fought tired in the morning.","Herodotus disliked him and reports the trick with a hint that he was keeping a door open to Persia for himself. Aeschylus, who was there, confirms that a message was sent. An inscription found at Troezen, said to be his decree for the evacuation, is probably a later composition. He was ostracised around 471; potsherds with his name on them, many by the same few hands, show an organised campaign. He died as the Persian king\u2019s governor in Magnesia.","Barry Strauss, The Battle of Salamis (2004); Herodotus, Histories VIII"],epaminondas:["At Leuctra in 371 BC Sparta had not lost a pitched battle in living memory. Greek armies put their best men on the right, so that the strong sides never met. Epaminondas put his on the left, fifty shields deep with the Sacred Band in front, straight at the Spartan king, and held his weaker right back. King Cleombrotus was killed, along with 400 of the 700 full Spartans present.","Military textbooks call this the birth of the oblique order, and Frederick the Great cited it. Hanson argues that deep columns and a strong left had both been seen before and that the legend is later. The sequel mattered more than the battle: he marched into Laconia, where no enemy had been for centuries, and refounded Messene, which took away the serf labour that Sparta lived on. Theban power died with him at Mantinea in 362.","John Buckler, The Theban Hegemony (1980); Victor Davis Hanson, The Soul of Battle (1999)"],leonidas:["Thermopylae was well chosen: in 480 BC the sea came to within some fifteen metres of the cliff at the narrowest point. Long spears and a rebuilt wall made Persian numbers useless for two days. Leonidas relieved his contingents in turn, and the Spartans drew attackers in by pretending to run. He knew that there was a path over the mountain and set a thousand Phocians to guard it. They were pushed aside in the night.","About seven thousand Greeks were there, and perhaps nine hundred helots whom nobody put on the monument. Why he stayed on the third day has never been settled: an oracle, Spartan law, or the plain need for a rearguard so that the others could get away. In military terms it was a defeat and lost central Greece. Cartledge traces how it became the founding myth of the free West, with Sparta, a slave society, cast as its hero.","Paul Cartledge, Thermopylae (2006); Herodotus, Histories VII"],philip2m:["Philip took over in 359 BC after a defeat that had killed his brother and 4,000 men. Within a year he had drilled a new infantry with a pike, the sarissa, of five metres or so, which was cheap to arm and could pin any hoplite line while heavy cavalry looked for the gap. His Thessalian engineers made sieges a matter of weeks. He campaigned all year round, which citizen armies could not do.","The gold mines of Pangaion gave him, by Diodorus\u2019s figure, a thousand talents a year, and he said that no city was safe if a donkey could carry gold to it. Demosthenes\u2019 speeches fixed his image as a barbarian and a tyrant. Theopompus called him the greatest man that Europe had produced, and was hardly kinder. Whether he really feigned a retreat at Chaeronea rests on one late collector of stratagems. Worthington ranks him above his son.","Ian Worthington, Philip II of Macedonia (2008); N. G. L. Hammond, Philip of Macedon (1994)"],miltiades:["At Marathon in 490 BC the Athenians and Plataeans thinned the centre of the line to match the Persian front and kept eight ranks on the wings. They went over the last stretch, within bowshot, at a run. The centre broke, the wings won and, instead of giving chase, turned inwards on the Persians who had come through. Herodotus gives 192 Athenian dead, and their burial mound confirms that it was of that order.","Herodotus puts the decision to attack down to Miltiades, one of ten generals, who had ruled in the Chersonese as a Persian subject and knew the army he faced. Whether the envelopment was planned or happened is unresolved, and so is the absence of the Persian cavalry. His end was quick. He led a private-looking expedition against Paros, failed, was fined fifty talents and died of gangrene in prison.","Peter Krentz, The Battle of Marathon (2010); Herodotus, Histories VI"],romanos:["Romanos tried to rebuild a field army that had been starved of money for forty years. In August 1071 he divided it, sending the better half to Ahlat, and it never came back. On the day at Manzikert he advanced in good order all afternoon against Turks who would not stand, took their camp, and turned back at dusk. The rear line, under his rival Andronikos Doukas, spread the word that he had fallen and went home.","Older books make this the day that Byzantium died. Cheynet and Haldon have shown that losses were moderate, perhaps a tenth, and that the field army survived. What lost Anatolia was the ten years of civil war that came after, in which each side hired Turks and gave them towns. Alp Arslan\u2019s terms had been mild. Romanos was deposed while a prisoner and blinded, against a sworn promise, by the family that had deserted him.","John Haldon, The Byzantine Wars (2001); Jean-Claude Cheynet, Mantzikert, un d\xE9sastre militaire?, Byzantion (1980)"],philip5:["Philip V fought Rome with the army that had conquered Persia, and with it its weakness. At Cynoscephalae in 197 BC a skirmish in the mist grew into a battle before he had his full phalanx on the ridge. The half that was formed drove the Romans downhill. The other half was still coming up. A tribune whose name we do not know took twenty maniples off the winning Roman side and led them into the back of it.","Polybius takes this battle as the occasion for his famous comparison of legion and phalanx: irresistible in front on level ground, helpless anywhere else. Philip\u2019s treaty with Hannibal in 215 had been a cautious affair, but Rome never forgave it. Eckstein sees Roman expansion here as the product of a brutal interstate system, Harris as plain appetite. He spent his last years rebuilding Macedon and, on forged evidence, had his younger son killed.","Arthur Eckstein, Rome Enters the Greek East (2008); Polybius, Histories XVIII"],mehmed2:["Constantinople had been besieged many times. Mehmed began by closing the Bosphorus with a castle in 1452, then brought siege guns that could fire all day against a wall made to stop ladders. When a chain kept his fleet out of the Golden Horn he had some seventy ships dragged over the hill on greased timbers in one night. It forced a garrison of about 8,000 to man a third wall. The last assault, on 29 May 1453, came in waves so that the defenders should not rest.","How much the great bombard of Urban counted is now doubted; smaller guns, mines and sheer labour did more. Philippides and Hanak have sifted the eyewitnesses, who agree on little. Mehmed called himself Caesar of Rome and meant it: he repopulated the city with Greeks, Jews and Armenians, appointed a patriarch and collected Greek manuscripts. He also gave legal form to the killing of royal brothers. Uzun Hasan, Skanderbeg and Rhodes showed his limits.","Franz Babinger, Mehmed the Conqueror and His Time (1978); Marios Philippides and Walter Hanak, The Siege and the Fall of Constantinople in 1453 (2011)"],selim:["Selim brought an army of perhaps 60,000 more than 1,500 kilometres across scorched land to Chaldiran in August 1514, through two threatened mutinies. Shah Ismail\u2019s horsemen had never lost. Selim chained his gun carts together, put the Janissaries behind them and opened the line to let the guns fire. Two years later the Mamluks of Syria went the same way at Marj Dabiq, and in January 1517 Cairo.","In eight years he doubled the empire, took the holy cities and, with Egypt, its tax and the title that went with it. He had come to the throne by forcing out his father and killing his brothers. Chaldiran was preceded by the registration and killing of Anatolian K\u0131z\u0131lba\u015F; the figure of 40,000 comes from a court chronicler and is questioned, the persecution is not. Ismail had been urged to attack before the guns were in place, and refused as a point of honour.","Erdem \xC7\u0131pa, The Making of Selim (2017); G\xE1bor \xC1goston, The Last Muslim Conquest (2021)"],bayezid:["Bayezid moved armies between the Danube and central Anatolia so fast that he was called Y\u0131ld\u0131r\u0131m, the thunderbolt. At Nicopolis in 1396 he left the siege and arrived before the crusaders believed he had set out. He put light horse and then stakes in front of his infantry on a slope. The French knights broke through both, tired, on foot, and found him at the top with fresh cavalry and his Serbian vassals.","He had most of the prisoners killed the next day in return for the killing of captives by the crusaders. His conquests in Anatolia were of fellow Muslims, which needed legal opinions and made enemies who ran to Timur. At Ankara in 1402 his new Anatolian troops changed sides in mid-battle, Timur had turned off the stream, and he was taken. The iron cage is a legend that grew from a word for a litter. His sons fought for ten years over what was left.","Colin Imber, The Ottoman Empire, 1300\u20131650 (2002); David Nicolle, Nicopolis 1396 (1999)"],alparslan:["Alp Arslan was in Syria on his way to Egypt when he heard that the Byzantine emperor was in Armenia, and turned back with about 4,000 of his own guard, gathering riders as he came. At Manzikert on 26 August 1071 he would not meet the charge. His line bent into a crescent and gave way in front of the centre all day, while archers worked at the wings. He closed it when the emperor turned for camp in the failing light.","He had offered peace before, and his terms afterwards were a ransom, a few towns and a marriage. The Seljuk sultan wanted Egypt; Anatolia was where he sent the Turkmen he could not control. Hillenbrand shows how modest the battle is in the earliest Arabic accounts, and how it grew into the founding day of Muslim and then of Turkish Anatolia. He was killed the next year by a prisoner whom he had waved his guards away from in order to shoot himself.","Carole Hillenbrand, Turkish Myth and Muslim Symbol: The Battle of Manzikert (2007); A. C. S. Peacock, The Great Seljuk Empire (2015)"],tr:["Ibrahim Pasha commanded the Rumelian troops in front at Moh\xE1cs on 29 August 1526. The Hungarians struck him before the rest of the Ottoman army was up, and he gave ground towards the line of guns, which were chained together, with Janissaries nine ranks deep behind them. The charge reached them and was stopped by volleys at a few paces. It lasted about two hours and killed the king, most of the bishops and some 14,000 men.","Whether the retreat was a plan or a near disaster is disputed. Ottoman sources claim a plan; Hungarian historians point to the accident of timing. Ibrahim was a fisherman\u2019s son from Parga, a slave and then the sultan\u2019s intimate, who told foreign envoys that what he did was done. He ordered a four-tiered crown from Venice for Suleiman to wear before Vienna. In 1536 he dined at the palace as usual and was strangled that night. No reason was ever given.","Ebru Turan, The Marriage of Ibrahim Pasha, Turcica (2009); G\xE1bor \xC1goston, Guns for the Sultan (2005)"],fazil:["K\xF6pr\xFCl\xFC Faz\u0131l Ahmed was a trained legal scholar who became grand vizier at twenty-six. At Saint Gotthard in August 1664 he tried to force the river R\xE1ba with the water rising. Part of the army crossed, was pinned against the bank by Montecuccoli\u2019s French and German troops, and could not be supported. He then did what mattered more: in the treaty signed nine days later he got nearly everything he had come for.","Older European histories treat the battle as the turning of the tide. Ottomanists answer that the empire reached its greatest extent in Europe under him, with Crete in 1669 and Podolia in 1672. At Candia he spent more than two years in the trenches in person, in one of the largest sieges of the century. The K\xF6pr\xFCl\xFC recovery rested on credit, and on a violence that he used less than his father had. He drank heavily, and died at forty-one.","Rhoads Murphey, Ottoman Warfare 1500\u20131700 (1999); Caroline Finkel, Osman\u2019s Dream (2005)"],kaykhusraw:["At K\xF6se Da\u011F in June 1243 the Sultan of Rum had a strong position and perhaps three times the numbers of the Mongols. His experienced officers told him to hold it. The young men round him wanted to go down and fight. He sent the vanguard forward, it was caught by a feigned retreat and arrows, and in the night the main army fled from a camp that it had not yet been driven out of. He was among the first to go.","Ibn Bibi, who wrote for the Mongols\u2019 servants, makes him a drunkard led by favourites. The weakness was deeper: three years earlier the Baba Ishaq revolt of the Turkmen had shown that half the country would not fight for him. The result was vassalage to the Mongols, heavy tribute and, in the breaking up that followed, the small principality of Osman. His coins carry a lion and a sun, said to be for a Georgian wife.","Claude Cahen, Pre-Ottoman Turkey (1968); Song\xFCl Mecit, The Rum Seljuqs (2014)"],eg:["Baybars ran a war of attrition against the crusader states for ten years and hardly ever gave battle. He had a horse post that carried news from Damascus to Cairo in four days, a network of informers, and a policy of razing captured ports so that no fleet could use them again. At Krak des Chevaliers in 1271 he broke into the outer ward and then, the story goes, had a letter forged in the name of the order\u2019s Grand Master, telling the garrison to yield.","He reached the throne by murdering Qutuz weeks after the victory over the Mongols, and made up for it by installing an Abbasid caliph in Cairo. Antioch in 1268 was sacked with a slaughter that he described to its absent prince in a letter, in detail. Thorau and Amitai rank him as the real founder of the Mamluk state, whose first concern was always the Ilkhans, not the Franks. In Egypt he became the hero of a folk epic recited in caf\xE9s until the last century.","Peter Thorau, The Lion of Egypt (1992); Reuven Amitai-Preiss, Mongols and Mamluks (1995)"],saladin:["In July 1187 he besieged Tiberias in order to make the army of Jerusalem cross a waterless plateau to save it. It set out at midsummer. He had the springs covered, kept archers on the rearguard all day and lit the brush at night so that the smoke blew into the camp. By the second noon the infantry had left the line to look for water. He had brought seventy camel-loads of arrows.","He had spent far longer fighting Muslim rivals in Syria than he did the Franks, and his enemies in Mosul called the jihad a cover for family ambition. Lyons and Jackson take that seriously; Gibb thought him sincere, and the two are not exclusive. The mercy at Jerusalem was real, with a ransom attached. After Hattin he had some 200 Templars and Hospitallers put to death. His failure to take Tyre at once brought the Third Crusade upon him.","Malcolm Lyons and David Jackson, Saladin: The Politics of the Holy War (1982); Anne-Marie Edd\xE9, Saladin (2011)"],thutmose:["Thutmose\u2019s army came to the hills before Megiddo about 1457 BC with three roads to choose from. His council wanted either of the two easy ones. He took the Aruna pass, where men had to go in single file, because the enemy would think it mad, and came out on the plain between the two halves of a waiting army. His troops then stopped to loot the camp, and the town needed a siege of seven months.","The scribe Tjaneny kept a day book on campaign, and extracts from it were cut into the walls at Karnak. It is a text made to glorify, but its roads have been walked and it fits; Allenby took the same pass in 1918. In some sixteen later campaigns he used the sea, landing in Phoenicia with boats that were then carted to the Euphrates. He had waited twenty-two years behind Hatshepsut. Her name was hacked out late in his reign, which tells against simple hatred.","Donald Redford, The Wars in Syria and Palestine of Thutmose III (2003); Eric Cline and David O\u2019Connor (eds), Thutmose III: A New Biography (2006)"],qutuz:["When Mongol envoys demanded surrender in 1260 Qutuz had them cut in half and their heads hung on a gate of Cairo, which closed off any way of retreat for his own amirs. He moved first, before Hulagu could return, and arranged for the Franks of Acre to let him by. At Ain Jalut on 3 September he hid his main force in the hills. When his left was giving way he threw down his helmet, called out, and charged.","The Mongol army was a garrison of ten to twenty thousand, and a Syrian contingent in it changed sides. Smith\u2019s studies of pasture suggest that Syria could never have fed a full Mongol army for long, which makes the battle less of a miracle and no less of a turning point. His own end came seven weeks later, when Baybars and others stabbed him while he was hunting. He had been sultan for less than a year, and was said to be a Khwarazmian prince sold as a slave.","Reuven Amitai-Preiss, Mongols and Mamluks (1995); John Masson Smith Jr., Ayn Jalut: Mamluk Success or Mongol Failure?, Harvard Journal of Asiatic Studies (1984)"],ramesses:["In 1274 BC Ramesses hurried one division of four ahead to Kadesh, because two Bedouin told him that the Hittites were far off. They were behind the town. Some 2,500 chariots came across the river, broke the second division on the march and got into his camp, where they stopped for the plunder. He gathered his own chariots and struck them until a force that had come up the coast arrived.","We know the battle from both sides, which is rare for the age: his reliefs and poem on five temples, and Hittite letters that take a victory for granted. By results they were right, since Kadesh stayed with them. The peace that he made with Hattusili III sixteen years later survives in both languages. Some scholars read the intelligence failure, which he published himself, as a way to blame his officers and stand alone before Amun.","Kenneth Kitchen, Pharaoh Triumphant (1982); Anthony Spalinger, War in Ancient Egypt (2005)"],ghuri:["Qansuh al-Ghuri rode to meet Selim in August 1516 with the finest cavalry in the Near East and a treasury emptied by Portuguese raids on the spice trade. At Marj Dabiq the Mamluk charge broke into both Ottoman wings. Then the governor of Aleppo, who was in Selim\u2019s pay, led the left off the field, and the guns did the rest. The old sultan fell from his horse, perhaps of a stroke.","Ayalon argued in a famous book that the Mamluks lost because horsemen despised firearms as unfit for their caste. Petry and Irwin answer that al-Ghuri had founded guns by the hundred and had formed a corps of arquebusiers; what he could not do was put them above the cavalry in politics or pay. Ibn Iyas, who lived through it in Cairo, blames his taxes. He was nearly eighty and had taken the throne in tears fifteen years before.","Carl Petry, Protectors or Praetorians? (1994); David Ayalon, Gunpowder and Firearms in the Mamluk Kingdom (1956)"],ptolemy:["Ptolemy XIII was about thirteen, and his ministers made his war. They had Caesar shut up in the palace quarter of Alexandria over the winter of 48 to 47 BC, with seawater pumped into his cisterns. Caesar let the boy go, and he joined the army. At the battle of the Nile he had a strong camp on high ground between the river and a marsh, which was taken from the side where the slope was steepest and the guard thinnest.","The murder of Pompey on the beach at Pelusium had been his council\u2019s idea, a gift to Caesar that misfired. The Alexandrian War is known from a Roman officer\u2019s pamphlet, and from Dio, writing over two centuries later. Fire in the harbour is supposed to have destroyed the Library; more likely it burned warehouses with some books in them. He drowned in an overloaded boat, and his body was found by its gold corselet.","Duane Roller, Cleopatra: A Biography (2010); The Alexandrian War (attributed to Hirtius)"],psamtik:["Psamtik III had been pharaoh for about six months when Cambyses came across Sinai in 525 BC. His best plan was the desert itself, since no army could cross it without water. Phanes of Halicarnassus, a captain of his own Greek mercenaries, had gone over to the Persians with the answer: pay the Arabs to lay down skins of water along the way. The line at Pelusium broke after heavy loss on both sides.","Herodotus walked the field some seventy years later and says that he could still tell the thin Persian skulls from the thick Egyptian ones. He tells too how the fallen king bore the sight of his daughter in slavery without a word and wept only for an old friend who was begging. The admiral Udjahorresnet, whose statue is in the Vatican, had gone over as well. Psamtik was later put to death for plotting.","Pierre Briant, From Cyrus to Alexander (2002); Herodotus, Histories III"],ir:["Hydarnes led the royal guard of ten thousand over the Anopaia path on the second night at Thermopylae, by moonlight and under oak trees. Herodotus says that the first the Phocians knew of them was the sound of leaves underfoot. He did not stop to fight those on the ridge. He shot arrows at them until they drew off to a summit, and went down behind Leonidas.","The name Immortals may be a Greek misunderstanding, of anusiya, companions, as anausa, undying. Persian tablets from Persepolis show officers of this house holding land and rations across the empire, and his father was one of the seven who put Darius on the throne. The Greek picture of a slave army under the lash hides what it was: a professional force with a quartermaster service that nobody else of the time could equal.","Pierre Briant, From Cyrus to Alexander (2002); Herodotus, Histories VII"],surena:["Surena met Crassus at Carrhae in 53 BC with a thousand armoured lancers and nine thousand horse archers. The lancers made the legions close up, and the archers shot into the mass. Crassus hoped that the quivers would run dry, until he saw the camel train. His son charged out with the Gallic horse, was drawn away and destroyed, and came back as a head on a lance.","Some 20,000 Romans died and 10,000 were captured. Plutarch had his account from people who were there, and dwells on Surena\u2019s painted face and baggage train of concubines to make a moral point. The system of arrow resupply was his own and seems not to have outlived him, for King Orodes had him killed within the year. Later Parthian armies never did so well.","Gareth Sampson, The Defeat of Rome (2008); Plutarch, Life of Crassus"],nader:["Nader was the one commander of his time in Asia who made firearms the core of a mobile army: musketeers drilled for hours each day, light guns on camels, and cavalry kept to exploit. At Karnal in February 1739 he drew the Mughal horse out against what looked like a skirmish line, on to three thousand hidden jazayerchis with heavy muskets. The fight took three hours and the emperor was his prisoner that night.","Axworthy calls it a military revolution without the state to carry it. The plunder of Delhi let him remit Persian taxes for three years; the massacre there cost some 20,000 to 30,000 lives in a day. He tried to fold Shiism into Sunni Islam as a fifth school, which pleased nobody. In his last years he blinded his son, repented, and piled up heads. His guards killed him in his tent in 1747.","Michael Axworthy, The Sword of Persia (2006); Laurence Lockhart, Nadir Shah (1938)"],cyrus:["Cyrus beat Lydia by not stopping. After a drawn battle in the autumn of about 547 BC, Croesus went home and dismissed his allies until spring. Cyrus followed at once. Outside Sardis he put his baggage camels in front, whose smell upset the famous Lydian horses, and then took a citadel thought unclimbable by a path that someone had seen a soldier use to fetch a fallen helmet. Babylon fell in 539 almost without a fight.","The Cyrus Cylinder is often called the first charter of human rights. Kuhrt showed in 1983 that it follows the form of Mesopotamian building inscriptions, written by local priests to praise a new king. His policy of working through local cults was real and very effective, and the Hebrew Bible calls him the Lord\u2019s anointed. He died fighting nomads beyond the Jaxartes. Herodotus knew several versions of that, and chose the most terrible.","Am\xE9lie Kuhrt, The Persian Empire: A Corpus of Sources (2007); Pierre Briant, From Cyrus to Alexander (2002)"],shapur:["At Dura-Europos about AD 256 the Sasanians dug under a tower and the city wall. The Romans dug a countermine to meet them. Excavators found some twenty Roman soldiers stacked in the gallery, beside one Persian, with traces of sulphur and pitch. Simon James reads it as the earliest archaeological evidence for poison gas in war. Four years later Shapur captured the emperor Valerian near Edessa, with his staff.","He had his own account cut in three languages on a tower at Naqsh-e Rustam, and it matches Roman losses well, though Roman writers played them down. The thousands of captives he settled at Bishapur and Gundeshapur built dams and bridges that still stand in part. That he used Valerian as a mounting block is Christian polemic by Lactantius. He protected the prophet Mani, and misjudged Odaenathus of Palmyra, who beat him on the way home.","Simon James, in American Journal of Archaeology (2011); Touraj Daryaee, Sasanian Persia (2009)"],abbas:["Abbas inherited at sixteen a state whose tribal cavalry made and unmade shahs. He made peace with the Ottomans on humiliating terms in 1590, to buy time, and built an army paid by the crown: Georgian and Circassian slave soldiers, 12,000 musketeers and a corps of gunners. In 1603 he took Tabriz back by surprise in a march of weeks, and in 1605 beat a much larger Ottoman army near Sufiyan.","The Sherley brothers, English adventurers, used to get the credit for these reforms, which had begun before they came. He paid for them by turning tribal provinces into crown land and making silk a royal monopoly. To keep the frontier bare he burned it, and moved the Armenians of Julfa to Isfahan in winter with heavy loss of life. He killed one son and blinded two, and left no one fit to follow him.","David Blow, Shah Abbas (2009); Andrew Newman, Safavid Iran (2006)"],ismail:["Ismail had won every battle he fought until he was twenty-seven, with Turkmen horsemen who believed him to be more than human and went into battle without armour. At Chaldiran in 1514 his officers advised him to strike before the Ottomans had chained their guns. He said that he was not a caravan robber. He broke one wing in person, was shot in the arm, and nearly taken in the mud.","He came out of a Sufi order, and his own verse in Turkish, signed Khatai, makes claims to divinity that later Safavids had to live down. He made Twelver Shiism the faith of Iran by force and brought scholars from Lebanon to teach it, which is his lasting work. Defeat did not lose the state, since Selim\u2019s troops would not winter in Tabriz. The sources say he never smiled again, and drank. He died at thirty-six.","Roger Savory, Iran under the Safavids (1980); Vladimir Minorsky, The Poetry of Sh\u0101h Ism\u0101\u02BF\u012Bl I, BSOAS (1942)"],cambyses:["Cambyses prepared the Egyptian campaign for four years. He had a fleet built in Phoenicia and Cyprus, won over Polycrates of Samos, and made a treaty with an Arab ruler who stationed water across Sinai. The army and fleet arrived together at Pelusium in 525 BC. A tale by Polyaenus that his men carried cats, which Egyptians would not harm, is late and unlikely.","Herodotus heard from priests that he went mad and stabbed the Apis bull. The bull\u2019s own stele from Memphis shows him in Egyptian dress burying it with honour. He had, however, cut the income of the temples, and it was temples that kept the records. He died in Syria on his way home to deal with a usurper, whose story is told by Darius, the man who gained most by it.","Georges Posener, La premi\xE8re domination perse en \xC9gypte (1936); Pierre Briant, From Cyrus to Alexander (2002)"],datis:["Datis took his fleet straight across the Aegean in 490 BC, island by island, where earlier forces had gone round the coast and been wrecked. He burned Naxos, but made an offering of incense at Delos, and took Eretria in a week through two citizens who opened the gate. At Marathon his centre, of Persians and Saka, won. His wings did not.","Greek writers turned a limited expedition into an attempt to conquer Greece. Its orders were to punish two cities, and it carried out one half. He re-embarked most of his army under attack, losing seven ships of several hundred, and tried for Athens by sea. That he was a Mede in so high a command shows how little the ruling class was closed. A tablet from Persepolis seems to record his travel rations in 494.","Peter Krentz, The Battle of Marathon (2010); David M. Lewis, Datis the Mede, Journal of Hellenic Studies (1980)"],jalal:["At Parwan in 1221 Jalal al-Din had his men fight on foot, with their horses\u2019 reins tied to their belts, against the Mongol charges. He let them wear themselves out over two days, then gave the order to mount, and rode down Shigi Qutuqu\u2019s tired army. It was the one clear defeat of the Mongols in the war. That night two of his own generals quarrelled over a captured horse and took half the army away.","His secretary al-Nasawi, who loved him, and Juvayni, who served the Mongols, both make him a hero, and both show why he failed. After crossing the Indus he spent ten years fighting his fellow Muslims and the Georgians, sacked Tiflis, and did nothing to form a common front. A Kurd killed him in 1231 in a mountain village, for his clothes or for a dead brother. His unpaid soldiers went on to take Jerusalem in 1244.","al-Nasawi, Life of Sultan Jalal al-Din; Peter Jackson, The Mongols and the Islamic World (2017)"],in:["At Haldighati on 18 June 1576 Man Singh commanded Akbar\u2019s army against Rana Pratap of Mewar. The Rana\u2019s first charge out of the pass broke the Mughal advance guard. Man Singh stayed on his elephant in the centre, threw in the reserve under Mihtar Khan, and had it cried out that the Emperor himself was coming. Pratap got away wounded, in the hills he knew, and Akbar was angry that he had.","A Hindu prince led the Muslim emperor\u2019s army against another Hindu, whose own advance guard was led by an Afghan, Hakim Khan Sur. Later nationalism has had trouble with that. Badauni, who took part, asked how to tell friendly Rajputs from hostile ones and was told that it hardly mattered. Man Singh later governed Kabul, Bihar and Bengal, held the highest rank of any noble outside the imperial family, and built the great temple of Govind Dev at Vrindavan.","Jos Gommans, Mughal Warfare (2002); Catherine Asher, The Architecture of Raja Man Singh, in The Powers of Art (1992)"],shivaji:["Shivaji fought from forts, some 300 by the end, on the edges of the Western Ghats. Light horse that lived off the country went out from them and came back before heavy Mughal columns could turn round. In 1659 he met the Bijapuri general Afzal Khan, supposedly for talks, killed him, and had men hidden in the forest fall on his army. In 1664 and again in 1670 he emptied Surat, the richest port of the empire.","He also built a state, with salaried troops, a navy, a revenue survey and a council of eight ministers, and had himself crowned in 1674 by rites revived for the purpose, since his caste was questioned. Persian chronicles call him a bandit. Modern politics has made him the champion of Hindu India; Gordon and Laine note his many Muslim officers and his alliances with Golconda. Laine\u2019s book led to a library in Pune being wrecked in 2004.","Stewart Gordon, The Marathas 1600\u20131818 (1993); James Laine, Shivaji: Hindu King in Islamic India (2003)"],babur:["At Panipat on 21 April 1526 Babur had about 12,000 men and Ibrahim Lodi perhaps 100,000. He put his right against the town, a ditch on his left, and in front 700 carts tied together with rawhide, with gaps for cavalry and screens for the matchlocks. Ibrahim\u2019s army narrowed as it came on and could not use its width. Flying columns rode round to shoot into the back of it.","He calls the cart line the Ottoman way, and his gunners were Ottoman-trained. What beat Ibrahim was the joining of this to the old steppe encirclement. We have it all in his own words: the Baburnama, in Chagatai Turkish, is candid on his drinking, his failures and the melons he missed. He had lost Samarkand three times. India was his fifth attempt and, on his own evidence, he disliked nearly everything in it but the gold and the craftsmen.","Stephen Dale, The Garden of the Eight Paradises (2004); The Baburnama, trans. Wheeler Thackston (1996)"],alauddin:["Alauddin faced some half a dozen Mongol invasions between 1297 and 1306 and beat them all. At Kili in 1299 he went out to meet them, against advice. After he was caught with an unready capital in 1303 he rebuilt the frontier forts and put a standing army of 475,000 horse, by Barani\u2019s count, on fixed cash pay. To make that pay enough to live on, he fixed the price of grain, cloth and slaves in Delhi.","The price controls worked, as even hostile writers admit, by means of state granaries, licensed traders and spies who reported to him daily. Barani, a noble who hated the regime\u2019s contempt for rank, is the main source. He came to the throne by murdering his uncle and father-in-law while embracing him. The story of Padmini and the siege of Chittor comes from a Sufi romance of 1540. His general Malik Kafur raided as far as Madurai.","Peter Jackson, The Delhi Sultanate (1999); Kishori Saran Lal, History of the Khaljis (1950)"],tipu:["Tipu and his father Haidar Ali were the only Indian rulers to force the East India Company to ask for peace, in 1769 and 1784. At Pollilur in 1780 Mysorean rockets set off the British ammunition and a whole brigade was lost. The rockets had iron cases, where others used paper, which held more pressure and gave a range of up to two kilometres. Congreve studied captured ones at Woolwich.","British writers needed a fanatic, and built one out of the forced conversions in Coorg and Malabar, which did happen. Temple grants and a letter of support to the abbot of Sringeri show the other side. Habib and others see a ruler who wanted state trade, silk, a navy and French science, a rare attempt to modernise from above. He was killed in the breach at Seringapatam on 4 May 1799. Wellington, then a colonel, commanded the reserve.","Irfan Habib (ed.), Confronting Colonialism (1999); Kate Brittlebank, Tipu Sultan\u2019s Search for Legitimacy (1997)"],lachit:["The Mughals under Ram Singh had more cavalry, more guns and a better army on land, so Lachit gave them no land to use. Around Guwahati he shut every gap between hills and river with earth walls, and harassed them at night. In March 1671, when they tried the water at Saraighat, he was ill with fever and had himself carried to a boat. He went out with seven others, which brought the wavering fleet back, and the Mughal admiral was shot dead.","The sources are the buranjis, the chronicles that the Ahoms kept in their own language and in Assamese, a tradition of historical writing with few equals in India. The tale of the uncle beheaded over the unfinished wall is told of him with pride. He died a year later. The Mughals never held Assam again for long. Since 1999 the best cadet of India\u2019s defence academy has received a medal in his name.","S. K. Bhuyan, Lachit Barphukan and His Times (1947); Edward Gait, A History of Assam (1906)"],porus:["Porus held the far bank of the Hydaspes in 326 BC with about 200 elephants, which horses will not face. Alexander made noise along the river every night until he was no longer believed, then crossed in a storm some 27 kilometres upstream. Porus turned to meet him in good order, elephants in front at intervals with infantry between. Attacked by horse from both flanks, the animals were driven back on to their own men.","He fought until he was wounded in the shoulder, on the last elephant to leave the field. Asked how he wished to be treated, he answered: like a king. No Indian text mentions him, or Alexander either. His name is a Greek form of Paurava, and his kingdom was one among dozens. Alexander gave it back to him, enlarged, which suggests what the victory had cost. Macedonian troops mutinied three rivers further on.","A. B. Bosworth, Alexander and the East (1996); Arrian, Anabasis V"],muhshah:["Muhammad Shah brought to Karnal in 1739 a camp of perhaps a million people, with an army whose chief nobles were not speaking to each other. The governor of Awadh rode out without orders to save his baggage. The paymaster-general went to help him. The Nizam, the only real soldier there, stayed where he was. Nader\u2019s hidden musketeers destroyed the two who had come.","The nickname Rangila, lover of pleasure, has stuck to him, yet he had got rid of the kingmakers who put him on the throne at seventeen, and he kept it for twenty-nine years. Recent historians see the eighteenth century less as decline than as power moving out to the provinces. His court gave Hindustani music the khyal, and Urdu poetry its first great age. He surrendered the Peacock Throne and the Koh-i-Noor with perfect manners.","Zahir Uddin Malik, The Reign of Muhammad Shah (1977); Michael Axworthy, The Sword of Persia (2006)"],zamorin:["The ruler of Calicut was the greatest lord of the Malabar coast, on the strength of Arab and Mappila merchants who used his free port. In 1504 he marched on Cochin with allies and guns cast by two Milanese deserters. The problem he could not solve was water: his men had to wade a tidal ford under fire, and the floating towers he had built on boats were kept off with long booms.","Calicut had received Vasco da Gama courteously in 1498 and been laughed at for its guest\u2019s poor gifts. Two years later Cabral bombarded it. War on that coast was bound by rules of time, caste and notice given, and the Portuguese kept none of them. The name on his title, Samutiri, means lord of the sea. His successors fought on for a century with the Kunjali admirals, before they ended by helping the Portuguese to kill the last of them.","K. V. Krishna Ayyar, The Zamorins of Calicut (1938); Sanjay Subrahmanyam, The Career and Legend of Vasco da Gama (1997)"],mn:["In 1241 Subutai, who was about sixty-five, ran one campaign across a front of some 800 kilometres. A northern column drew off the Poles and Silesians and beat them at Legnica on 9 April. Two days later at Mohi he had the Hungarian bridge attacked by day with stone-throwers, while he crossed the river lower down by night. He left a gap in the ring, so that they would run, and lost far less killing them on the road.","He was a blacksmith\u2019s son from the Uriankhai forest people and rose by merit in an army where birth counted less than in any other. The Chinese and Persian sources together credit him with 65 battles. Liddell Hart and Soviet theorists of deep operations both claimed him as a forerunner. Why the Mongols left Hungary in 1242 is disputed: the Great Khan\u2019s death, exhausted pasture, and a wet spring traced in tree rings have all been put forward.","Carl Sverdrup, The Mongol Conquests (2017); Denis Sinor, The Mongols in the West, Journal of Asian History (1999)"],genghis:["He broke up the tribes and remade them as an army in units of ten, a hundred and a thousand, each family under a commander who owed it all to him. In 1220 he sent columns against Khwarazm from several sides, and came himself out of the Kyzylkum desert at Bukhara, 400 kilometres behind the front. Feigned flight, drilled in great winter hunts, could go on for days.","The Secret History of the Mongols, written soon after his death for his own family, tells us that he feared dogs and that he killed his half-brother over a fish. Persian figures for the dead at Merv and Nishapur, over a million each, are impossible, though cities and irrigation that had taken centuries to build were lost. Biran and Allsen stress what followed: a network that moved goods, gunpowder, astronomers and probably plague.","Michal Biran, Chinggis Khan (2007); The Secret History of the Mongols, trans. Igor de Rachewiltz (2004)"],jebe:["Between 1220 and 1223 Jebe and Subutai rode with about 20,000 men round the Caspian, over 8,000 kilometres, and fought every people on the way. Before that he had taken the Kara-Khitai empire almost without a battle. Its Buddhist ruler had persecuted Muslims, and Jebe announced that everyone could worship as he pleased. The towns opened their gates and killed the garrisons themselves.","The Secret History says that he had shot an arrow into the neck of Genghis\u2019s horse, in fact it seems of Genghis himself, and when captured admitted it. The name given to him means a kind of arrow. He drops out of the record about 1223. Pow has argued that he was the Mongol commander captured by the Cumans before the Kalka, which would explain the silence of sources that did not like to mention defeats.","Stephen Pow, The Last Campaign and Death of Jebe Noyan, Journal of the Royal Asiatic Society (2017); Peter Jackson, The Mongols and the Islamic World (2017)"],kublai:["Xiangyang held the way into southern China for five years. Kublai had blockaded it, built a river fleet of thousands of boats, and still could not break the walls. He wrote to his nephew in Iran for engineers. Ismail and Ala al-Din came in 1272 and built counterweight trebuchets that threw stones of some 90 kilograms. The first shot brought down a tower, and the city gave up within weeks.","He won China by becoming Chinese enough for the purpose: a dynasty name, a capital at Beijing, the grain canal. He kept the civil service examinations suspended and ranked his subjects by origin, though how strictly has been questioned. The two fleets sent against Japan were lost; a wreck found off Takashima shows hasty river-boat construction. Rossabi ties his later failures to grief, drink and debt.","Morris Rossabi, Khubilai Khan (1988); Randall Sasaki, The Origins of the Lost Fleet of the Mongol Empire (2015)"],hulagu:["Hulagu\u2019s march in the 1250s was prepared like a building project: grazing reserved along the whole route, bridges repaired, and a thousand Chinese crews for siege engines. He took the hill castles of the Nizari Ismailis one by one, mostly by getting their imam to order them to yield. At Baghdad in 1258 he broke the dykes behind the caliph\u2019s army, then opened a breach in the eastern wall within six days.","The sack went on for a week or more. Juvayni, his official, saved some of the Ismaili library at Alamut and burned the rest. Whether the fall of Baghdad ended a golden age is doubted now, since the city was poor already, and Maragha, which he endowed for al-Tusi, produced the astronomy that Copernicus\u2019s models resemble. His cousin Berke of the Golden Horde, a Muslim, went to war with him, which ended the Mongol empire as one power.","George Lane, Early Mongol Rule in Thirteenth-Century Iran (2003); Peter Jackson, The Mongols and the Islamic World (2017)"],baiju:["Baiju took over the army in the Caucasus about 1242 and attacked Anatolia the next year. At K\xF6se Da\u011F he sent the contingents of his Georgian and Armenian vassals into the first clash, pretended to give way, and turned on the Seljuk vanguard when it was strung out. The Sultan\u2019s main body broke that night without being attacked. Sivas paid for its safety, and Kayseri was taken by storm.","The friar Ascelin, who reached his camp in 1247 and would not bow, left an account of how close he came to being skinned. The letter that Baiju sent to the Pope tells him to come in person and submit. He later led the right wing at the siege of Baghdad. Hulagu is said to have had him killed soon afterwards; he had been too long his own master in Iran.","Peter Jackson, The Mongols and the West (2005); Simon de Saint-Quentin, Histoire des Tartares"],kitbuqa:["Kitbuqa had taken the Ismaili castles and Damascus for Hulagu. In the spring of 1260 Hulagu withdrew with most of the army, because the Great Khan was dead, or because the grass was finished. Kitbuqa stayed in Syria with perhaps 10,000 men. At Ain Jalut he attacked as soon as he saw the Mamluk vanguard, which was what it was there for, and when the trap closed he refused to leave.","Rashid al-Din gives him a last speech: a man should die on the battlefield, and the Khan will not miss one army. It was written for the descendants of his own master. He was a Nestorian Christian, and Armenian writers hoped for a great alliance with the Franks. The lords of Acre chose neutrality and let the Mamluks pass, after his men had sacked Sidon in reply to a raid by its own lord.","Reuven Amitai-Preiss, Mongols and Mamluks (1995); Peter Jackson, The Crisis in the Holy Land in 1260, English Historical Review (1980)"],qutuqu:["Shigi Qutuqu was sent after Jalal al-Din in 1221 with about 30,000 men. At Parwan the ground was narrow and cut by gullies, which took away his room to manoeuvre. On the second day he put felt dummies on the spare horses to make it seem that help had come. The Khwarazmians wavered and held, and when he finally drew back they mounted and rode over him.","Genghis is reported to have said only that he had been used to winning, and had now learned that fortune is hard. He went over the field himself to show him where he had gone wrong. Qutuqu\u2019s importance lay elsewhere. As chief judge from 1206 he kept the Blue Register of decisions and lands, and in the 1230s he ran the census of north China. Some have thought him the author of the Secret History.","Paul Ratchnevsky, in Igor de Rachewiltz (ed.), In the Service of the Khan (1993); The Secret History of the Mongols"],esen:["In 1449 Esen, chief of the Oirats, attacked the Ming frontier in four places in answer to a cut in the price paid for his horses. When the young emperor marched out with a huge army and turned back in confusion, Esen\u2019s riders destroyed its rearguard, held the river south of Tumu, and waited for thirst. On 1 September they offered talks, the Chinese moved towards the water, and they charged.","He had not expected to capture an emperor and did not know what to do with one. At Beijing the minister Yu Qian enthroned a brother and manned the walls with guns, which took away the hostage\u2019s value. Waldron argues that the Ming turned to wall-building because of this defeat and the quarrels after it. Esen then took the title of Great Khan, which only the line of Genghis could bear, and his own people killed him.","Arthur Waldron, The Great Wall of China (1990); Frederick Mote, The T\u2019u-mu Incident of 1449, in Chinese Ways in Warfare (1974)"],qutlugh:["Qutlugh Khwaja came from Ghazni in 1299 with, according to Barani, 200,000 horsemen, and marched straight on Delhi without plundering on the way, a sign that he meant to stay. At Kili his left was broken by Zafar Khan, who chased it for miles and was cut off by an ambush and killed. Both armies faced each other for two more days. Then the Mongols withdrew.","Indian writers say that for years afterwards Mongols asked a horse that would not drink whether it had seen Zafar Khan. He had been wounded, and died on the way back. The Chagatai khanate was at the same moment fighting the Great Khan in the east, and India was the one direction in which it could grow. Jackson connects the pressure on Delhi to that struggle and its end to the peace of 1304.","Peter Jackson, The Delhi Sultanate (1999); Michal Biran, Qaidu and the Rise of the Independent Mongol State (1997)"],hongdagu:["Hong Dagu belonged to a Korean family that had gone over to the Mongols a generation earlier. In 1274 he had been charged with building 900 ships in Korea in about six months, which he did with forced labour. At Hakata Bay his troops landed with explosive shells and massed arrows, against warriors who expected to call out a man of their own rank.","Korean chronicles remember him as a traitor who stripped the country. The popular picture of a storm that saved Japan is being revised. Conlan, working from warriors\u2019 own petitions for reward and from the scrolls of Takezaki Suenaga, argues that the defenders held their own and that the first fleet simply withdrew. He came again in 1281, and was among the commanders who left most of the army on the beaches.","Thomas Conlan, In Little Need of Divine Intervention (2001); William Henthorn, Korea: The Mongol Invasions (1963)"],cn:["Liu Ting was known across the Ming armies for strength and for a heavy glaive. His real trade was mountain war in the southwest and multi-ethnic troops, whom he led himself. At Bozhou in 1600 he forced the pass at Loushan on foot, and broke the strongest column of the rebel Yang Yinglong. In Korea in 1598 he was sent against the castle at Suncheon and sat before it, perhaps bribed.","In 1619 he was given the worst of four columns against Nurhaci, through deep forest with poor supplies, and a timetable that could not be kept. The other three had been destroyed before he knew. A messenger with false Ming credentials urged him to hurry into the trap. Swope uses his career to question the clich\xE9 of a late Ming army that could not fight: until Sarhu it had a fine record.","Kenneth Swope, The Military Collapse of China\u2019s Ming Dynasty (2014); Kenneth Swope, A Dragon\u2019s Head and a Serpent\u2019s Tail (2009)"],suntzu:["The thirteen chapters argue that battle is what happens when strategy has failed. Victory comes from knowledge that the other side lacks, from shih, the stored force of position, and from being formless, so that the enemy cannot prepare. The best course is to attack his plans, then his alliances, then his army; walled cities come last. The book closes with five kinds of spy, and calls them the treasure of a ruler.","Sima Qian gives him a life in Wu about 500 BC, with the tale of the palace women drilled and two of them beheaded. The Zuozhuan, which covers those years in detail, never mentions him. Mass armies, crossbows and professional generals in the text point to the fourth century BC. Bamboo strips found at Yinqueshan in 1972 proved that it is older than sceptics thought, and that Sun Bin was another man. Most scholars now think of a tradition, not one author.","Roger Ames, Sun-Tzu: The Art of Warfare (1993); Ralph Sawyer, The Seven Military Classics of Ancient China (1993)"],qijiguang:["Qi Jiguang found that Ming garrison soldiers ran away from pirates with good swords. In 1559 he recruited miners and farmers from Yiwu, and built the mandarin duck squad: two shields, two men with branching bamboo to tangle a blade, four long spears, two to guard them, a leader and a cook. If the leader died, the whole squad was punished. At Taizhou in 1561 it won nine fights in a row with losses in the dozens.","His New Treatise on Military Efficiency is exact down to songs and the punishment for dropping a pot. Ray Huang made him the emblem of a dynasty in which a good general could work only by flattering and bribing the right minister: when Zhang Juzheng fell, so did he. Andrade gives a brighter reading, in which his volley fire and drill belong to a worldwide military revolution. Most of the pirates, called Japanese, were Chinese.","Ray Huang, 1587, A Year of No Significance (1981); Tonio Andrade, The Gunpowder Age (2016)"],yuefei:["Yue Fei had risen from the ranks. At Yancheng in 1140 the Jurchen sent in armoured horsemen riding three abreast. He told his foot to keep their heads down and cut at the horses\u2019 legs with long blades. His army was famous for paying for what it used, and a soldier who took a hank of hemp to tie up hay was beheaded. He believed that plans win before battle, and had guerrilla bands working behind the enemy\u2019s lines.","He was recalled, by tradition with twelve gold tablets in one day, and killed in prison in 1142 on a charge that his accuser could only call \u201Cperhaps so\u201D. Nearly all we know comes from a collection made by his grandson. Hellmut Wilhelm and James Liu point out that he had a private army at a time when the court feared exactly that. Statues of the minister Qin Hui and his wife kneel at his tomb, and were spat on for centuries. The words tattooed on his back are in no early source as we tell them.","James T. C. Liu, China Turning Inward (1988); Hellmut Wilhelm, From Myth to Myth: The Case of Y\xFCeh Fei\u2019s Biography, in Confucian Personalities (1962)"],hanxin:["At Jingxing in 204 BC Han Xin drew up his main force with a river behind it, against every rule, so that raw troops could not run. The army of Zhao laughed and came out to finish them. Two thousand riders who had hidden in the night went into the empty fort and put up red Han flags. At the Wei River the next winter he had dammed the stream with sandbags, and let it go when half the enemy were across.","Asked about it, he quoted Sun Tzu: throw them into deadly ground and they will live. He had joined both sides in the civil war as a nobody, and had once crawled between a bully\u2019s legs in the street to avoid a pointless fight. Sima Qian\u2019s biography is a tragedy. He refuses advice to make himself a third power, out of gratitude, is demoted, and dies by the empress\u2019s order in 196. Whether there really was a plot is left for the reader to feel.","Sima Qian, Records of the Grand Historian, trans. Burton Watson (1993); Ralph Sawyer, Ancient Chinese Warfare (2011)"],huoqubing:["In 121 BC Huo Qubing, then nineteen, rode over a thousand li beyond the Yanzhi mountains in six days with 10,000 light horse and no supply train, living on what he captured. A second campaign that summer detached a whole Xiongnu kingdom, and opened the Gansu corridor and the road to Central Asia. In 119 he crossed the Gobi and made a sacrifice at Mount Langjuxu, which later generals dreamed of matching.","The emperor once wanted him to study Sun Tzu, and he replied that what mattered was how one handled the present case. Sima Qian, no admirer, notes that carts of fine meat rotted in his camp while soldiers went hungry, and gives him the best troops as the emperor\u2019s favourite. The campaigns cost perhaps 100,000 horses and emptied the treasury. The stone horse standing over a fallen enemy at his tomb is the earliest large sculpture of its kind in China.","Nicola Di Cosmo, Ancient China and Its Enemies (2002); Chun-shu Chang, The Rise of the Chinese Empire (2007)"],yingzong:["The Zhengtong Emperor was twenty-one and had never seen war. In August 1449 the eunuch Wang Zhen, his tutor since childhood, persuaded him to lead half a million men, on paper, against the Oirats, after two days of preparation. They marched for two weeks in heavy rain past fields of unburied dead and turned round without fighting. Wang then changed the road home so that the troops should not trample his own estates.","At Tumu there was no water, and the army fell apart when it moved. The emperor is said to have sat down on the ground amid the arrows. He got on well enough with his captors to be sent back in 1450, and was locked up by the brother who had replaced him. In 1457 he retook the throne in a dawn coup and had Yu Qian, who had saved Beijing, executed. On his deathbed he ended the custom of sacrificing palace women.","Frederick Mote, The T\u2019u-mu Incident of 1449, in Chinese Ways in Warfare (1974); Philip de Heer, The Care-Taker Emperor (1986)"],lirusong:["Li Rusong retook Pyongyang on 8 January 1593 in one day, with heavy cannon that the Japanese could not answer, and left one gate open so that the garrison would leave. Three weeks later, told that Seoul was empty, he rode ahead with a few thousand horse and no guns. At Byeokjegwan he ran into the main Japanese army in a muddy valley between rice fields, where swords and muskets had the advantage of sabres.","He had a horse shot under him and was saved by an officer who died doing it. Both sides claimed the day. Japanese accounts inflate it to cover the retreat from Seoul that came three months later, when his raiders had burned their rice at Yongsan. He was the son of Li Chengliang, warlord of Liaodong, of a family that had come from Korea. He was killed in an ambush by Mongols in 1598.","Kenneth Swope, A Dragon\u2019s Head and a Serpent\u2019s Tail (2009); Samuel Hawley, The Imjin War (2005)"],de:["At Bicocca in April 1522 Frundsberg\u2019s Landsknechts stood behind a sunken road and a rampart, with four ranks of arquebusiers kneeling in front. The Swiss, who had not been paid, attacked because they demanded a battle, and lost 3,000 men in half an hour. Three years later at Pavia he came through a breach in the park wall at night. His pikes, with Spanish shot, cut the French army into pieces, and Francis I was taken.","He treated his mercenaries as a community with its own courts and elected officers, and called them his dear sons. That was also its weakness. In March 1527, unpaid and hungry near Bologna, they lowered their pikes at him when he tried to speak. He sat down on a drum with a stroke, and the army went on without him to sack Rome. He had met Luther at Worms, and by tradition told him that he was taking a harder path than any soldier.","Reinhard Baumann, Georg von Frundsberg (1984); Michael Mallett and Christine Shaw, The Italian Wars 1494\u20131559 (2012)"],arminius:["Arminius had served Rome and knew what a column looked like when it was not expecting a fight. In September of AD 9 he brought word of a small revolt that drew Varus off the military road, with three legions, families and wagons, into forest and bog. The attack went on for about three days, in rain. At Kalkriese a wall of turf was found along the edge of a wooded hill, just where the path narrows between it and a marsh.","That site, dug since 1987, has given thousands of finds and pits of bones buried some years after death, and most scholars accept it, while a few connect it with Germanicus\u2019s campaign of AD 15. Germanicus did come back, beat Arminius twice and recovered two eagles; Tiberius then decided that the land was not worth it. Nineteenth-century Germany made him Hermann, first of the nation. He was killed by his kin in AD 21 for wanting to be king.","Peter Wells, The Battle That Stopped Rome (2003); Tacitus, Annals I\u2013II"],frederick:["At Leuthen on 5 December 1757 Frederick had some 35,000 men and the Austrians 65,000, on ground that he knew from manoeuvres. He made a show at their right, which drew their reserves, then marched his columns south behind a line of low hills. They wheeled into line opposite the other end, and advanced in echelon, each battalion fifty paces behind the last. The Austrians had to turn an army round by ninety degrees in the smoke.","He called it the masterpiece of movement, and it depended on drill that took recruits a year. It also rarely worked: of his later battles, Kolin was lost and Zorndorf and Torgau were butchery. He had started it all by seizing Silesia in 1740, because, he wrote, he was young and wanted his name in the papers. Blanning brings out the flute, the French verse and his love for men. In 1762 Prussia was saved from ruin by the death of the Tsarina.","Tim Blanning, Frederick the Great: King of Prussia (2015); Dennis Showalter, Frederick the Great: A Military History (2012)"],blucher:["Bl\xFCcher had one plan and the character for it. In the autumn of 1813 he crossed the Elbe and refused to go where Napoleon wanted him. At Leipzig he stormed M\xF6ckern. In June 1815 he was ridden over by cavalry at Ligny and still gave Wellington his word. On 18 June his leading corps came in on Napoleon\u2019s right from half past four, over mud tracks, and drew off the reserve that might have broken the British centre.","Gneisenau, his chief of staff, did the thinking, and the pairing of a fighter with a planner became the Prussian system. Bl\xFCcher said that he would be made a doctor and Gneisenau should be made the apothecary. Who won Waterloo has been argued ever since; Hofschr\xF6er\u2019s claim that Wellington deceived his ally started a fierce dispute. He had spells of delusion, and once told Wellington that he was pregnant with an elephant.","Michael Leggiere, Bl\xFCcher: Scourge of Napoleon (2014); Peter Hofschr\xF6er, 1815: The Waterloo Campaign (1998\u201399)"],wallenstein:["In 1625 Wallenstein offered the emperor an army at no cost to the treasury. It would live by contributions, regular taxes collected by force wherever it stood, and its colonels lent the money to raise their regiments. His duchy of Friedland turned out bread, boots and powder in quantity. At the Alte Veste in 1632 he would not attack Gustavus Adolphus. He dug in on a wooded ridge, and let the Swedish army starve and break against it.","The system worked, and it ruined Germany; Wilson puts the war\u2019s population loss at about a fifth. By 1634 he was negotiating with everybody, and had his officers sign an oath to himself. Whether it was treason, peacemaking, or a sick man\u2019s drift is the great question: Schiller wrote three plays about it. An English captain killed him in his nightshirt at Eger. The emperor had signed a secret order, and paid for masses for his soul.","Geoff Mortimer, Wallenstein (2010); Peter H. Wilson, Europe\u2019s Tragedy (2009)"],saxony:["In April 1547 John Frederick thought that the Elbe was between him and Charles V. Spanish soldiers swam over in the mist with swords in their teeth and took his boat bridge, and a farmer showed the cavalry a ford. He was at Sunday service and would not leave it. His army was caught strung out on the road by the heath of Lochau, and broke in the evening.","He fought in person, too heavy for most horses, and was cut across the left cheek. Titian painted Charles as the victor, and painted him too as a prisoner with the scar showing. He was condemned to death, signed away the electorate to his cousin Maurice, and played chess while the sentence was read. His refusal to change his faith in five years of captivity did more for Lutheranism than his army had done. He founded the school that became the university of Jena.","Thomas Brady, German Histories in the Age of Reformations (2009); Gabriele Haug-Moritz, Der Schmalkaldische Bund (2002)"],hermann:["Bishop Hermann brought the men of his own see, Danish vassals from Estonia, local levies and a small party of knights of the Teutonic Order\u2019s Livonian branch to the lake in April 1242. The heavy horse, perhaps a few hundred, went straight at the Novgorod line in a wedge. Then both wings closed in, and the Livonian Rhymed Chronicle says that some of Dorpat\u2019s men left early, which saved their lives.","The attack on Pskov and Novgorod had begun as an affair of the bishop and of a Russian prince in exile, and not as a grand crusade of the Order, though Soviet film made it one. He was a brother of Albert of Riga, who had created the Livonian church state with ships full of crusaders who came each spring. After the defeat Dorpat gave up its gains, and the frontier stood at the lake for centuries.","Eric Christiansen, The Northern Crusades (1980); William Urban, The Livonian Crusade (1981)"],otto4:["Otto caught up with the French at Bouvines on Sunday 27 July 1214, while they were crossing a bridge. He had expected to find them in two halves, and they turned round faster than he could deploy. His infantry reached Philip and pulled him from his saddle with hooks. Then the French knights got to Otto; a dagger that was meant for him killed his horse, and he left the field on a third one.","Duby used the battle to show how a society thought about war, money and the judgement of heaven. Otto\u2019s allies, paid by King John of England, were to have squeezed Philip between two fronts. The defeat cost John his barons\u2019 patience, and led within a year to Magna Carta. Otto had been crowned by Innocent III and then excommunicated by him. Frederick II took his place. He died in 1218, asking priests to beat him with rods.","Georges Duby, The Legend of Bouvines (1990); John France, Western Warfare in the Age of the Crusades (1999)"],montecuccoli:["Montecuccoli had been three years a prisoner of the Swedes and had spent them in a library. At Saint Gotthard on 1 August 1664 he let about a third of the Ottoman army cross the R\xE1ba, then had French, German and imperial commanders, who could not agree who was first, attack together in one line with their flanks forward. Thousands drowned.","His Aphorisms, first printed in 1704, treat war as a science with laws: numbers, order, supply. The remark about money, money, money is an old one that he quoted. He thought light horse, fortified lines and patience the way to fight the Ottomans, against Hungarian nobles like Zr\xEDnyi who wanted a war of liberation and called him a coward. His last campaign, against Turenne in 1675, was admired by everyone who wrote on the subject for a century.","Gunther Rothenberg, in Peter Paret (ed.), Makers of Modern Strategy (1986); Thomas Barker, The Military Intellectual and Battle (1975)"],sebastian:["Sebastian landed at Asilah in July 1578 with about 17,000 men: Portuguese levies, Germans, Castilians, and Italians bound for Ireland. He could have gone to Larache by sea. He chose to march inland with a few days\u2019 bread and a great train of wagons and servants. On 4 August, with the river behind him, his vanguard of infantry broke through the first Moroccan line and was called back just as it was winning. After that the horns of the crescent closed.","Philip II, his uncle, had told him not to lead it in person. Portuguese historians have argued over whether he was a fanatic or had a strategic case, since an Ottoman client at Larache would have threatened Iberia. He was seen alive late in the day, and a body was identified by prisoners. Four impostors came forward. Sebastianism, the faith in his return, was carried to Brazil and shaped the verse of Pessoa.","E. W. Bovill, The Battle of Alcazar (1952); Lucette Valensi, Fables de la m\xE9moire (1992)"],ishaq:["Ishaq II had held the throne for barely three years after a civil war that had killed much of the western army. He knew the Moroccans were coming and ordered the wells along the desert road filled in, but the messengers were caught or too late. At Tondibi he drove a thousand cattle at the musketeers as a screen. They turned and ran back into his own lines.","The Songhai chronicles, the Tarikh al-Sudan and the Tarikh al-Fattash, were written in Timbuktu by families that had suffered from the occupation. They blame divine punishment for luxury as much as gunpowder. He offered 100,000 pieces of gold and a thousand slaves for peace. His soldiers deposed him for that, and he was killed among the Gurma to whom he fled. Resistance went on in Dendi for a generation.","John Hunwick, Timbuktu and the Songhay Empire (1999); Michael Gomez, African Dominion (2018)"],alfonso:["Alfonso VI had ruled by parias, tribute taken from Muslim kings in return for not attacking them. It gave him gold without the cost of conquest, until he took Toledo in 1085 and the emirs saw where it led. At Zallaqa the following year his vanguard drove the Andalusis back nearly to Badajoz. The fight had moved several miles from the camp by the time that Yusuf took it, and he had no second line.","He rode away at night with a lance wound in the thigh and about five hundred men. Toledo held, which mattered more in the end than the battle. He called himself emperor of the two religions, married a woman from the royal house of Seville or took her as a concubine, and brought in Cluny and the Roman rite. His only son was killed fighting the Almoravids at Ucl\xE9s in 1108, a year before he died.","Bernard Reilly, The Kingdom of Le\xF3n-Castilla under King Alfonso VI (1988); Simon Barton, Conquerors, Brides, and Concubines (2015)"],hasan:["Hasan Pasha marched from Tlemcen on Fez early in 1558, months after his agents had killed the Saadi sultan and sent the head to Istanbul. Reports differ on the battle at the Wadi al-Laban. What decided him was news from Oran that a Spanish force under the Count of Alcaudete might cut him off. He took his men back by sea from the coast. That August he trapped the Count at Mostaganem and destroyed 12,000 Spaniards.","He was the son of Hayreddin Barbarossa and of a woman of Algiers, and he tried to rest Ottoman rule on Kabyle allies, and married into the house of Kuku. The janissaries hated it, and once sent him to Istanbul in irons. Hess sees the line that was fixed in these years, which is still the border of Morocco, as the limit at which Ottoman supply ran out.","Andrew Hess, The Forgotten Frontier (1978); Jamil Abun-Nasr, A History of the Maghrib in the Islamic Period (1987)"],muh4:["Sidi Muhammad was sent by his father with perhaps 30,000 horsemen, mostly tribal levies, to face the French on the Isly in August 1844. He camped in the open and was attacked early in the morning. His cavalry charged many times with great courage against squares that it could not break. His guns were badly served, and his tent and parasol were taken and hung in Paris.","He drew the lesson at once. In 1845 he began Morocco\u2019s first European-style regiment, the askar nizami, with Tunisian and renegade instructors, translated works on geometry, and a school of engineering at Fez. Defeat by Spain at Tetuan in 1860 came before it was ready, and the indemnity took half of the customs revenue. Rollman and Simou place him among the reforming rulers of his age, with the same dilemma: reform cost money that only foreigners would lend.","Bahija Simou, Les r\xE9formes militaires au Maroc (1995); Susan Gilson Miller, A History of Modern Morocco (2013)"],melo:["Melo had won at Honnecourt the year before, and was besieging Rocroi in May 1643 when Enghien\u2019s army came through the woods. He could have fought it at the defile. He let it deploy, in the hope of a complete victory, and waited for a column under Beck that was some hours away. He also left a line of musketeers in a wood where they were found and killed before dawn.","He was a Portuguese nobleman who stayed loyal to the Spanish crown when his country broke away in 1640, and a diplomat more than a soldier. In the crisis he joined an Italian tercio and was nearly taken; his baton was. His report plays down the disaster and blames the cavalry. Spanish historians now point out that within months he had an army in the field again, which a mortal blow would not have allowed.","St\xE9phane Thion, Rocroi 1643 (2013); Fernando Gonz\xE1lez de Le\xF3n, The Road to Rocroi (2009)"],antonio:["In August 1580 Antonio had about 8,500 men to hold the bridge and mills at Alc\xE2ntara, outside Lisbon. Many were shopkeepers, friars and freed slaves who had been given weapons that week. They beat off two attacks on the bridge. Alba had meant those to hold them while his son took the cavalry across higher up, and it was over by mid-morning.","He was an illegitimate grandson of King Manuel, possibly with a mother of Jewish descent, and had been captured with Sebastian at Ksar el-Kebir and ransomed as a poor priest. The nobles and bishops preferred Philip II, whose silver was paying for their own ransoms. The towns acclaimed Antonio. He held out in the Azores until 1583 with French help, came back with Drake in 1589 to find nobody would rise, and died in Paris, selling his jewels.","Geoffrey Parker, Imprudent King (2014); J. H. Elliott, Imperial Spain (1963)"],mat:["At Otumba on 7 July 1520 a large army from the cities of the lake caught the Spaniards on an open plain, a week after the flight from Tenochtitlan. It surrounded them. But Mesoamerican war aimed at wearing down and capturing, and followed signals from the standards on the captains\u2019 backs. Cort\xE9s picked out the one with the tall net of gold and rode at him with five horsemen.","The Cihuacoatl was the second office in the state, in charge of justice and supply, and its title was that of a goddess. Spanish accounts have the whole army stop when he died. Hassig doubts that an army from so many cities had one commander, and notes that only a part of the Mexica forces were there, in the farming season. Tlaxcala received the survivors. Had it turned on them, the war would have been over.","Ross Hassig, Mexico and the Spanish Conquest (2006); Bernal D\xEDaz del Castillo, The True History of the Conquest of New Spain"],henry2:["At N\xE1jera on 3 April 1367 Henry left a strong position behind a river to meet the English and Gascons on open ground, against the advice of du Guesclin, who knew them. His French vanguard fought well. His light horsemen, armed with javelins for the war against Granada, came under arrows and left. He rallied his men three times and then rode for Aragon.","Two years later he had his half-brother Pedro lured to his tent at Montiel, where the two fought with daggers, and a French knight is said to have tipped the balance. He made Pedro the Cruel out of the king, and himself a liberator, and his court chronicler Ayala wrote the version that lasted. He had whipped up hatred of Jews for his cause. He paid his backers with so much crown land that Castile was governed by great families for a century.","Clara Estow, Pedro the Cruel of Castile (1995); L. J. Andrew Villalon and Donald Kagay, To Win and Lose a Medieval Battle: N\xE1jera (2017)"],edward3:["Edward led his army across northern France in 1346 in burning columns, and then waited for Philip VI at Cr\xE9cy on a slope of his own choosing, dismounted, with archers on the wings. Italian crossbowmen came on first without their shields and were ridden over by their own side. The French knights charged, by one count, fifteen times until after midnight. He watched from a windmill and sent his son no help.","Delbr\xFCck thought such raids mere plunder. Rogers has argued since 1994 that they were a strategy for forcing battle, by making a king who would not defend his people look worthless. Others keep to the older view that he was trying to get home through Flanders. He ran his own propaganda, paid his captains by contract and founded the Garter. He outlived it all: plague, debts, the loss of most that he had won, and his own mind.","W. Mark Ormrod, Edward III (2011); Clifford Rogers, War Cruel and Sharp (2000)"],philip6:["Philip had done sound things in August 1346: he held the Seine bridges and almost trapped the English against the Somme. Late on the 26th his army came up with them at Cr\xE9cy, strung out along the road and with its shields still in the wagons. His scouts advised waiting for morning and he agreed. The order reached the front, and those behind kept pushing, because nobody would be seen to go back.","Sumption shows that his trouble was fiscal and constitutional: he had to ask each province for money every time, and could not order great lords as Edward could. His own title was open to question, since he was only the nephew of a king, and that made him sensitive on honour. He also founded the gabelle, bought Dauphin\xE9 for the crown, and held on for a year to save Calais. The Black Death came to France in his reign and killed his queen.","Jonathan Sumption, Trial by Battle (1990); Andrew Ayton and Philip Preston, The Battle of Cr\xE9cy, 1346 (2005)"],edward2:["Edward brought about 14,000 men to Bannockburn in June 1314, perhaps twice the number of Bruce. On the first evening he moved them across the burn into low wet ground between streams, to water the horses. In the morning there was no space to deploy. The earls of Gloucester and Hereford had quarrelled over who should command the vanguard, and Gloucester charged alone and was killed. The archers stood at the back.","He fought in person and did not wish to leave, and had to be led off by the bridle. Then Stirling would not let him in. Phillips argues that his reputation was written after the fact, by those who deposed him. Yet he had lost, over his favourites Gaveston and Despenser, the barons\u2019 trust without which the army could not work. He was made to abdicate in 1327 and died at Berkeley, presumably murdered. The red-hot poker is a rumour of later decades.","Seymour Phillips, Edward II (2010); Michael Brown, Bannockburn (2008)"],stewart:["Alexander of Dundonald commanded the local Scottish force at Largs in October 1263. He had perhaps 500 knights and a good many foot. The storm had driven several Norwegian ships ashore, and he attacked those who came to save the cargo. He pushed an outpost off a mound and down to the beach. The Norwegians got a counter-attack together and held until boats took them off.","He and the King had won the campaign before it, by negotiating through a summer. Ships had to go home before winter, and the King knew that. The saga is the nearest source and the Scottish chronicles wrote it up later; the monument at Largs, a tower of 1912, follows those. His family had come from Brittany as stewards, and his great-grandson took the crown as Robert II, the first of the Stewart kings.","Richard Oram, Alexander II (2012); Edward J. Cowan, Norwegian Sunset, Scottish Dawn, in Scotland in the Reign of Alexander III (1990)"],flamininus:["Flamininus met Philip V in mist on the ridge of Cynoscephalae in 197 BC without having planned to. His left was driven back down the slope by the half of the phalanx that had formed. He rode to his right and sent elephants against the other half, which was still climbing in column. A tribune on that side then saw the chance to turn round and take the winning phalanx from behind.","The next year at the Isthmian Games he had it announced that the Greeks were free, and the shout was said to have brought down birds. He spoke Greek, wrote Greek verse, and was given divine honours. Walbank and Eckstein differ on whether he was sincere or cynical; freedom meant owing Rome a debt. He had been consul before he was thirty. In 183 he was sent to Bithynia to ask for the aged Hannibal, who took poison.","Arthur Eckstein, Rome Enters the Greek East (2008); Plutarch, Life of Flamininus"],crassus:["Crassus crossed the Euphrates in 53 BC with seven legions and turned down the king of Armenia\u2019s offer of a mountain road where horsemen could not work. On the plain at Carrhae he changed his line into a hollow square, which could neither be turned nor do anything. He had few cavalry and sent most of them off under his son. That night he left 4,000 wounded and fell back.","He was killed in a scuffle at a parley. The molten gold poured down his throat comes from Dio, as a rumour. He had put down Spartacus and had paid for half of the careers in Rome, Caesar\u2019s included, and wanted a triumph of his own to stand beside his partners. Plutarch writes him as a lesson in greed. Modern work notes that a war with Parthia had support, and that one of its causes was the civil war that Parthia was having.","Gareth Sampson, The Defeat of Rome (2008); Allen Mason Ward, Marcus Crassus and the Late Roman Republic (1977)"],varus:["Varus was on his way from the Weser to winter quarters in AD 9 when he turned aside on his trusted ally\u2019s word. He had about 15,000 soldiers, and as many civilians and animals, on a track in the woods. He had been warned the night before, by Arminius\u2019s own father-in-law, that it was a trap. On the third day, wounded and with the line gone, he fell on his sword. His officers did the same.","Velleius, who knew him, says that he came poor to rich Syria and left a poor province rich. He had in fact put down a revolt there quickly and hard, and was no fool. Germany was being treated as a province, with courts and markets, and the forum and stone buildings found at Waldgirmes show that this was not a fantasy. He was married into the emperor\u2019s family. Augustus is said to have beaten his head against a door and called to him for the legions.","Peter Wells, The Battle That Stopped Rome (2003); Adrian Murdoch, Rome\u2019s Greatest Defeat (2006)"],agricola:["At Mons Graupius in AD 83 or 84 Agricola put 8,000 auxiliary infantry in front and kept the legions behind, unused. Winning without the loss of Roman blood, Tacitus says, would add to the glory. Batavians and Tungrians went up the slope with short swords and shield bosses against men with long blades and no room. Four squadrons held back behind the line met those who tried to come round it.","Almost everything comes from the life that his son-in-law wrote as an act of piety. It gives 10,000 enemy dead to 360. Tree rings at Carlisle have since shown a Roman fort from the winter of 72 to 73, before he was governor, so that some of his conquests belong to his predecessors. Where the battle took place is unknown; Bennachie is one candidate of some thirty. He was recalled, and the north was given up within three years.","Duncan Campbell, Mons Graupius AD 83 (2010); Tacitus, Agricola"],calgacus:["The man who led the Caledonians brought together peoples with no common ruler, more than 30,000 by the Roman count, and kept out of a battle for six seasons. Night attacks on single camps nearly destroyed the Ninth Legion. At Mons Graupius he held a hill, front ranks on the level and the rest rising behind, with chariots in the space between. He was beaten when he tried to use his numbers to go round.","His name means something like the swordsman. Tacitus gives him the best lines in the book: they plunder, butcher and steal and call it empire, and where they make a desert they call it peace. They are the work of a Roman senator, writing about the Rome of Domitian, and nobody else could have recorded them. Whether the man existed cannot be shown. Two thirds of the army, Tacitus admits, got away into the hills.","James Fraser, From Caledonia to Pictland (2009); Tacitus, Agricola 29\u201332"],paulinus:["Paulinus was on Anglesey, destroying the sacred groves of the Druids, when Boudica\u2019s revolt broke out. He rode ahead to London, saw that it could not be held, and left it to burn. Then he picked a narrow front with a wood behind him, for about 10,000 men. The Britons had ranged their wagons, with their families in them, across the back of the field. His wedge drove them into it.","Tacitus reports nearly 80,000 British dead for 400 Romans, which nobody believes. He had been the first Roman general to cross the Atlas mountains, in Mauretania about AD 42, and described it. His reprisals after the revolt were so savage that the new procurator, the provincial Classicianus, wrote to Rome to have him removed. He was, on the pretext of some lost ships. Classicianus\u2019s tombstone is in the British Museum.","Graham Webster, Boudica (1978); Tacitus, Annals XIV"],boudica:["In AD 60 or 61, with the governor three hundred miles away, Boudica took Colchester, a town of retired soldiers without a wall, then destroyed a legion\u2019s infantry sent to help it. London and St Albans followed. A layer of burned red clay up to half a metre thick still lies under all three. Her army grew on success and plunder, and could not be drilled, fed for long, or turned away from a battle.","The cause lay in confiscation: her husband had left half his kingdom to the emperor to protect the rest, and officials took it all. Seneca is said to have called in huge loans at the same moment. Tacitus and Dio give her speeches that debate Roman values. Her death is poison in one and illness in the other. She was forgotten until the Renaissance, and then served Elizabeth, Victoria and the suffragettes in turn.","Richard Hingley and Christina Unwin, Boudica: Iron Age Warrior Queen (2005); Tacitus, Annals XIV"],vercingetorix:["Vercingetorix saw that he could not beat legions in the field and could starve them. In 52 BC he had twenty towns of the Bituriges burned in a day. They begged him to spare Avaricum, the finest, and it cost him 40,000 people when Caesar took it. At Gergovia he beat an assault. At Alesia he let himself be shut in, sent his cavalry out to fetch the whole of Gaul, and came within an hour of breaking through.","Caesar is his only real biographer and had good reason to make him great. He had served with Caesar once, as a young noble, and his own uncle threw him out of his town as a danger to the peace. He was strangled in Rome after six years in a cell. France discovered him in the nineteenth century: Napoleon III gave him a statue with his own features, and the Third Republic made him a schoolroom hero after 1870.","Christian Goudineau, Le dossier Vercing\xE9torix (2001); Caesar, The Gallic War VII"],devlet:["Devlet Giray understood Muscovy\u2019s weak point, a long southern border that had to be manned each summer. In 1571, with deserters to guide him, he crossed the Oka where nobody was and burned Moscow in three hours; only the Kremlin stood. In 1572 he came back with perhaps 60,000 men to divide the country. At Molodi he broke his cavalry on a wooden fort for a week, and lost a son and a grandson there.","Crimea is often treated as an Ottoman puppet. He had opposed the Sultan\u2019s plan for a canal from the Don to the Volga in 1569, since it would have brought Ottoman garrisons too near. His letters to Ivan, asking for Kazan and Astrakhan instead of money, show a ruler with a claim to the whole heritage of the Horde. Captives sold through Kaffa were the base of the economy.","Brian Davies, Warfare, State and Society on the Black Sea Steppe (2007); Alan Fisher, The Crimean Tatars (1978)"],nevers:["John of Nevers was the nominal head of the crusade that reached Nicopolis in September 1396 without siege engines. Sigismund of Hungary, who knew the Ottomans, asked that his own light infantry go first. The French took it as an insult. They had drunk a good deal, had killed some captives that morning, and charged uphill through a screen of horsemen, rows of stakes and the infantry to find Bayezid\u2019s reserve at the top.","He watched as his companions were beheaded the next day, and went home on a ransom of 200,000 florins. The nickname Fearless came from his bearing there. As Duke of Burgundy he had Louis of Orl\xE9ans murdered in a Paris street in 1407 and hired a theologian to prove that it was lawful. He was killed in his turn on the bridge at Montereau in 1419. It was through the hole in his skull, a monk told Francis I, that the English came into France.","Richard Vaughan, John the Fearless (1966); Aziz Atiya, The Crusade of Nicopolis (1934)"],louis9:["Louis spent four years preparing: two years\u2019 grain on Cyprus and a port built for the purpose. He took Damietta in a day in 1249. At Mansura in February 1250 his brother Robert, sent over a ford to cover the crossing, charged into the town instead, and died in its streets with most of the Templars. Louis held the field until evening. Then he stayed on for two months, as disease and the loss of his supply boats ruined the army.","He was captured with dysentery so bad that his breeches had to be cut. The mamluks who beat him murdered their own sultan weeks later and founded a new regime, so that his crusade made the power that ended the crusader states. Joinville, his friend, left an honest and affectionate portrait, and refused to go with him to Tunis in 1270, where he died. He also had the Talmud burned in Paris, and sent out inquisitors to hear complaints against his own officials.","Jacques Le Goff, Saint Louis (1996); William Chester Jordan, Louis IX and the Challenge of the Crusade (1979)"],kagesuke:["In November 1274 Shoni Kagesuke, as deputy for his father, commanded the warriors of northern Kyushu on the beach at Hakata. They fought as small bands under their own leaders, each anxious to have a witness to his deeds. The Mongols used drums, massed volleys with poisoned arrows, and iron bombs, some of which have been raised from the sea. By night the Japanese had drawn back to an old earthwork at Mizuki. In the morning the fleet was gone.","A Mongol commander, Liu Fuxiang, was hit by an arrow as the Japanese fell back, and the credit went to Kagesuke. Conlan uses the petitions for reward to show warriors with much more freedom of action, and success, than the usual story allows. He fought again in 1281 behind a stone wall built in the meantime. In 1285 he chose the losing side in a struggle at Kamakura and was killed.","Thomas Conlan, In Little Need of Divine Intervention (2001); Kawazoe Shoji, Japan and East Asia, in The Cambridge History of Japan III (1990)"],takakage:["Takakage met the Ming horse at Byeokjegwan in January 1593 after the other generals had wished to shut themselves up in Seoul. He let his vanguard draw them on, kept his main body of some 8,000 out of sight on both sides of a narrow valley, and came down when they were deep in the mud. The pursuit ran for miles. Without food the victory could not be used, and Seoul was given up in April.","He belonged to the three sons of Mori Motonari, of the parable in which three arrows tied together will not break. Hideyoshi, who rarely trusted able men, made him one of his five regents. He adopted Hideyoshi\u2019s nephew to save the Mori house from having to. That adopted son changed sides at Sekigahara three years after Takakage\u2019s death and so gave Japan to the Tokugawa.","Kenneth Swope, A Dragon\u2019s Head and a Serpent\u2019s Tail (2009); Mary Elizabeth Berry, Hideyoshi (1982)"],philip2:["Philip spent most of his life avoiding pitched battle, and took castles instead. Normandy fell in 1204 after a siege of six months at Ch\xE2teau Gaillard. At Bouvines in 1214 he had no choice. He turned his army round on a Sunday and matched his line in length to the enemy\u2019s so that he could not be outflanked. The hospitaller Gu\xE9rin, a bishop-elect, ranged the knights. Philip was unhorsed and saved by his mail and his bodyguard.","Baldwin has shown from the accounts that the real revolution was in administration: salaried bailiffs, a fixed archive, and a royal income that had more than doubled by 1203. He grew a small kingdom round Paris into the greatest power of the west. He also left the Third Crusade early, drove the Jews out and called them back for money, and shut his Danish queen Ingeborg away for twenty years for reasons he never explained.","John Baldwin, The Government of Philip Augustus (1986); Georges Duby, The Legend of Bouvines (1990)"],robert1:["In the summer of 911 Robert, marquis of Neustria, joined Richard of Burgundy and Ebles of Poitou to relieve Chartres, which Rollo was besieging. They attacked from outside while the bishop led the townsmen out, carrying, it is said, the tunic of the Virgin on a lance. The Northmen got away to a hill, and broke out by night blowing horns to make the enemy think that help had come.","The victory gave Charles the Simple the strength to make a treaty and not to ask for more. Robert is said to have stood godfather to Rollo, who took his name at baptism. His brother Odo had been king before him, and his grandson Hugh Capet started the line that ruled until 1848. He took the crown himself in 922, and was killed the next year at Soissons fighting the king he had deposed, in a battle that his side won.","Jean Dunbabin, France in the Making (1985); Rosamond McKitterick, The Frankish Kingdoms under the Carolingians (1983)"],ml:["Nuh came to lead the Songhai in 1592, after Tondibi, when the western provinces were lost. He saw that what musketeers could not stand was forest, rain and sickness. From Dendi, on the lower river, he fought for about four years with small attacks from the bush, until Judar\u2019s successor Mahmud had lost most of his horses and a great many men, and had to write to Marrakesh for more.","Al-Sadi, the historian of Timbuktu, says that he got more out of the few he had than his brother Ishaq had done with all of his army. That judgement has made him a hero of African resistance. Mahmud ben Zarqun was killed at Hombori in 1595, by people not under Nuh\u2019s command. His own men later turned him out. The kingdom of Dendi outlasted him by three centuries, until the French came.","John Hunwick, Timbuktu and the Songhay Empire (1999); Lansin\xE9 Kaba, Archers, Musketeers and Mosquitoes, Journal of African History (1981)"],sonniali:["Sonni Ali was on campaign in nearly every year of his reign from about 1464. His instrument was the river: a fleet of some four hundred boats, under an officer called the hi-koi, carried troops along the Niger bend faster than horsemen could ride round it. He took Timbuktu in 1469, and then Djenne, which tradition says had held out for seven years, by staying in the flood season. He even began a canal to attack Walata.","The Timbuktu chronicles call him a tyrant and an unbeliever who killed scholars. They were written by the families of those scholars, under the dynasty that had overthrown his son. Oral tradition remembers a master of magic, of the line of the Za and the Sonni. Hunwick reads the quarrel as political: those he killed had been in league with the Tuareg. He drowned, or was murdered, on his way home in 1492.","John Hunwick, Timbuktu and the Songhay Empire (1999); Michael Gomez, African Dominion (2018)"],sundiata:["Around 1235 Sundiata put together an alliance of Mande chiefdoms against Sumanguru Kante of Sosso. The epic has it that the archers of each clan fought under its own name, and that horsemen struck when the enemy had been drawn into the valley at Kirina. It gives the decisive part to knowledge: his sister Nana Triban found out that the sorcerer-king could be wounded only by a cock\u2019s spur, and it was fixed to an arrow.","He is not a legend only. Ibn Khaldun, writing in the 1390s from Malian informants, names him as Mari Jata and gives him a reign of twenty-five years. The epic, as sung by the jeliw and first printed by Niane in 1960, was shaped by each age that told it; historians like Austen and Conrad treat it as evidence for what the Mande thought that power was. The Charter of Kurukan Fuga, which UNESCO lists, is attributed to him, in a text from 1998.","Djibril Tamsir Niane, Sundiata: An Epic of Old Mali (1965); David Conrad, Sunjata (2004)"],askiamuh:["Muhammad Ture was a general who took the throne in 1493, after a battle at Anfao that Timbuktu tradition calls one of the bloodiest in its history. He kept a paid army, where Sonni Ali had called up villagers, and so could farm and fight at once. He held Songhai from Agadez to the borders of Senegal, set governors over provinces with written titles, and took the salt mines at Taghaza.","He needed legitimacy and looked for it in Islam. In 1496 he went to Mecca with, it is said, 300,000 gold pieces, and was named deputy for the lands of Takrur. His questions to the scholar al-Maghili survive, and with them answers that justify war on lax Muslims, which were read again by Usman dan Fodio. Gomez calls it a deliberate revolution. His sons deposed him, blind, in 1529, and put him on an island with mosquitoes and toads.","John Hunwick, Shar\u012B\u02BFa in Songhay (1985); Michael Gomez, African Dominion (2018)"],tiramakhan:["The epic tells that Sundiata sent men to buy horses in Jolof, whose king took the horses and sent back a piece of leather, saying that the Mande were hunters who should walk. Tiramakhan begged for the command, and lay down in a grave until he was given it. He took the army west, killed the king, and went on to the Gambia and the Casamance, where horse disease stops cavalry and a different kind of settlement began.","No written source of the time names him. The kingdom of Kaabu, in what is now Guinea-Bissau and Senegal, traced its noble lines to him until it fell in 1867. Man\xE9, Niane and, more critically, Wright have asked whether one migration under one general stands for a movement of traders, smiths and farmers over several centuries. Alex Haley\u2019s Kunta Kinte came from the region he is said to have taken.","Djibril Tamsir Niane, Histoire des Mandingues de l\u2019Ouest (1989); Donald Wright, The World and a Very Small Place in Africa (1997)"],samori:["Samori held the French off from 1882 to 1898. He fought with sofas in three parts: one shooting, one moving the population and its food, one making ready the next position. After losses against repeating rifles he had his smiths copy the Gras and the Kropatschek, several a week. Between 1892 and 1896 he shifted his whole state some six hundred kilometres to the east while fighting a rearguard.","Person\u2019s three volumes, over 2,000 pages, remain the basis. He treats Samori as a revolutionary of the Dyula trading class. In northern C\xF4te d\u2019Ivoire people remember Kong burned in 1897, and captives sold for horses, and do not put up statues. S\xE9kou Tour\xE9 of Guinea claimed to be his great-grandson. The French took him at breakfast at Gu\xE9l\xE9mou, without a shot, and he died of pneumonia in exile in Gabon in 1900.","Yves Person, Samori: Une r\xE9volution dyula (1968\u201375); Martin Legassick, Firearms, Horses and Samorian Army Organization, Journal of African History (1966)"],kusunoki:["In 1333 Kusunoki held the small mountain castle of Chihaya with about a thousand men for some three months, against a Kamakura army that the Taiheiki numbers in the hundreds of thousands. He had logs and boulders ready, poured oil on a siege bridge and set it alight, and dressed straw men in armour to draw an attack. It kept the main army of the regime in the hills while others rose behind it. Within weeks Kamakura had fallen.","The Taiheiki is literature, and its figures are fantasy. Documents show him as a local strongman, perhaps a debt-collector and what the authorities called an akuto, a bandit. In 1336 he advised the emperor to leave Kyoto, let Ashikaga Takauji come in, and starve him. It was refused. He obeyed, fought at Minatogawa and killed himself. Imperial Japan made that his meaning, and kamikaze pilots took his floating chrysanthemum as their badge.","Andrew Goble, Kenmu: Go-Daigo\u2019s Revolution (1996); The Taiheiki, trans. Helen McCullough (1959)"],yoshitsune:["Yoshitsune won by turning up where he could not be. At Ichi-no-Tani in March 1184 the Taira had the sea in front and cliffs behind. He sent most of his men round by the road and, by the Tale of the Heike, took seventy horsemen down the cliff. At Yashima he crossed in a storm with five boats and lit fires to look like a large army. At Dan-no-ura in 1185 he had archers shoot the enemy\u2019s rowers, and the tide turned.","Kujo Kanezane\u2019s diary confirms the results and little of the detail. His brother Yoritomo, building a government on the rule that rewards came only from himself, could not forgive him for taking a court title. He fled north, was betrayed and died at thirty. Japanese has a phrase for the sympathy due to a noble loser, hogan-biiki, from his title. Some later tales have him escape to become Genghis Khan.","The Tale of the Heike, trans. Royall Tyler (2012); Ivan Morris, The Nobility of Failure (1975)"],nobunaga:["Nobunaga first made his name at Okehazama in 1560, where he attacked some 25,000 men with about 2,000 in a rainstorm, and killed their leader. At Nagashino in 1575 he put matchlock men behind palisades and a stream. The Takeda charged them for most of a day. He had grasped that it was fortification, supply and money that won: he held Sakai and its gun-makers and kept an army in the field all through the year.","The 3,000 guns firing in three rotating ranks come from a popular life written decades later. The reliable chronicle by Ota Gyuichi speaks of about a thousand and no rotation; Fujimoto and Lamers have taken the legend apart. He burned the temples of Mount Hiei in 1571 and had thousands killed, and put down the Ikko leagues with starvation and fire. In 1582 Akechi Mitsuhide, for reasons still unknown, surrounded him in the Honno-ji in Kyoto.","Jeroen Lamers, Japonius Tyrannus (2000); Ota Gyuichi, The Chronicle of Lord Nobunaga, trans. J. S. A. Elisonas and Lamers (2011)"],shingen:["At Mikatagahara in January 1573 Shingen marched past Ieyasu\u2019s castle as if it were not worth his time. Ieyasu came out after him on to a snowy plateau and found the whole Takeda army turned round and waiting. Shingen wore him down with foot who threw stones, and then sent the horsemen in by turns. His banner carried Sun Tzu\u2019s words on wind, forest, fire and mountain.","How far the Takeda were really cavalry is doubted now: the horses were the size of ponies, and most fighting was on foot. He ruled by other means, too, with a law code that bound himself, gold mines, and flood banks on the Kamanashi that still do their work. He had driven out his father and was behind his eldest son\u2019s death. The Koyo Gunkan, which made him the model of a warlord, was put together by followers of a house that no longer existed.","Stephen Turnbull, Kawanakajima 1553\u201364 (2003); Karl Friday (ed.), Routledge Handbook of Premodern Japanese History (2017)"],jp:["Tadakatsu\u2019s great day was a retreat. At Hitokotozaka in 1572 he brought Ieyasu\u2019s scouting force away from the whole Takeda army with a handful of men, and the enemy is said to have put up a verse that he was too good for his master. At Komaki in 1584 he rode out with some five hundred against Hideyoshi\u2019s tens of thousands to gain time. Hideyoshi would not let his men shoot.","He is counted among the Four Heavenly Kings of the Tokugawa. Fifty-seven battles without a wound is the figure of his family\u2019s tradition. After Sekigahara, where he was inspector of the army and fought in person, he told Ieyasu to spare the Sanada, one of whom was his son-in-law. Peace left men like him with castles to run. He is said to have cut himself while carving his name in wood, just before he died, and to have taken it as a sign.","Conrad Totman, Tokugawa Ieyasu: Shogun (1983); Stephen Turnbull, The Samurai: A Military History (1977)"],cuauhtemoc:["Cuauhtemoc defended an island city against ships, cannon and the peoples of half of Mexico from May to August 1521. He changed the way that the Mexica fought: stakes hidden in the lake to catch the brigantines, canals dug out again each night, canoes in ambush among the reeds, and attacks by night. On 30 June he drew a column over a gap in the causeway and took more than fifty Spaniards alive.","The Nahuatl account in the Florentine Codex, taken down by Sahag\xFAn\u2019s students in the 1550s, tells of people eating lizards, leather and plaster. He was caught in a canoe and asked Cort\xE9s to kill him with the dagger at his belt. Cort\xE9s had him tortured for gold, and hanged in the jungle in 1525 on a charge of plotting. He became the emblem of the Mexican nation in the nineteenth century. Bones shown at Ixcateopan in 1949 are not his.","Camilla Townsend, Fifth Sun (2019); James Lockhart (ed.), We People Here: Nahuatl Accounts of the Conquest of Mexico (1993)"],cuitlahuac:["Cuitlahuac had been let out of the palace by Cort\xE9s in June 1520 to get the market opened. He took command instead. The Spaniards were shut in, the bridges over the causeway were removed, and when they tried to leave in the rain on the night of 30 June canoes came at them from both sides. Some 600 Spaniards and several thousand Tlaxcalans were killed, and most of the gold went into the lake.","He had argued from the first against letting them in. He sent envoys to offer Tlaxcala peace and a share of the tribute, and even to the Tarascans, the old enemy in the west. Restall sees in that the last chance of a common front, and it failed because his city had too many debts of blood. Smallpox had come with a ship from Cuba. It killed him in early December, after about eighty days, and perhaps a third or more of the people in the valley.","Matthew Restall, When Montezuma Met Cort\xE9s (2018); Ross Hassig, Mexico and the Spanish Conquest (2006)"],ahuitzotl:["Ahuitzotl inherited an empire in 1486 that had stopped growing under a weak brother. He took it to Oaxaca, up the Pacific coast of Guerrero and as far as Soconusco, over 1,000 kilometres from home and without draught animals. Porters carried maize for about eight days. The rest had to come from towns along the way that had been told beforehand to have it ready, and what would happen if they did not.","Hassig\u2019s study of these logistics explains the form of the empire: not occupation but fear, with local rulers left in place. That was cheap, and came apart the moment that somebody offered them another master. At the consecration of the Great Temple in 1487 the chronicles claim 80,400 victims. Few scholars accept that, though the skull rack found in 2015 held many hundreds at the least. He died in 1502, after an aqueduct he had insisted on flooded the city.","Ross Hassig, Aztec Warfare (1988); Frances Berdan, Aztec Archaeology and Ethnohistory (2014)"],neza:["Nezahualcoyotl had seen the Tepanecs of Azcapotzalco kill his father and take Texcoco. He spent some ten years in exile making friends at Huexotzinco and Tlaxcala, and in 1428 brought their armies to join Itzcoatl of Tenochtitlan. Azcapotzalco fell after a siege of about 114 days. The alliance of three cities that came out of it ruled central Mexico until Cort\xE9s.","The philosopher king who wrote poems, kept a law code of eighty articles and prayed to an unknown god is largely the work of his descendant Ixtlilxochitl, who wrote about 1600 for Spanish readers and wanted his family\u2019s lands back. Lee has shown how little of it stands in the older pictorial codices. The poems may be of his court, not his hand. The great dyke across Lake Texcoco, which kept salt water from fresh, is confirmed. He once sent a rival to his death in war in order to marry the man\u2019s betrothed.","Jongsoo Lee, The Allure of Nezahualcoyotl (2008); Jerome Offner, Law and Politics in Aztec Texcoco (1983)"],xico:["In September 1519 Xicotencatl fought the Spaniards on the plains of Tlaxcala for about two weeks. He sent food and envoys who counted guns and men. Since his diviners said that the strangers lost their strength after sunset, he attacked at night, which was unusual in the region. He hurt them badly, and half of Cort\xE9s\u2019s men wanted to go home. Then the lords of his own city, his father among them, ordered him to stop.","Tlaxcala had been encircled by the Aztecs for two generations, without salt or cotton, and its council judged that the newcomers were a weapon. He judged that they would become masters. After the flight from Tenochtitlan in 1520 he argued for finishing them off, and was thrown down the steps of the council. In 1521 he left the siege, and was hanged at Texcoco. Tlaxcala\u2019s picture histories, painted to claim privileges from Spain, leave him out.","Charles Gibson, Tlaxcala in the Sixteenth Century (1952); Ross Hassig, Mexico and the Spanish Conquest (2006)"],mx:["Tlacahuepan commanded in one of the flower wars against Huexotzinco in the plain of Atlixco, about 1495. These battles were agreed in place and number. They trained warriors and gave them captives, and by steady loss wore down an enemy who could not afford it. He was surrounded and, by the poems, told his captors to do with him as they would, since he had done what he came for. He was killed there and then.","The chronicles do not agree even on which of several nobles of that name this was; he is usually given as a son of Axayacatl and brother of Moctezuma II. Hassig rejects the old idea that flower wars were only ritual to feed the gods. They were a cheap way of pinning a strong enemy while others were conquered round him. The songs composed on his death are among the finest in Nahuatl, and speak of the dead as birds and flowers.","Ross Hassig, Aztec Warfare (1988); John Bierhorst (trans.), Cantares Mexicanos (1985)"]};var pr={ma:{abdelkrim:["guer","At Annual in 1921 a few thousand men of the Rif broke a Spanish army many times better armed. He fought with ambushes, trenches and tunnels, and others studied it for decades.","Abd el-Krim al-Khattabi","Leader of the Rif","1882 to 1963. Born in Ajdir.","A judge and newspaper writer before he was a soldier. He led the Republic of the Rif from 1921 until Spain and France together beat it in 1926. He died in Cairo."],tashfin:["flank","At Zallaqa in 1086 he let the front wear itself out, then went round and took the enemy camp from behind."],ma:["gold","People called him the Golden. His army of gunmen crossed the Sahara for the gold of the Songhai."],judar:["march","He brought an army with cannon across the Sahara in about four months, and was ready to fight when he arrived."],mumin:["wall","His foot soldiers made a hollow square with long spears outside. The Almoravid horse charged it at Tlemcen and broke on it.","Abd al-Mumin","First Almohad caliph","About 1094 to 1163.","A potter\u2019s son from near Tlemcen. He took Marrakesh in 1147 and went on to rule from the Atlantic to Libya."],yaqub:["flank","At Alarcos in 1195 his volunteers took the charge of the knights while the rest of the army closed round them.","Yaqub al-Mansur","Almohad caliph","About 1160 to 1199.","The name al-Mansur, the Victorious, came from that day. He finished the Kutubiyya in Marrakesh and began the great mosque of Rabat, which still stands without a roof."],tariq:["heart","In 711 he landed at the rock that carries his name and beat the King of the Visigoths with a small army far from home.","Tariq ibn Ziyad","Governor of Tangier","Died about 720.","Most historians think he was a Berber. Gibraltar is Jabal Tariq, his mountain. The story that he burned his boats was written down centuries later."],ismail2:["dig","He took Larache and Mahdiyya from the Spanish and squeezed the English out of Tangier, one fort and one trench after another.","Moulay Ismail","Sultan of Morocco","1645 to 1727. Sultan for fifty-five years.","He built Meknes and a standing army of Black soldiers, many of them taken into it by force. People remember him as both great and cruel."]},es:{cordoba:["shot","At Cerignola in 1503 his gunmen stood behind a ditch and shot down the French knights. It was one of the first battles that handguns won.","Gonzalo de Cordoba","The Great Captain","1453 to 1515.","He fought in the war for Granada, then twice threw the French out of southern Italy. His mix of pikes and firearms grew into the Spanish Tercio."],es:["march","In 1567 he took ten thousand men from Italy over the Alps to Brussels in good order. He tired his enemies out before he fought them."],cid:["heart","Men followed him into exile. With his own army and no king behind him he took Valencia and held it against the Almoravids.","El Cid","Rodrigo Diaz de Vivar","About 1043 to 1099.","He served Christian and Muslim rulers in turn. He ruled Valencia from 1094 until he died. The oldest great poem in Spanish is about him."],parma:["dig","To take Antwerp in 1585 he closed a wide river with a bridge of boats more than 700 metres long.","Alexander Farnese","Duke of Parma","1545 to 1592.","A nephew of the King, born in Rome. He won back most of what is now Belgium. The Armada of 1588 was meant to carry his army to England."],cortes:["fox","He sank his own ships so that nobody could go home, and set the enemies of the Aztecs against them."]},pt:{viriato:["guer","For about eight years he beat Roman armies in the hills with ambushes and sudden attacks. Rome only got rid of him by paying his friends.","Viriathus","Leader of the Lusitanians","Killed 139 BC.","Roman writers say he was a shepherd and a hunter first. He was murdered in his sleep by men who had been sent to talk peace."],nuno:["dig","At Aljubarrota in 1385 a small army stood behind ditches and hundreds of pits. The pits have been dug up, and you can see them today.","Nuno Alvares Pereira","Constable of Portugal","1360 to 1431.","He was twenty-five at Aljubarrota. When the wars were over he gave away what he had and became a friar. The Church made him a saint in 2009."],pt:["guns","He took Goa, Malacca and Hormuz, each time from ships full of cannon."],pacheco:["wall","In 1504 he held the fords at Cochin for months with about 150 Portuguese and local allies against an army of many thousands."],afonso1:["storm","In 1147 his men climbed the walls of Santarem by night with ladders and had the town by morning.","Afonso Henriques","First King of Portugal","About 1109 to 1185.","He made himself King when Portugal was only a county. Lisbon fell to him the same year, with the help of passing crusaders."]},fr:{guesclin:["guer","He would not give the English the big battles they wanted. He won France back with raids, night attacks and ambushes.","Bertrand du Guesclin","Constable of France","About 1320 to 1380.","A small, rough man from Brittany, taken prisoner more than once. The King buried him among the kings of France at Saint-Denis."],conde:["horse","At Rocroi he rode round behind the whole Spanish army with his horse and broke it from the back."],joan:["heart","Orleans had been under siege for half a year. Nine days after she came, it was over.","Joan of Arc","The Maid of Orleans","About 1412 to 1431.","A farmer\u2019s daughter of about seventeen who carried a banner at the front. The English burned her at nineteen."],vauban:["dig","He led around fifty sieges and built or rebuilt more than a hundred fortresses.","Vauban","Marshal of France","1633 to 1707.","Engineer to Louis XIV. He hated losing men for nothing. Twelve of his fortresses are on the World Heritage list."],turenne:["march","In the winter of 1674 he marched behind the Vosges mountains in the snow and came out where nobody expected an army.","Turenne","Marshal General of France","1611 to 1675.","His soldiers loved him because he wasted no lives. A cannonball killed him. Napoleon told his officers to read about him again and again."],napoleon:["guns","He was trained as a gunner. He brought his cannon together in one place and blew a hole in the line.","Napoleon","Emperor of the French","1769 to 1821.","A general at twenty-four. He fought about sixty battles and lost only a few, but his wars cost millions of lives. He died a prisoner on Saint Helena."]},en:{henry5:["shot","At Agincourt in 1415 his archers stood behind sharpened stakes and shot the knights down in the mud.","Henry V","King of England","1386 to 1422.","An arrow hit him in the face when he was sixteen, and he lived. Five years after Agincourt he was named heir to France. He died at about thirty-five."],prince:["flank","At Poitiers in 1356 he sent horsemen round out of sight to come at the French from behind. He took their King prisoner."],cromwell:["horse","He trained his horse to stop after a charge, turn and charge again. Few others could.","Oliver Cromwell","General of Horse","1599 to 1658.","A farmer and member of parliament who first went to war at forty-three. He ruled England without a king. In Ireland he is remembered for massacres."],richard:["heart","At Jaffa in 1192 he waded ashore with a small force and held the town against a much larger one.","Richard the Lionheart","King of England","1157 to 1199.","He spent perhaps six months of his ten-year reign in England and probably spoke little English. He and Saladin never met, but they sent each other presents."],marlborough:["march","In 1704 he took his army from the Low Countries to the Danube in five weeks, with new shoes waiting for the men on the way.","The Duke of Marlborough","Captain-general of England","1650 to 1722.","He won at Blenheim at the end of that march. He never lost a battle. Winston Churchill was his descendant and wrote his life."]},sc:{bruce:["guer","For years he hid in the hills, struck at night and burned what the English could use. At Bannockburn he dug pits for their horses."],montrose:["march","In January 1645 he marched his men about 36 miles in 36 hours over snowy mountains and came down on the Campbells at Inverlochy.","The Marquess of Montrose","Captain-general of Scotland","1612 to 1650.","He won six battles in a year for King Charles, mostly with fewer men. He was also a poet. He was hanged in Edinburgh."],wallace:["storm","At Stirling Bridge in 1297 he let half the English cross, then sent his spearmen running down at them.","William Wallace","Guardian of Scotland","Died 1305.","Very little is known of his early life. He was betrayed near Glasgow and put to death in London."],douglas:["fox","In 1314 his men crept up to Roxburgh castle at dusk under black cloaks, so that the guards took them for cattle.","The Black Douglas","Sir James Douglas","About 1286 to 1330.","English mothers are said to have used his name to quiet children. He died in Spain, carrying the heart of Robert the Bruce on crusade."],leslie:["horse","His horse helped to turn the battle of Marston Moor, and the next year he surprised Montrose in the morning mist.","David Leslie","General of the Covenanters","About 1600 to 1682.","He learned war in the Swedish army. In 1650 he had Cromwell trapped at Dunbar, came down from the hill and lost."]},no:{sverre:["guer","He started with a handful of ragged rebels. Surprise attacks and small, loose groups beat the old shield wall.","King Sverre","King of Norway","About 1150 to 1202.","He grew up in the Faroe Islands and was trained as a priest. He had his own saga written, so we should not believe all of it."],hardrada:["fox","The sagas are full of his tricks. In one he gets into a town by having himself carried in, in a coffin."],rollo:["march","He came up the rivers of France, struck and was gone. In the end the King gave him Normandy to make him stop."],haakongood:["eyes","The sagas say he set up a chain of beacons along the coast, so that news of an enemy could run the length of Norway.","Hakon the Good","King of Norway","About 920 to 961.","He grew up at the court of the English king and tried to bring Christianity home. The sagas also give him a trick: a few men with banners set far apart, to look like an army."],olaf2:["dig","The sagas tell how he roped his ships to the posts of London Bridge, rowed away, and pulled it down.","Olaf Haraldsson","King of Norway","About 995 to 1030.","He went to sea as a Viking when he was about twelve. He was killed at Stiklestad by his own people, and within a year they called him a saint."]},ru:{donskoy:["guer","At Kulikovo in 1380 he kept a regiment hidden in a wood. When the line was giving way, it came out.","Dmitry Donskoy","Grand Prince of Moscow","1350 to 1389.","He was prince at nine. Kulikovo, near the Don, gave him his name, and it was the first great Russian victory over the Golden Horde."],suvorov:["storm","He taught his men to rely on the bayonet and never lost a great battle. He said a minute decides a battle.","Alexander Suvorov","Generalissimo of Russia","1730 to 1800.","A weak, sickly boy who made himself hard. He ate with his soldiers. At nearly seventy he took an army across the Alps."],nevsky:["flank","On the ice of Lake Peipus he let the knights drive into his middle, and his wings closed on them."],vorotynsky:["wall","At Molodi in 1572 he fought from a fort on wheels, wooden walls that went along with the army."],peter:["dig","At Poltava in 1709 he built a row of small forts in front of his camp. The Swedes broke up on them before the battle even began.","Peter the Great","Tsar of Russia","1672 to 1725.","Two metres tall. He worked in Dutch shipyards under another name to learn the trade. He built Saint Petersburg on a swamp, and thousands died doing it."]},it:{caesar:["dig","At Alesia he built a wall round the Gauls and a second one round himself, with pits and stakes between. He won from the inside."],scipio:["flank","At Ilipa and at Zama he held the enemy\u2019s middle while his wings went round.","Scipio Africanus","General of Rome","236 to 183 BC.","He learned from Hannibal how to beat Hannibal. He was given command in Spain at about twenty-five. He ended his life away from Rome, angry with it."],fabius:["guer","He followed Hannibal through the hills, cut off his supplies and would not give him a battle. Rome laughed at him, until it fought without him.","Fabius Maximus","Dictator of Rome","About 280 to 203 BC.","They called him the Delayer, and at first it was an insult. After the disaster at Cannae it became a title of honour."],marius:["march","His soldiers carried everything on their own backs and needed no long train of wagons. People called them the mules of Marius.","Gaius Marius","Consul of Rome","About 157 to 86 BC.","A man from a small town who was consul seven times. He stopped two great tribes that were moving on Italy. In old age he took a bloody revenge on his enemies."],trajan:["guns","His column in Rome shows his bolt-throwers pulled along on carts. He bridged the Danube to finish the war in Dacia.","Trajan","Emperor of Rome","AD 53 to 117.","Born in Spain. Under him the empire was at its very largest. The senate used to wish later emperors to be better than Trajan."]},gr:{alexander:["horse","At Gaugamela he rode his Companions straight at the gap that opened near Darius."],gr:["fox","Before Salamis he sent a false message to the Persian king. It brought the Persian ships into the narrows, where they lost."],epaminondas:["storm","At Leuctra in 371 BC he stacked his left fifty men deep and drove it through the Spartans.","Epaminondas","General of Thebes","About 418 to 362 BC.","He lived simply and never married. He broke the power of Sparta and freed the people it had kept as serfs. He died of a spear wound in his last victory."],leonidas:["wall","In 480 BC he held the pass of Thermopylae for three days against the whole Persian army.","Leonidas","King of Sparta","About 540 to 480 BC.","Three hundred Spartans were with him, and several thousand other Greeks as well. He stayed behind with the last of them and died there."],philip2m:["flank","At Chaeronea in 338 BC he is said to have drawn the Athenians forward by stepping back, until a gap opened for his horse.","Philip of Macedon","King of Macedon","382 to 336 BC.","Father of Alexander. He gave his men spears five or six metres long and made a weak country the master of Greece. He lost an eye in a siege."]},tr:{mehmed2:["dig","At Constantinople in 1453 he had his ships hauled over a hill into the harbour, and his miners dug under the walls.","Mehmed the Conqueror","Ottoman Sultan","1432 to 1481.","He took Constantinople at twenty-one. He spoke several languages and had Bellini paint his portrait."],selim:["guns","At Chaldiran in 1514 his cannon and Janissaries broke the finest horsemen in Iran."],bayezid:["march","They called him the Thunderbolt because his armies arrived before anyone expected them."],alparslan:["flank","At Manzikert his riders gave way all day, drew the Romans after them, then closed round."],tr:["shot","At Mohacs in 1526 the Hungarian knights got as far as the guns and the Janissaries, and were shot down there."]},eg:{eg:["fox","He is said to have taken the castle of Krak des Chevaliers with a forged letter from its own commander."],saladin:["flank","At Hattin in 1187 he kept the Crusaders away from water, ringed them and set the dry grass alight.","Saladin","Sultan of Egypt and Syria","About 1137 to 1193.","A Kurd from Tikrit. He took Jerusalem back in 1187 and let most of its people go. He had given away so much that little was left to bury him with."],thutmose:["march","On the way to Megiddo his officers wanted the easy roads. He took the narrow pass nobody was watching.","Thutmose III","Pharaoh of Egypt","King about 1479 to 1425 BC.","He led more than fifteen campaigns in about twenty years. His account of Megiddo is carved at Karnak, and it is the oldest detailed report of a battle."],qutuz:["heart","When his wing was giving way at Ain Jalut he threw off his helmet, shouted, and rode in himself."],ramesses:["horse","At Kadesh he was almost alone when the Hittites broke into his camp. He charged them with his chariots, by his own account six times.","Ramesses II","Pharaoh of Egypt","King 1279 to 1213 BC.","He had the battle carved on temple after temple as a victory. It was closer to a draw. Later he made peace, and a copy of that treaty hangs at the United Nations."]},ir:{surena:["shot","At Carrhae he had camels bring up fresh arrows all day. The Romans waited for them to run out, and they never did."],nader:["horse","At Karnal he drew the Mughal horse out with a small force and shot it to pieces with a hidden one."],cyrus:["fox","Herodotus says he put camels in front of his army, because the Lydian horses could not bear the smell.","Cyrus the Great","King of Persia","About 600 to 530 BC.","He built the largest empire the world had seen until then. The Bible thanks him for letting the Jews go home from Babylon."],shapur:["dig","At Dura-Europos about AD 256 his miners dug under the walls. Their tunnels have been found, with the dead still in them.","Shapur I","King of Persia","King AD 240 to about 270.","He took the Roman Emperor Valerian prisoner, which nobody had ever done. The picture is cut into a cliff in Iran."],abbas:["guns","He built up a new army with muskets and cannon and took back what the Ottomans had won from his family.","Shah Abbas","Shah of Iran","1571 to 1629.","He made Isfahan one of the most beautiful cities in the world. He was so afraid of being overthrown that he had his own son killed."]},in:{shivaji:["guer","He knew every hill and path of the Deccan. Small, quick bands hit the Mughals and were back in the hills before they turned round.","Shivaji","Founder of the Maratha kingdom","1630 to 1680.","He took his first fort while still in his teens. The story goes that he escaped from Agra hidden in a basket of sweets."],babur:["guns","At Panipat in 1526 he roped carts together, put his guns between them and beat an army many times larger.","Babur","First of the Mughals","1483 to 1530.","A descendant of Timur who lost his own city more than once before he turned to India. He wrote one of the great books about a life, his own."],alauddin:["eyes","He set up a whole service of informers and secret agents, and stopped the Mongols again and again."],tipu:["shot","His men fired iron rockets that flew more than a kilometre. The British took some home and copied them.","Tipu Sultan","Ruler of Mysore","1751 to 1799.","They called him the Tiger of Mysore. He had a wooden tiger made that growls while it eats a British soldier. He died fighting at the gate of his capital."],lachit:["dig","He had earth walls thrown up along the Brahmaputra and drew the Mughals onto the river, where he beat them in 1671.","Lachit Borphukan","General of Assam","1622 to 1672.","The story goes that he killed his own uncle for sleeping while the wall was being built, saying: my uncle is not greater than my country. He was very ill during the battle."]},mn:{mn:["eyes","He sent riders and spies far ahead. In 1241 his armies beat Poland and Hungary within a few days of each other, hundreds of kilometres apart."],genghis:["horse","His riders could feign flight for days, string the enemy out and then turn on him.","Genghis Khan","Great Khan of the Mongols","About 1162 to 1227.","As a boy he and his mother were left on the steppe with nothing. His wars killed huge numbers of people. Nobody knows where he is buried."],jebe:["march","With Subutai he rode round the whole Caspian Sea, winning battles all the way.","Jebe","The Arrow","Died about 1223.","He once shot Genghis Khan\u2019s horse, or the Khan himself, and owned up to it. The Khan liked that, took him in and gave him the name Arrow."],kublai:["guns","At Xiangyang two engineers from Persia built him trebuchets that threw far heavier stones, and a siege of years was soon over.","Kublai Khan","Great Khan and Emperor of China","1215 to 1294.","Grandson of Genghis. He finished the conquest of China and ruled it. Marco Polo said he worked for him. His fleets failed twice against Japan."],hulagu:["dig","He brought about a thousand Chinese siege engineers across Asia and took castles in Iran that had never fallen.","Hulagu","Mongol ruler of Iran","About 1217 to 1265.","Brother of Kublai. He destroyed Baghdad in 1258 and had the last caliph there killed. He also paid for a great observatory at Maragha."]},cn:{suntzu:["eyes","His book ends with a whole chapter on spies. Know the enemy and know yourself, he says, and you need not fear a hundred battles.","Sun Tzu","Author of The Art of War","By tradition about 544 to 496 BC.","Tradition makes him a general of the kingdom of Wu. Some historians doubt he lived at all. The book is real, and armies still read it."],qijiguang:["wall","He trained squads of twelve to fight as one behind shields and long bamboo, and beat the pirates of the coast with very few losses.","Qi Jiguang","General of the Ming","1528 to 1588.","He wrote training manuals used for centuries in China and Korea. Later he strengthened the Great Wall north of Beijing."],yuefei:["heart","The enemy are said to have complained that it was easier to move a mountain than his army.","Yue Fei","General of the Song","1103 to 1142.","He was winning the north back when his own court recalled him and had him killed. In China his name means loyalty."],hanxin:["fox","At Jingxing he lined his men up with a river at their back, and while the enemy came out at them, he had his banners raised over the enemy\u2019s own camp.","Han Xin","General of the Han","Died 196 BC.","As a young man he was so poor that an old washerwoman fed him. He won the empire for the Han, and they had him killed for it."],huoqubing:["horse","He rode light and deep into the steppe and came back with the Xiongnu\u2019s own herds. He was not yet twenty.","Huo Qubing","Cavalry general of the Han","140 to 117 BC.","Offered a fine house, he said he had no use for one while the Xiongnu were still there. He died at twenty-three. His tomb has the oldest great stone animals in China."]},de:{arminius:["guer","In the Teutoburg forest he hit three Roman legions on the march, strung out among the trees, and destroyed them."],de:["storm","His Landsknechts pushed through the enemy pikes at Bicocca and Pavia."],frederick:["flank","At Leuthen in 1757 he hid his march behind low hills and fell on one end of an army twice his size.","Frederick the Great","King of Prussia","1712 to 1786.","He played the flute and wrote to Voltaire. As a young man he tried to run away from his father, who had his friend beheaded for it."],blucher:["march","They called him Marshal Forwards. Two days after losing at Ligny, at seventy-two, he marched his army to Waterloo and decided the day.","Gebhard von Blucher","Marshal of Prussia","1742 to 1819.","At Ligny a dead horse had pinned him to the ground while French riders passed over him. He could hardly spell, and he did not mind."],wallenstein:["gold","He raised whole armies with his own money and made the war pay for itself.","Albrecht von Wallenstein","General of the Emperor","1583 to 1634.","A Bohemian nobleman who became richer than princes. He believed in the stars, and Kepler cast his horoscope. The Emperor grew afraid of him and had him murdered."]},ml:{sonniali:["march","He moved his army by war canoe on the Niger and by horse on land, and is said never to have lost a battle.","Sonni Ali","King of the Songhai","King about 1464 to 1492.","He took Timbuktu and, after a long siege, Djenne. The scholars of Timbuktu hated him and wrote his history."],sundiata:["heart","At Kirina around 1235 he brought the broken peoples of the Mande together and beat the king who had crushed them.","Sundiata Keita","Founder of the Mali empire","About 1217 to 1255.","We know him from a poem that has been sung for nearly eight hundred years. It says he could not walk as a child, and one day stood up."],askiamuh:["gold","He is said to have carried 300,000 gold pieces on his pilgrimage to Mecca. He also gave the Songhai a standing army.","Askia Muhammad","Ruler of the Songhai","Ruled 1493 to 1528. Died 1538.","A general of Sonni Ali who took the throne from his son. Under him the empire was at its largest. His own sons pushed him out when he was old and blind."],tiramakhan:["horse","The poem says he was sent to buy horses, and when the King of Jolof insulted him he came back with an army.","Tiramakhan Traore","General of Sundiata","13th century.","He carried the power of Mali west to the Atlantic. Many families in Senegal, the Gambia and Guinea-Bissau trace themselves back to him."],samori:["guer","He fought the French for sixteen years. His smiths copied the newest rifles, and he moved his whole country east rather than give up.","Samori Toure","Ruler of Wassoulou","About 1830 to 1900.","A trader who became a soldier to free his mother from captivity. His empire reached into the south of today\u2019s Mali. He also sold people to buy horses and guns."]},jp:{kusunoki:["fox","At Chihaya in 1333 he is said to have set out straw men in armour. The enemy charged them, and he rolled boulders down on the charge.","Kusunoki Masashige","Samurai of the Emperor","About 1294 to 1336.","He held a mountain fort for months against a huge army. Later he was ordered into a battle he knew he would lose, and went. His statue stands outside the palace in Tokyo."],yoshitsune:["flank","At Ichi-no-Tani in 1184 he is said to have ridden down a cliff that only deer used, into the back of the enemy camp.","Minamoto no Yoshitsune","General of the Minamoto","1159 to 1189.","He won the war for his brother, who then hunted him down. He is the hero of more Japanese plays than anyone."],nobunaga:["shot","At Nagashino in 1575 he put his gunners behind a fence. The best horsemen in Japan rode at it and fell.","Oda Nobunaga","Lord of Owari","1534 to 1582.","He began the unification of Japan. One of his own generals turned on him in a temple in Kyoto."],shingen:["horse","The horsemen of Kai were feared all over Japan. At Mikatagahara he routed Tokugawa Ieyasu.","Takeda Shingen","Lord of Kai","1521 to 1573.","They called him the Tiger of Kai. He fought Uesugi Kenshin five times on the same plain. He asked for his death to be kept secret for three years."],jp:["heart","He is said to have fought in more than fifty battles and never to have been wounded."]},mx:{cuauhtemoc:["wall","In 1521 he held Tenochtitlan house by house for about eighty days, with no water and smallpox in the streets.","Cuauhtemoc","The last Aztec ruler","About 1497 to 1525.","He was in his twenties. The Spaniards burned his feet to make him say where the gold was. Mexico has never forgotten him."],cuitlahuac:["storm","In the summer of 1520 he drove Cortes out of the city in one night, along the causeway.","Cuitlahuac","Aztec ruler","Died 1520.","He had warned Moctezuma not to let the strangers in. He ruled for about eighty days and died of smallpox."],ahuitzotl:["march","He took the Aztec armies further than anyone before him, as far as the edge of Guatemala.","Ahuitzotl","Aztec ruler","Ruled 1486 to 1502.","He more than doubled the empire. He also rebuilt the Great Temple and opened it with a great number of human sacrifices."],neza:["dig","He was also an engineer. The great dyke across the lake, sixteen kilometres long, was built with his help.","Nezahualcoyotl","Ruler of Texcoco","1402 to 1472.","As a boy he watched from a tree while his father was killed. He spent years in hiding, then came back and helped to win the war that made the Aztec empire. He was a poet too."],xico:["guer","He was one of the few who attacked Cortes by night. His people then made peace against his will.","Xicotencatl the Younger","General of Tlaxcala","Died 1521.","Tlaxcala was the great enemy of the Aztecs. It joined the Spaniards, and he never liked it. Cortes had him hanged during the siege."]}},ls={},ur={tashfin:1},ru=["k","f0","f1","k"],fr={};var hu=t=>{let e=t.split(". ")[0],n=[...e.matchAll(/\d{2,4}/g)].map(o=>+o[0]),i=/BC/.test(e),a=/(\d+)(?:st|nd|rd|th)/.exec(e);if(a)return(i?-1:1)*(a[1]*100-50);if(!n.length)return 1500;if(/BC to AD/.test(e))return n.at(-1);let s=n.at(-1);return i?-s:s};function mr(t,e){let n=pr[t]?.[e]||(hs[e]||e===t?[null]:null);if(!n)return null;let i=`${t}.${e}`;if(ls[i])return ls[i];let a=e===t?[fr[t][0],fr[t][1],Yi[t][0],Yi[t][1]]:n.length>2?n.slice(2):hs[e],s=dr[e]||[n[1]||"",a[3],""],o=cs[e]||ji[e]&&!ur[e];return ls[i]={id:e,n:t,name:a[0],title:a[1],dates:a[2],yr:hu(a[2]),sk:n[0],why:s[0],life:s[1],src:s[2],img:e===t?`g/${t}.webp`:o?`r/${e}.webp`:`r/_${t}_${ru[gr(t).filter(r=>r!==t&&!cs[r]&&(!ji[r]||ur[r])).indexOf(e)&3]||"k"}.webp`,pic:e===t?`${Yi[t][2]}.`:cs[e]||o&&ji[e]||"We found no picture of him. This is a man of his army."}}var gr=t=>Object.keys(pr[t]||{});var cs={cordoba:"Picture: Eduardo Carri\xF3, Public domain, Wikimedia Commons.",cid:"Picture: ElCaminodeSantiago09 2006, CC BY-SA 2.0, Wikimedia Commons.",viriato:"Picture: Nuno Tavares, CC BY-SA 2.5, Wikimedia Commons.",joan:"Picture: Public domain, Wikimedia Commons.",vauban:"Picture: Public domain, Wikimedia Commons.",henry5:"Picture: Jean Galopes, Public domain, Wikimedia Commons.",cromwell:"Picture: Public domain, Wikimedia Commons.",wallace:"Picture: 11th Earl of Buchan, David Stuart Erskine, Public domain, Wikimedia Commons.",sverre:"Picture: Alexander Bugge (1870\u20131929), Public domain, Wikimedia Commons.",suvorov:"Picture: Public domain, Wikimedia Commons.",donskoy:"Picture: Wikimedia Commons.",fabius:"Picture: schurl50 ( User:schurl50 ), Public domain, Wikimedia Commons.",epaminondas:"Picture: Daderot, Public domain, Wikimedia Commons.",mehmed2:"Picture: Public domain, Wikimedia Commons.",thutmose:"Picture: \u0648\u0644\u0627\u0621, Public domain, Wikimedia Commons.",shivaji:"Picture: Public domain, Wikimedia Commons.",babur:"Picture: c.1650, Public domain, Wikimedia Commons.",genghis:"Picture: Public domain, Wikimedia Commons.",suntzu:"Picture: Public domain, Wikimedia Commons.",qijiguang:"Picture: Thomas Chen, Public domain, Wikimedia Commons.",yuefei:"Picture: Public domain, Wikimedia Commons.",frederick:"Picture: Public domain, Wikimedia Commons.",yoshitsune:"Picture: Public domain, Wikimedia Commons.",kusunoki:"Picture: Yutaichaguan, Public domain, Wikimedia Commons.",nobunaga:"Picture: \u72E9\u91CE\u5B97\u79C0 (Kan\u014D S\u014Dsh\u016B, 1551 - 1601), Public domain, Wikimedia Commons.",shingen:"Picture: \u65E5\u672C\u8A9E: \u4E0D\u660E English: Unknown, Public domain, Wikimedia Commons.",cuauhtemoc:"Picture: Luis Alvaz, CC BY-SA 4.0, Wikimedia Commons.",cuitlahuac:"Picture: Public domain, Wikimedia Commons.",ahuitzotl:"Picture: Public domain, Wikimedia Commons.",parma:"Picture: Public domain, Wikimedia Commons.",turenne:"Picture: Circle of Philippe de Champaigne, Public domain, Wikimedia Commons.",napoleon:"Picture: Public domain, Wikimedia Commons.",marlborough:"Picture: Public domain, Wikimedia Commons.",leslie:"Picture: Lely, Peter (Dutch; British painter and collector, 1618-1680, Public domain, Wikimedia Commons.",peter:"Picture: Public domain, Wikimedia Commons.",trajan:"Picture: Unknown artist Unknown artist, Public domain, Wikimedia Commons.",leonidas:"Picture: de:Benutzer:Ticinese, GFDL, Wikimedia Commons.",philip2m:"Picture: Richard Mortel from Riyadh, Saudi Arabia, CC BY 2.0, Wikimedia Commons.",ramesses:"Picture: Pbuergler, CC BY-SA 3.0, Wikimedia Commons.",shapur:"Picture: Unknown after Rawlinson, George, 1812-1902, Public domain, Wikimedia Commons.",abbas:"Picture: Bishandas (attribution), Public domain, Wikimedia Commons.",tipu:"Picture: Anonymous artist from Mysore, India, Public domain, Wikimedia Commons.",lachit:"Picture: \u09AC\u09BF\u0995\u09BE\u09B6 \u09A6\u09BF\u09B9\u09BF\u0999\u09CD\u0997\u09C0\u09AF\u09BC\u09BE, CC BY-SA 4.0, Wikimedia Commons.",kublai:"Picture: Public domain, Wikimedia Commons.",hulagu:"Picture: Public domain, Wikimedia Commons.",hanxin:"Picture: Public domain, Wikimedia Commons.",blucher:"Picture: George Dawe, Public domain, Wikimedia Commons.",wallenstein:"Picture: Julius Schnorr von Carolsfeld (copy), Anthony van Dyck (orin, Public domain, Wikimedia Commons.",neza:"Picture: Public domain, Wikimedia Commons.",ismail2:"Picture: Germain Mo\xFCette, Public domain, Wikimedia Commons.",abd:"No picture of him survives. A Moroccan emir, by Auguste Delacroix, 19th century. Victoria and Albert Museum, Wikimedia Commons.",mumin:"Statue of him at Nedroma, near his birthplace. Wikimedia Commons.",yaqub:"No picture of him survives. A Sultan of Morocco, by Eug\xE8ne Delacroix, 1845 to 1862. Wikimedia Commons.",tariq:"No picture of him survives. This is Jabal Tariq, his mountain, where he landed in 711: Gibraltar, painted about 1810. Wikimedia Commons.",judar:"No picture of him survives. An officer of the Sultan of Morocco, by Eug\xE8ne Delacroix, 1845. Mus\xE9e des Augustins, Wikimedia Commons.",ghalib:"No picture of him survives. A Sultan of Morocco, by Eug\xE8ne Delacroix, 1862. Wikimedia Commons.",ghailan:"No picture of him survives. The Proud Moroccan Horseman, painting. Wikimedia Commons.",tashfin:"Only his coins survive. An officer of the Sultan of Morocco, by Eug\xE8ne Delacroix, 1845 to 1862. Wikimedia Commons.",abdelkrim:"The flag of the Republic of the Rif, 1921 to 1926.",richard:"His tomb at Fontevraud, about 1200. Wikimedia Commons.",scipio:"Relief from the workshop of Verrocchio, about 1470. Philadelphia Museum of Art, Wikimedia Commons.",guesclin:"His tomb effigy at Saint-Denis, 1397. Wikimedia Commons.",haakongood:"King Hakon and the farmers at the feast of M\xE6re, by Peter Nicolai Arbo, 1860. Wikimedia Commons.",olaf2:"Altar figure from Austevoll church, Norway. Wikimedia Commons.",nuno:"Woodcut from the chronicle of his life, 1554. Wikimedia Commons.",afonso1:"From a 14th-century book of kings, National Library of Spain. Wikimedia Commons.",montrose:"Attributed to Willem van Honthorst, 17th century. Wikimedia Commons.",douglas:"Statue on the Scottish National Portrait Gallery, Edinburgh. Wikimedia Commons.",marius:"Marble head long called Marius, Glyptothek, Munich. Wikimedia Commons.",saladin:"Saladin the Victorious, by Gustave Dor\xE9, 19th century. Wikimedia Commons.",qutuz:"Modern bust of him in Cairo. Wikimedia Commons.",surena:"No picture of him survives. A Parthian horse archer, ancient relief. Wikimedia Commons.",cyrus:"Winged figure at Pasargadae, 6th century BC, often taken for him. Wikimedia Commons.",sundiata:"No picture of him survives. Horseman of his age in terracotta, Djenne, 13th to 15th century. Wikimedia Commons.",tiramakhan:"No picture of him survives. Archer in terracotta, Djenne, 13th to 15th century. Wikimedia Commons.",askiamuh:"No picture of him survives. The King of Mali on the Catalan Atlas, 1375. Wikimedia Commons.",xico:"Statue of him in Tlaxcala. Wikimedia Commons.",huoqubing:"The horse over a fallen enemy, from his tomb, 117 BC. Wikimedia Commons.",fazil:"Engraving by Nicolas de Larmessin, 17th century. Wikimedia Commons.",baiju:"He receives the friar Ascelin, medieval miniature. Wikimedia Commons.",kitbuqa:"The Mongols at Sidon, 1260, medieval miniature. Wikimedia Commons.",zamorin:"The Zamorin receives Vasco da Gama, by Veloso Salgado, 1898. Wikimedia Commons."};var yr=t=>(e,n,i=.45)=>{for(let a of t){let s=e-a.x,o=n-a.z;if(s*s+o*o>(a.r+i)*(a.r+i))continue;let r=s*a.c-o*a.n,h=s*a.n+o*a.c,d=a.hw+i-Math.abs(r),c=a.hd+i-Math.abs(h);if(d<=0||c<=0)continue;let l=d<c?Math.sign(r||1)*(a.hw+i):r,f=d<c?h:Math.sign(h||1)*(a.hd+i);return{x:a.x+l*a.c+f*a.n,z:a.z-l*a.n+f*a.c,o:a,side:d<c?1:0,u:r,w:h}}return null},Z=92,Q=100;var uu={value:new be(0,0,0,0)};var sa=(t=0,e=0,n=0)=>new S(t,e,n),q=t=>document.getElementById(t),C=(t,e)=>t+Math.random()*(e-t),N=(t,e,n)=>Math.min(n,Math.max(e,t)),Fe=t=>Math.atan2(Math.sin(t),Math.cos(t)),T=Math.hypot;var fu=t=>t.nm,Qn=t=>t.p===6?"King":t.nm.toLowerCase(),pu=null,ne;var A,si={},P=[],_t=[],dt=[],ta=[],K="off",mu=[],he=1,x=0;var oa,gu,yu=1,wr=!1,hn={},_s,lt=[];var oi={w:0,b:0},R="w",O=null,Ns=null;var Ge=[],ds=0,wu={},Ut=t=>t==="w"?"b":"w",dn=t=>t.side===R||t.scout||K==="over"||K==="plan"&&!O&&t.sc_&&!t.gone||!(t.hidden||t.dark||O&&K==="plan"&&!Ys);var bu={x:0,z:50,z0:0,yaw:0,tp:.3,tw:0},sn={...bu},br=340,vu=8.5;var xu=()=>innerWidth<innerHeight,us=t=>br*Math.pow(vu/br,t)*(xu()?1:.8);var Dn=0;var qg=new Oi;var Vr=t=>t.pow?5.4:8.4;function ra(t,e=t.men.length){if(t.siege){let u=[],p=t.gunN||1;for(let w=0;w<e;w++){let b=w%p,m=w/p|0;u.push([(b-(p-1)/2)*Vr(t)+[-1.25,1.25,-1.1,1.1,0][m%5]*(t.pow?1:1.75),[.1,.1,-1.6,-1.6,-2.4][m%5]*(t.pow?1:1.7)-(m>4?1.4:0),m>1?1:0])}return u}let n=t.T.gap,i=t.form,a=e>1&&t.men[0]?.lead?1:0,s=e>3?1:0,o=e-a-s,r=[],h=i==="loose"?1.9:1,d=[];if(i==="square"){let u=Math.ceil(Math.sqrt(o));for(let p=o;p>0;p-=u)d.push(Math.min(u,p))}else if(i==="wedge"){let u=o,p=a?2:1;for(;u>0;)d.push(Math.min(p,u)),u-=p,p+=t.type==="horse"?2:1}else{let u=t.type==="horse"?3:t.type==="bow"?o>26?3:2:t.type==="guard"?3:o>40?5:o>22?4:3,p=Math.ceil(o/u);for(let w=o;w>0;w-=p)d.push(Math.min(p,w))}let c=n*(i==="square"?1.05:i==="wedge"?1.1:h),l=n*(i==="wedge"?.95:i==="square"?1.05:1.1*h),f=(d.length-1)/2*l;return a&&r.push([0,f+Math.max(1.15,l)]),d.forEach((u,p)=>{for(let w=0;w<u;w++)r.push([(w-(u-1)/2)*c,f-p*l,p])}),s&&r.push([0,-f-Math.max(1.05,l*.9)]),r}function Ts(t,e,n,i){t.x=t.gx=e,t.z=t.gz=n,i!==void 0&&(t.yaw=t.gyaw=i);let a=ra(t),s=Math.cos(t.yaw),o=Math.sin(t.yaw);t.men.forEach((r,h)=>{r.x=e+a[h][0]*s+a[h][1]*o+(r.jx||0),r.z=n-a[h][0]*o+a[h][1]*s+(r.jz||0),r.y=A.y(r.x,r.z),r.yaw=t.yaw})}function Mu(t,e,n,i,a=22){if(!A.slopeAt)return[t,e];let[s,o]=gs(n),r=s/2,h=Math.max(3,o/2),d=[t,e],c=1e9;for(let l=0;l<=a&&!(l*.22>c);l+=3)for(let f=0;f<(l?12:1);f++){let u=t+Math.sin(f*.5236)*l,p=e+Math.cos(f*.5236)*l;if(Math.abs(u)>Z-8||p*i<15||p*i>Q-8)continue;let w=1e9,b=-1e9;for(let v of[-1,-.5,0,.5,1])for(let M of[-1,0,1]){let y=A.y(u+v*r,p+M*h);w=Math.min(w,y),b=Math.max(b,y)}let m=l*.22+Math.max(0,b-w-1.6)*1.6+(A.wet(u,p)?20:0);for(let v of P)v!==n&&v.side===n.side&&v.set_&&Math.abs(v.x-u)<(gs(v)[0]+s)/2+1.5&&Math.abs(v.z-p)<(gs(v)[1]+o)/2+2&&(m+=14);m<c&&(c=m,d=[u,p])}return d}function ae(t,e,n,i,a){t.way=null,t.order="move",t.foe=null,t.feint=0;{let s=A.clear(N(e,-Z,Z),N(n,-Q,Q),3);t.gx=N(s?s.x:e,-Z,Z),t.gz=N(s?s.z:n,-Q,Q)}t.melee=!1,t.main=t.dash=null,t.run=!!i,t.gyaw=a??(T(e-t.x,n-t.z)>4?Math.atan2(e-t.x,n-t.z):t.yaw)}function re(t,e,n,i){e&&e.of_&&(e=e.of_),t.way=null,t.siege&&(i=1,n=!1),t.main=t.dash=null,t.melee=i===2,t.only=i===1,t.order="attack",t.foe=e,t.feint=0,t.run=!!n}var fs=8;function Wr(t,e){if(!Nt(t))return;let n=e.foe!==void 0?P[e.foe]:null,i=t.main,a=i&&(i.foe?V(i.foe):!0);if(!(t.order!=="hold"&&t.order!=="attack"&&t.order!=="move")){{let s=n||e,o=T(s.x-t.x,s.z-t.z);if(o>t.T.range+2){if(n)re(t,n,!0,1);else{let r=(t.T.range-5)/o;ae(t,e.x+(t.x-e.x)*r,e.z+(t.z-e.z)*r,!0,Math.atan2(e.x-t.x,e.z-t.z)),t.then={x:e.x,z:e.z}}return}}t.order="hold",t.foe=null,t.melee=t.only=!1,t.gx=t.x,t.gz=t.z,n&&a&&i.foe!==n&&!e.stay?t.dash={foe:n,n:t.siege?1:2}:(t.main=n?{foe:n}:{x:e.x,z:e.z},t.dash=null),t.volley=Math.min(t.volley??-9,x-t.T.every*.75),t.gt&&(t.gt=t.gt.map((s,o)=>Math.min(s,x+1+o)))}}function Ss(t){let e=i=>i&&V(i)&&!xe(i)&&T(i.x-t.x,i.z-t.z)<t.T.range+4;if(t.dash){if(t.dash.n>0&&e(t.dash.foe))return t.dash.foe;t.dash=null}let n=t.main;if(!n)return t.order==="attack"?t.foe:null;if(n.foe)return V(n.foe)?e(n.foe)?n.foe:null:(t.main=null,null);if(T(n.x-t.x,n.z-t.z)>t.T.range+4)return null;if(!n.t||x>n.t){n.t=x+.4;let i=[];if(ln(n.x,n.z,fs,a=>{a.r.side!==t.side&&!a.dead&&T(a.x-n.x,a.z-n.z)<fs&&i.push(a)}),!i.length)for(let a=0;a<6;a++){let s=C(0,6.28),o=Math.sqrt(Math.random())*fs*.8;i.push({x:n.x+Math.sin(s)*o,z:n.z+Math.cos(s)*o,vx:0,vz:0,bare:1})}n.men=i}return{x:n.x,z:n.z,men:n.men,morale:0,form:"line",place:1}}var Es=t=>{t.dash&&t.dash.n--},As=t=>t.T.every*(t.rapid?.55:1);var Nt=t=>t.ammo>0&&(t.type==="bow"||t.C==="harch");function De(t){t.way=null,t.main=t.dash=null,t.melee=!1,t.order="hold",t.foe=null,t.feint=0,t.gx=t.x,t.gz=t.z,t.gyaw=t.yaw}function _u(t){let e=null,n=1e9;for(let i of[...A.woods,...t.mt?[]:A.tall]){let a=T(i.x-t.x,i.z-t.z);a<n&&Math.abs(i.x)<Z&&Math.abs(i.z)<Q&&(n=a,e=i)}if(e){let i=P.filter(a=>a!==t&&a.side===t.side&&T(a.gx-e.x,a.gz-e.z)<e.r*.7).length;ae(t,e.x+(i?i%2?6:-6:0),e.z+(i?3:0),n<40,we(t)?Math.atan2(we(t).x-e.x,we(t).z-e.z):t.yaw),t.order="hide"}return e}function Tu(t){let e=we(t),n=e?Math.atan2(t.x-e.x,t.z-e.z):t.yaw+Math.PI;t.order="feint",t.feint=x,t.run=!0,t.foe=null,t.gx=N(t.x+Math.sin(n)*40,-Z,Z),t.gz=N(t.z+Math.cos(n)*40,-Q,Q),t.gyaw=n+Math.PI;for(let i of t.men)i.foe=null}var V=t=>t.men.length>0&&t.order!=="rout"&&!t.gone,we=(t,e)=>{let n=null,i=1e9;for(let a of P)if(a.side!==t.side&&V(a)&&(e||!xe(a))){let s=T(a.x-t.x,a.z-t.z);s<i&&(i=s,n=a)}return n},qr=(t,e,n)=>{let i=t.side==="w"?1:-1,a=e?Math.atan2(t.x-e.x,t.z-e.z):i>0?0:Math.PI,s=Math.sin(a),o=Math.cos(a)+i*.45,r=T(s,o)||1;return[N(t.x+s/r*n,-Z+4,Z-4),N(t.z+o/r*n,-Q+4,Q-4)]},Su=t=>{let e=we(t);return e?T(e.x-t.x,e.z-t.z):1e9};function Eu(t,e){let n=P.filter(i=>i!==t&&i.side===t.side&&i.type==="foot"&&i.st==="attack"&&V(i)&&!i.busy&&i.order!=="rout").map(Su).filter(i=>i<1e8).sort((i,a)=>i-a);return n.length<2?!1:(t.togT===void 0&&(t.togT=x),x-t.togT<40&&n[n.length>>1]-e>(t.mt?-4:9))}var Xr=t=>Us(t)&&t.order==="hold"&&t.st&&t.st!=="attack"&&t.post&&T(t.post.x-t.x,t.post.z-t.z)<8,Au=t=>{if(t.wn!==t.men.length){t.wn=t.men.length,t.wr=0;for(let e of ra(t))t.wr=Math.max(t.wr,T(e[0],e[1]))}return t.wr},Us=t=>t.side==="w"||!!O;function ku(t){if(t.order==="hide"&&t.spd<.3&&T(t.gx-t.x,t.gz-t.z)<3&&(t.order="hold",t.sneak=1,t.post={x:t.x,z:t.z,yaw:t.yaw}),t.order!=="hold"||t.busy||x<(t.stT||0))return;t.stT=x+.35;let e=we(t),n=e?T(e.x-t.x,e.z-t.z):1e9,i=Nt(t),a=t.post||={x:t.x,z:t.z,yaw:t.gyaw};if(t.st==="attack"){if(t.siege&&!i)return;if(e&&n>36&&(!i||t.mt)&&t.type!=="guard"&&Eu(t,n)){t.stT=x+.6;return}if(e)if(i&&!t.mt)n>t.T.range-1&&re(t,e,!0,1);else{let l=e;if(t.mt){let f=P.filter(u=>u.side!==t.side&&V(u)&&dn(u)).map(u=>[T(u.x-t.x,u.z-t.z)+(u.siege?-44:u.type==="bow"?-30:u.busy?-20:0)+(u.T.hz&&!u.busy?25:0),u]).sort((u,p)=>u[0]-p[0])[0];f&&n>9&&(l=f[1])}else if(n>14){let f=P.filter(u=>u.side!==t.side&&V(u)&&dn(u)).sort((u,p)=>Math.abs(u.x-t.x)*1.3+Math.abs(u.z-t.z)-Math.abs(p.x-t.x)*1.3-Math.abs(p.z-t.z))[0];f&&(l=f)}re(t,l,n<26,i?0:2)}else{let l=we(t,!0);l&&!t.siege&&ae(t,l.x+C(-14,14),l.z+C(-14,14),!1)}return}if(Us(t)){T(a.x-t.x,a.z-t.z)>(t.busy?8:3.5)&&(t.post={x:t.x,z:t.z,yaw:t.yaw});return}if(t.st==="skirm"&&i){if(t.C==="harch"){n<95&&re(t,e,!0,0);return}if(e&&n<(e.mt?32:20)){let[l,f]=qr(t,e,25);T(l-t.x,f-t.z)>9&&(ae(t,l,f,!0,Math.atan2(e.x-l,e.z-f)),t.post=null);return}if(e&&n>t.T.range-2){let l=t.T.range*.85/n;ae(t,e.x+(t.x-e.x)*l,e.z+(t.z-e.z)*l,!1,Math.atan2(e.x-t.x,e.z-t.z)),t.post=null}return}let s=t.hidden&&t.sneak,o=t.rules.some(l=>l.when==="signal"&&!l.off),r=null;if(!s&&!o){let l=t.mt?40:t.type==="guard"?16:30;for(let f of P)if(f.side===t.side&&f!==t&&f.busy&&V(f)){let u=T(f.x-t.x,f.z-t.z);u<l&&(l=u,r=f)}}let h=()=>{let l=null,f=24;for(let u of P)if(u.side!==t.side&&V(u)&&u.busy&&!xe(u)){let p=T(u.x-r.x,u.z-r.z);p<f&&(f=p,l=u)}return l};if(i&&!t.mt){!t.siege&&!t.keep&&r&&e&&n>t.T.range-1&&n<t.T.range+40&&(re(t,e,!0,1),t.leash=1);return}if(t.siege||t.keep&&t.shoots)return;if(r&&!t.keep){let l=h();if(l&&T(l.x-a.x,l.z-a.z)<(t.mt?72:54)){re(t,l,!0,i?0:2),t.leash=t.mt?2.2:1.7;return}}let d=we(t,!0);(d?T(d.x-t.x,d.z-t.z):1e9)<(t.keep?11:s||o?14:t.type==="guard"?13:t.mt?34:25)?(re(t,d,!0,i?0:2),t.leash=t.keep?.35:1):T(a.x-t.x,a.z-t.z)>3.5&&(ae(t,a.x,a.z,!1,a.yaw),t.post=a)}var Cu={start:"the battle begins",charge:"they charge us",near:"they come close",shot:"they shoot at us",flank:"they hit our side",half:"we lose half our men",run:"they run away",empty:"we run out of shots",king:"our King is attacked",signal:"I give the signal"},Ru={tunnel:"Through the tunnel",way:"Follow the arrow",charge:"Charge",go:"Take a position",attack:"Attack",shoot:"Stand and shoot",back:"Fall back, then face them",square:"Form a square",hide:"Hide in the trees",feint:"Fake a retreat, then turn",king:"Go to the King"},Iu={start:1,half:1,empty:1,signal:1};var ei={w:-99,b:-99};function Pu(t,e){let n=we(t),i=n?T(n.x-t.x,n.z-t.z):1e9;if(e==="start")return x<4;if(e==="signal")return x-ei[t.side]<1.2;if(e==="near")return i<(t.shoots?32:26)&&n;if(e==="half")return t.men.length<t.n0*.5;if(e==="empty")return t.shoots&&t.ammo<=0;if(e==="flank")return x-(t.flanked??-99)<1.5&&(n||!0);if(e==="shot")return x-(t.hitT??-99)<1.5&&(t.hitBy&&V(t.hitBy)&&!t.hitBy.hidden?t.hitBy:n||!0);if(e==="charge"){let a=null,s=1e9;for(let o of P){if(o.side===t.side||!V(o)||xe(o))continue;let r=T(o.x-t.x,o.z-t.z);r>(o.mt?66:44)||r>=s||(o.order==="attack"&&o.foe===t&&!(o.shoots&&o.ammo>0&&!o.mt)||o.spd>o.T.walk*1.25&&Math.abs(Fe(Math.atan2(t.x-o.x,t.z-o.z)-o.yaw))<.4)&&(a=o,s=r)}return a}if(e==="run"){let a=null,s=60;for(let o of P)if(o.side!==t.side&&o.order==="rout"&&!o.gone&&o.men.length){let r=T(o.x-t.x,o.z-t.z);r<s&&(s=r,a=o)}return a}if(e==="king"){let a=P.find(s=>s.side===t.side&&s.type==="guard");return a&&V(a)&&(a.busy||x-(a.hitT??-99)<1.5)&&(we(a)||!0)}return null}function zu(t,e){t.sneak=0,t.form==="square"&&(t.form="line");let n=e.p.map(a=>({x:a[0],z:a[1]})),i=e.foe!==void 0?P[e.foe]:null;if(t.st="hold",t.flee=e.flee?1:0,t.hit=e.hit?1:0,t.goFoe=i&&V(i)?i:null,t.goRun=e.run,!n.length){t.goFoe&&re(t,t.goFoe,!0,Nt(t)&&!t.mt?1:2);return}Kr(t,n)}function Kr(t,e){let n=e[0],i=e[1]||t.goFoe&&{x:t.goFoe.x,z:t.goFoe.z},a=t.goFoe,s=!i,o=we(t),r=s&&o&&T(o.x-n.x,o.z-n.z)<70&&t.shoots||s&&t.flee&&o?Math.atan2(o.x-n.x,o.z-n.z):i?Math.atan2(i.x-n.x,i.z-n.z):void 0;ae(t,n.x,n.z,t.goRun||t.mt,r),t.way=e,t.goFoe=a,t.post=s?{x:t.gx,z:t.gz,yaw:t.gyaw}:null}function Lu(t){let e=t.goFoe&&V(t.goFoe)?t.goFoe:null,n=T(t.gx-t.x,t.gz-t.z);if(e&&!xe(e)&&T(e.x-t.x,e.z-t.z)<(Nt(t)&&!t.mt?t.T.range-4:t.way.length>1?15:30)){re(t,e,!0,Nt(t)&&!t.mt?1:2);return}t.way.length>1?n<(t.mt?7:4.5)&&Kr(t,t.way.slice(1)):n<(e?5:1)&&(t.way=null,t.flee=0,e?re(t,e,!0,Nt(t)&&!t.mt?1:2):t.hit&&(t.hit=0,t.order="hold",t.st="attack",t.stT=0))}function Hu(t){if(t.side==="w"&&t.rules.length&&(Bs=x),!t.rules?.length||x<(t.rT||0))return;t.rT=x+.2;let e=x-(t.cmdT??-99)<3;for(let n of t.rules){let i=Pu(t,n.when);if(n.off){if(Iu[n.when])continue;i?n.clr=0:n.clr?x-n.clr>5&&x-n.t>9&&(n.off=0):n.clr=x;continue}if(i&&(!e||n.when==="signal")){Du(t,n,i===!0?null:i);return}}}function Du(t,e,n){t.sneak=e.do==="hide"?1:0,e.off=1,e.t=x,e.clr=0,t.then=null,t.cap=99,t.leash=0;let i=n||we(t),a="";if(e.do==="way")e.when==="near"&&(t.fled_=x),zu(t,e),a=e.when==="start"?"":e.foe!==void 0?"Going in":"On the move";else if(e.do==="go")e.when==="near"&&(t.fled_=x),ae(t,e.x,e.z,!0,i?Math.atan2(i.x-e.x,i.z-e.z):t.yaw),t.st="hold",t.post={x:t.gx,z:t.gz,yaw:t.gyaw},a="Taking position";else if(e.do==="attack"){let s=e.foe!==void 0&&P[e.foe]&&V(P[e.foe])?P[e.foe]:i;t.form==="square"&&(t.form="line"),t.st="attack",t.post=null,s&&s.order!=="rout"?re(t,s,!0,Nt(t)?t.mt?0:1:2):s&&ae(t,s.x,s.z,!0),a="Attacking"}else if(e.do==="tunnel")Kf(t),a="Into the tunnel";else if(e.do==="charge"){let s=n||up(t);t.form==="square"&&(t.form="line"),t.st="hold",t.post=null,s&&re(t,s,!0,2),a="Charging"}else if(e.do==="shoot")De(t),t.st="hold",t.post=null,i&&Nt(t)&&T(i.x-t.x,i.z-t.z)<t.T.range&&Wr(t,{foe:i.id}),a="Shooting";else if(e.do==="back"){let[s,o]=qr(t,i,32);ae(t,s,o,!0,i?Math.atan2(i.x-s,i.z-o):t.yaw),t.st==="attack"&&(t.st="hold"),t.post={x:t.gx,z:t.gz,yaw:t.gyaw},a="Falling back"}else if(e.do==="square")De(t),t.T.forms.includes("square")&&(t.form="square"),t.st="hold",t.post=null,a="Square";else if(e.do==="hide")_u(t),t.st="hold",t.post=null,a="Into cover";else if(e.do==="feint")Tu(t),a="Fake retreat";else if(e.do==="king"){let s=P.find(o=>o.side===t.side&&o.type==="guard");if(s&&V(s)){let o=t.id%2?1:-1,r=s.x+Math.cos(s.yaw)*12*o,h=s.z-Math.sin(s.yaw)*12*o;ae(t,r,h,!0,i?Math.atan2(i.x-r,i.z-h):s.yaw),t.st="hold",t.post={x:t.gx,z:t.gz,yaw:t.gyaw}}a="To the King"}t.side===R?(a&&le(a,t),j("mail",t,.5,1)):O&&Ge.push(["r",t.id,t.rules.indexOf(e),a,t.st])}var Fu=t=>(t||[]).slice(0,6).filter(e=>e&&Cu[e.when]&&Ru[e.do]&&(e.do!=="go"||isFinite(e.x)&&isFinite(e.z))&&(e.do!=="way"||Array.isArray(e.p))).map(e=>({when:e.when,do:e.do,...e.do==="go"?{x:N(+e.x,-Z+3,Z-3),z:N(+e.z,-Q+3,Q-3)}:{},...e.do==="way"?{p:e.p.slice(0,24).map(n=>[N(+n[0]||0,-Z+3,Z-3),N(+n[1]||0,-Q+3,Q-3)]),run:e.run?1:0,...e.flee?{flee:1}:{},...e.hit?{hit:1}:{}}:{},...Number.isInteger(e.foe)?{foe:e.foe}:{},off:e.off?1:0,t:e.t||0}));var ot=!1,Bt=1,Nu=t=>{t.gx=t.x,t.gz=t.z,t.gyaw=t.yaw,t.order="hold",t.trig=null,t.post=null,t.cmdT=-99,t.stT=0;for(let e of t.rules)e.off=0},Uu=t=>t.siege||Bt===1?t.n0:Math.max(3,Math.round(t.n0/Bt));var Bu=["p","c","up","mt","siege","elite","pow","j","C","wpn","id_","jv","id","i","side","type","T","form","x","z","yaw","n0","ammo","shoots","st","sneak","keep","wait","when","morale","gunN","role","fake","gone","dbl"];function Yr(t,e){let n={w:{},b:{}},i=P.map(a=>{let s={};for(let r of Bu)s[r]=a[r];s.rules=Fu(a.rules);let o=t&&t.find(r=>r.id===a.id);a.side!==R&&!a.gone&&K==="plan"&&(dn(a)?a.fake&&!a.out_&&(s.fake=0):a.fake?s.gone=!0:a.gs&&([s.x,s.z,s.yaw]=a.gs),s.dbl=0),s.hid=a.side===R&&a.men.some(r=>r.real)?1:0,o&&Object.assign(s,{sneak:0,keep:!1,form:"line"},o),s.mk=[...new Map(a.men.map(r=>[r.kind,[r.kind,r.key,r.C,r.lead]])).values()];for(let r of a.men)n[a.side][r.key]||=Object.fromEntries(Object.entries(si[a.side].kinds[r.key].c).map(([h,d])=>[h,{d:d.d,loop:d.loop}]));return s});return{sk:{w:Mt.w?.sk,b:Mt.b?.sk},works:[...Pr("w").map(a=>["w",...a]),...Pr("b",0,1).map(a=>["b",...a])],gold:{w:de.w,b:50},chests:Object.fromEntries(Object.entries(un).map(([a,s])=>[a,{x:s.x,z:s.z}])),nat:oa,lvl:he,set:!!Ns,R:i,clips:n,trap:e||null}}function jr(t,e){ot=!0,Bt=t.few||1,oa=t.nat;for(let c of["w","b"])Mt[c]=t.sk&&t.sk[c]?{sk:t.sk[c]}:null;he=t.lvl,Ns=t.set?{land:{}}:null,R="w",O=null,ne||={fx:{emit(){},dust(){},sparks(){}},play(){},camera:{position:{x:0,y:900,z:0}}};let n=(c,l)=>Math.min(e.H_-1,Math.max(0,l+Q+14|0))*e.W_+Math.min(e.W_-1,Math.max(0,c+Z+14|0)),i=c=>(l,f)=>(e.b[n(l,f)]&c)>0;A={grid:e,y:(c,l)=>e.y[n(c,l)],wood:i(1),grass:i(2),wet:i(4),cover:i(8),dirt:i(16),clear:yr(e.walls),walls:e.walls,woods:e.woods,tall:e.tall,big:e.big,town:e.town,hill:e.hill,river:e.river,bridge:e.bridge,rd:()=>99},si={w:{kinds:{}},b:{kinds:{}}};for(let c of["w","b"])for(let l in t.clips[c])si[c].kinds[l]={c:t.clips[c][l]};P=[],_t=[],dt=[],ta=[],ii.length=0,ni.clear(),x=0,xt=null,Bs=-99,oi={w:0,b:0},K="fight",ei.w=ei.b=-99,$r=0,ks=1e9;for(let c of t.R){let l={...c,T:{...c.T},rules:c.rules.map(w=>({...w})),men:[],order:"hold",foe:null,run:!1,hidden:!1,seen:0,shot:-99,eng:-99,disorder:0,ambush:0,feint:0,spd:0,vn:0,post:null,first:null,gx:c.x,gz:c.z,gyaw:c.yaw},f=l.gone?0:Uu(l),u=c.mk.filter(w=>w[3]),p=c.mk.find(w=>!w[3])||c.mk[0];l.n0=f;for(let w=0;w<f;w++){let[b,m,v,M]=w<u.length?u[w]:p,y={r:l,k:w,kind:b,key:m,C:v,lead:M,x:0,y:0,z:0,yaw:l.yaw,vx:0,vz:0,hp:M?420:100*C(.85,1.15),clip:"idle",t:C(0,4),prev:null,pt:0,mix:1,sp:C(.92,1.08),sc:1,tint:1,cd:C(0,1.5),foe:null,look:C(0,.4),dead:0,busy:0,w:1};l.men.push(y),_t.push(y)}P.push(l),l.id=P.length-1,Ts(l,l.x,l.z,l.yaw),l.hidden=A.wood(l.x,l.z),l.cx=l.x,l.cz=l.z,l.sAt=-99,l.dark=!1,l.hid&&l.men[0]&&(l.men[0].real=1,l.men[0].hp=420),Nu(l)}de={...t.gold},un={};for(let c in t.chests)un[c]={...t.chests[c],t:0,gone:0};zs={},ea={},He=[],rn=[],$i=Zi=Qi=0,me=[],Nf=0,A.y0=null;for(let[c,...l]of t.works||[])Of(c,...l);Zf(),hn={w:ut("w"),b:ut("b")},_s=cf();let a=0,s=0,o=P.some(c=>c.side==="w"&&c.rules.some(l=>l.when==="signal")),r=C(-2.5,5);for(let c=0;c<2600&&K==="fight";c++){if(Xu(.1),ta.length=0,o&&!a&&c%5===0){let l=P.filter(b=>b.side==="b"&&V(b)&&!b.siege&&b.type!=="guard"),f=t.trap,u=0,p=0;for(let b of l)p+=b.men.length,(f?T(b.x-f.x,b.z-f.z)<f.r:P.some(m=>m.side==="w"&&V(m)&&T(m.x-b.x,m.z-b.z)<22))&&(u+=b.men.length);let w=P.some(b=>b.side==="w"&&b.busy&&!b.shoots&&V(b));w&&!s&&(s=x),w||(s=0),(u>p*.3||x>100||s&&x-s>6)&&(a=x+Math.max(.1,r))}if(a&&a>0&&x>a&&(ei.w=x,a=1e9),c===900)for(let l of P)l.side==="w"&&V(l)&&!l.keep&&l.type!=="guard"&&!l.siege&&(l.st="attack")}let h=ut("w")/hn.w,d=ut("b")/hn.b;return{win:K==="over"?xt==="w"?1:0:h>d?1:0,a:h,b:d,T:x}}var vr={};function le(t,e,n){if(ot||K==="fight"&&(lt.some(s=>s.e.textContent===t)||lt.length>1&&!/King/.test(t)))return;O&&R==="w"&&K==="fight"&&Ge.push(["s",t,e.id,n?1:0]);let i=/break|King|Rall/.test(t)?t+e.id:t+n;if(performance.now()-(vr[i]||-1e5)<7e3||lt.some(s=>s.r===e&&s.t<1.2&&!/King|break/.test(t)))return;vr[i]=performance.now();for(let s=lt.length-1;s>=0;s--)lt[s].r===e&&(lt[s].e.remove(),lt.splice(s,1));let a=document.createElement("div");a.className="say"+(n?" bad":""),a.textContent=t,q("says").append(a),lt.push({e:a,r:e,t:0,w:a.offsetWidth/2+10}),lt.length>3&&lt.shift().e.remove()}var Xg=sa();var xr={};function j(t,e,n,i,a=.12){if(ot)return;O&&R==="w"&&e&&Ge.length<40&&K!=="plan"&&Ge.push(["n",t,+e.x.toFixed(1),+e.z.toFixed(1),n,+(i||1).toFixed(2)]);let s=performance.now()/1e3;(xr[t]||0)>s||(xr[t]=s+a,ne.play(t,e&&sa(e.x,e.y??A.y(e.x,e.z),e.z),n,i))}function pe(t,e,n=.16,i=0){t.clip!==e&&(t.prev=t.clip,t.pt=t.t,t.clip=e,t.t=i,t.mix=n?0:1,t.fade=n)}var Fn={king:["idle","walk"],queen:["uidle","walk"],bishop:["uidle","swalk"]},ps={king:["slash"],queen:["slash"],bishop:["slash"],sword:["slash","slash","attack2"],gun:["slash","attack2"],jav:["slash","attack2"],bow:["slash"],longbow:["slash"],pike:["thrust"],spear:["thrust"],pole:["chop","chop","thrust"],lance:["thrust","thrust","slash"],sabre:["slash","rear"],harch:["slash"]},Jr={pike:1,spear:1,pole:1},Ou=(t,e)=>{let n=si[t.r.side].kinds[t.key].c;return(n[e]||n.slash)?.d||1};function Gu(t,e){return K==="over"&&xt===e.side?"cheer":Fn[t.kind]?Fn[t.kind][0]:Jr[t.C]?e.rdy?t.C==="pike"&&(e.sl?.[t.i]?.[2]||0)>0&&!t.foe?"slant":"level":"idle":t.C==="gun"?e.aim&&!t.near&&!t.foe?x-(t.shotT??-99)<e.T.every*2-1.5?"load":"ready":"idle":t.C==="jav"&&e.rdy&&!e.jv&&e.type!=="bow"?"level":"idle"}function Vu(t,e){return Fn[t.kind]?Fn[t.kind][1]:Jr[t.C]&&e.rdy?t.C==="pike"&&(e.sl?.[t.i]?.[2]||0)>0?"swalk":"lwalk":"walk"}function ft(t,e,n,i){if(t.dead)return;t.hp-=e;let a=t.r;if(n&&n.r.shoots&&T(n.x-t.x,n.z-t.z)>6&&(a.hitT=x,a.hitBy=n.r),n&&n!==t&&T(n.x-t.x,n.z-t.z)<5&&(a.strT=x),t.hp>0){t.kind!=="mounted"&&t.busy<=0&&Math.random()<.5&&(pe(t,"impact",.08),t.busy=.45);return}Wu(t,i),n&&(n.r.morale=Math.min(n.r.T.mor,n.r.morale+.8),n.r.kills=(n.r.kills||0)+1)}function Wu(t,e){let n=t.r;if(t.dead=x,t.foe=null,pe(t,t.kind==="mounted"||t.kind==="king"?"death":Math.random()<.4?"death2":Math.random()<.5?"death3":"death",.12),si[n.side].kinds[t.key].c[t.clip]||(t.clip="death"),n.men.splice(n.men.indexOf(t),1),Os(),ue.any&&cn(t.x,t.z)){let i=t.y;for(let a=0;a<22&&cn(t.x,t.z);a++){let s=A.y(t.x+.8,t.z)-A.y(t.x-.8,t.z),o=A.y(t.x,t.z+.8)-A.y(t.x,t.z-.8),r=T(s,o)||1;t.x-=s/r,t.z-=o/r}t.h=Math.max(.1,i-A.y(t.x,t.z)),t.vy=0}if(ta.push(t),n.fake||oi[n.side]++,j("hurt",t,.4,C(.7,1.1),.25),Math.random()<.5&&j("mail",t,.5,C(.8,1.1),.3),ne.fx.dust({x:t.x,y:t.y,z:t.z},2,.6),e&&t.kind!=="mounted"){let i=Math.atan2(t.x-e.x,t.z-e.z),a=t.shove||0;t.vx=Math.sin(i)*(2.2+a*.8),t.vz=Math.cos(i)*(2.2+a*.8),a>2&&(t.vy=1.8+a*.62,t.h=.05)}if(n.morale-=50/n.n0*(x-n.flanked<4?1.5:1),t.kind==="king"&&n.dbl){n.dblK=1,n.side!==R&&rn.push("The man in their crown was a double."),le(n.side===R?"They killed the double":"That was not the King",n,n.side!==R);for(let i of P)i.side===n.side&&(i.morale-=6)}else if(eh(t)){le("The King has fallen",n,n.side===R);for(let i of P)i.side===n.side&&(i.morale-=45)}n.men.length||(n.gone=!0)}var ti=3,ni=new Map,qu=(t,e)=>(t/ti+200|0)*1e3+(e/ti+200|0);function ln(t,e,n,i){let a=Math.ceil(n/ti),s=t/ti+200|0,o=e/ti+200|0;for(let r=s-a;r<=s+a;r++)for(let h=o-a;h<=o+a;h++){let d=ni.get(r*1e3+h);if(d)for(let c of d)i(c)}}function Xu(t){if(x+=t,O&&R==="b")return bp(t);ni.clear();for(let e of P)for(let n of e.men){let i=qu(n.x,n.z),a=ni.get(i);a?a.push(n):ni.set(i,[n])}if(K==="fight"){for(let e of P)e.gone||Yu(e,t);_s&&_s(t),me.length&&Jf(t),oh(t),ah(t),Df(t),Hs(t)}for(let e of P)if(!e.gone&&!e.under){let n=0,i=0;for(let a of e.men)ef(a,e,t),n+=a.x,i+=a.z}K==="fight"&&Ku(t),Zr(t),K==="fight"&&rf(),O&&(ds-=t,ds<=0&&(ds=.11,Ge.length&&(O.send({t:"ev",l:Ge}),Ge=[]),O.snap(wp())))}var Mr=t=>t.men.length*t.T.atk*Math.sqrt(t.T.arm)*(.45+.55*N(t.morale/t.T.mor,0,1))*(t.disorder>0?.7:1)*(t.form==="square"?1.15:t.form==="loose"?.75:1);function Ku(t){for(let e of P){if(e.side!=="w"||!e.busy||e.order==="rout"||e.gone)continue;let n=null,i=13;for(let l of P)if(l.side==="b"&&l.busy&&l.order!=="rout"&&!l.gone){let f=T(l.cx-e.cx,l.cz-e.cz);f<i&&(i=f,n=l)}if(!n)continue;let a=n.cx-e.cx,s=n.cz-e.cz,o=T(a,s)||1,r=(A.y(e.cx,e.cz)-A.y(n.cx,n.cz))*.12,h=N(Math.log(Mr(e)/Math.max(.1,Mr(n)))*.55+r,-.6,.6)*(.7+.5*Math.sin(x*1.3+e.id)),d=a/o*h*t,c=s/o*h*t;for(let l of[e,n]){for(let f of l.men)f.x+=d,f.z+=c;l.x+=d,l.z+=c,l.order==="hold"&&(l.gx+=d,l.gz+=c)}if(Math.abs(h)>.22&&Math.random()<t*2){let l=h>0?n:e;l.morale-=.35}if(e.dT=(e.dT||0)-t,e.dT<0){e.dT=C(.25,.5);let l=e.men[Math.random()*e.men.length|0];l&&ne.fx.dust({x:(l.x+n.cx)/2,y:l.y,z:(l.z+n.cz)/2},2,1.5)}}}function Yu(t,e){let n=t.men.length;if(!n)return;if(t.under){t.busy=!1,t.aim=null;return}let i=0,a=0,s=0;for(let m of t.men)i+=m.x,a+=m.z,m.foe&&m.near&&s++;let o=i/n,r=a/n;t.cx=o,t.cz=r,s>n*.12&&(t.eng=x);let h=x-t.eng<1.2;t.busy=h,t.disorder=Math.max(0,t.disorder-e),t.wind=N((t.wind??100)+e*(Me(t.side,"march")?.5:1)*(h?-1.3:t.run&&t.spd>2.5?t.mt?-1.9:-3.2:t.spd>.5?.6:2.6),0,100);let d=A.wood(o,r)||!t.mt&&A.grass(o,r),c=1e9;for(let m of P)m.side!==t.side&&m.men.length&&(c=Math.min(c,T((m.cx??m.x)-o,(m.cz??m.z)-r)));t.rdy=c<(t.rdy?34:28)&&!t.hidden||h||t.form==="square";let l=t.hidden;if(t.cover=d,t.hidden=d&&t.order!=="rout"&&!h&&x-t.shot>7&&c>(Me(t.side,"guer")?7:13)&&!(t.run&&t.spd>2.5&&c<40),t.hidden=$f(t),t.fake&&t.order!=="rout"&&K==="fight"&&(c<(Me(t.side,"fox")?15:23)||n<t.n0*.84)){Cf(t);return}if(l&&!t.hidden&&t.order==="attack"&&(t.ambush=x),l&&!t.hidden&&t.side!==R&&c<40&&K==="fight"&&le("Ambush",t,!0),t.trig&&t.order==="hold"&&c<46){let m=t.trig;carry(t,m),t.run=!0,t.side===R&&le("Now",t),j("yell"+(1+Math.random()*4|0),t,.8,1)}h||(t.morale=Math.min(t.T.mor*(.55+.45*n/t.n0)+12,t.morale+e*1.6));let f=P.find(m=>m.side===t.side&&m.type==="guard");if(f&&f.men[0]?.kind==="king"&&T(f.x-t.x,f.z-t.z)<22&&(t.morale+=e*.9),t.order==="rout"){let m=t.side==="w"?1:-1;if(t.gx=t.x,t.gz=m*(Q+20),t.x=o,t.z=r,t.morale>48&&!t.fake&&c>26&&n>t.n0*.25&&(t.order="hold",t.x=o,t.z=r,De(t),t.disorder=6,le("Rallied",t,t.side!==R)),Math.abs(r)>Q+8){t.gone=!0,t.fled=n;for(let v of t.men)v.out=!0}return}if(t.morale<18&&x>3){t.order="rout",t.run=!0,t.foe=null,t.feint=0;for(let m of t.men)m.foe=null,m.near=!1;le(t.side===R?"Your men break":"They break",t,t.side===R),j("yell"+(1+Math.random()*4|0),t,.8,.9);for(let m of P)m.side===t.side&&m!==t&&T(m.x-t.x,m.z-t.z)<26&&(m.morale-=9);return}t.way&&t.order==="move"&&Lu(t);let u=t.gx,p=t.gz,w=t.gyaw,b=!0;if(t.leash&&t.order==="attack"&&!h&&t.post&&T(t.x-t.post.x,t.z-t.post.z)>36*t.leash&&De(t),t.order==="attack"){let m=t.foe,v=m&&V(m)&&xe(m)&&m.last&&T(m.last.x-o,m.last.z-r)>13?m.last:null,M=v||m;if(!m||!V(m)||!v&&xe(m)&&x-m.seen>4){let _=we(t);_&&T(_.x-t.x,_.z-t.z)<34&&(!Us(t)||t.st==="attack")?t.foe=_:(t.side===R&&t.st!=="attack"&&K==="fight"&&le(m&&V(m)&&xe(m)?"Lost sight of them":"Waiting for orders",t),De(t),t.x=o,t.z=r,t.gx=o,t.gz=r);return}xe(m)||(m.seen=x);let y=T(M.x-t.x,M.z-t.z);if(w=Math.atan2(M.x-t.x,M.z-t.z),t.only&&t.ammo<=0){De(t),le(t.siege||t.C==="gun"?"Out of powder":"Out of arrows",t,t.side===R),t.dry=1;return}if(t.C==="harch"&&t.ammo>0&&!h&&!t.melee){let _=Math.atan2(t.x-m.x,t.z-m.z),g=y<21?.35:.62,E=27;u=N(m.x+Math.sin(_+g)*E,-Z,Z),p=N(m.z+Math.cos(_+g)*E,-Q,Q),t.run=!0}else t.type==="bow"&&t.ammo>0&&!t.melee&&!v&&y<t.T.range-5&&!h?(t.gx=t.x,t.gz=t.z,b=!1,t.gyaw=w):(u=M.x,p=M.z,t.C==="jav"&&x<(t.hold||0)&&(b=!1),y<(t.mt?34:t.C==="pike"||t.C==="jav"&&t.jv?0:17)&&(t.run||j("yell"+(1+Math.random()*4|0),t,.9,C(.85,1)),t.run=!0),(y<2.5||h)&&(b=!1));x-m.feint<9&&m.order==="feint"&&(t.disorder=8)}if(t.order==="feint"&&(T(t.gx-t.x,t.gz-t.z)<1.5||x-t.feint>11)){let v=we(t);t.feint=0,v&&T(v.x-t.x,v.z-t.z)<45?(re(t,v,!0),t.turned=x,le("About turn",t,t.side!==R),j("yell1",t,1,1)):De(t)}if(b&&!(h&&t.order!=="feint"&&t.order!=="move")){h||([u,p]=Gs(t,t.x,t.z,u,p));let m=u-t.x,v=p-t.z,M=T(m,v);if(M>.4){let y=Math.atan2(m,v),_=Fe(y-t.yaw),g=t.order!=="feint"&&M<6&&Math.abs(_)>1.8,E=(t.mt?1.5:1.1)*e;g||(t.yaw+=N(_,-E,E));let I=(A.y(t.x+m/M*2,t.z+v/M*2)-A.y(t.x,t.z))/2,L=t.lag||0,H=(t.run?t.T.run:Math.min(t.T.walk,t.cap||99))*(I>0?1-N(I*(t.mt||t.siege?1.5:1.15),0,t.siege?.86:.8):I<-.55?.55:1-I*.25)*(A.wood(t.x,t.z)?Me(t.side,"guer")?1:t.mt?.45:.8:A.wet(t.x,t.z)?t.mt?.5:.55:1)*(Math.abs(_)>.9&&!g?.25:1)*(L>4?.3:L>2.2?.65:1)*bf(t);t.spd+=(Math.min(H,M*1.6+.3)-t.spd)*Math.min(1,e*2),t.x+=m/M*t.spd*e,t.z+=v/M*t.spd*e}else{t.spd=0;let y=Fe(w-t.yaw);t.yaw+=N(y,-e*1.1,e*1.1),t.order==="move"&&Math.abs(y)<.1&&(t.order="hold")}}else{t.spd*=.9;let m=Fe(w-t.yaw);if(t.order==="attack"&&(t.yaw+=N(m,-e*.9,e*.9)),h){let v=o,M=r;if(Xr(t)){let y=o-t.post.x,_=r-t.post.z,g=T(y,_);g>3&&(v=t.post.x+y/g*3,M=t.post.z+_/g*3)}t.x+=(v-t.x)*e*.8,t.z+=(M-t.z)*e*.8,t.order==="hold"&&(t.gx=t.x,t.gz=t.z)}}if(t.st){if(t.then&&t.order==="hold"){let m=t.then;t.then=null,Wr(t,m)}Hu(t),ku(t)}else if(t.order==="hold"&&!h&&t.type!=="bow"&&t.C!=="harch"){let m=we(t,!0);m&&T(m.x-t.x,m.z-t.z)<(t.hidden?9:13)&&re(t,m,!0)}if(t.C==="jav"&&t.type!=="bow"&&t.jv>0&&!h&&t.order!=="feint"&&t.order!=="hide"&&x-(t.jT||-9)>2.5){let m=t.order==="attack"?t.foe:we(t,!0),v=m?T(m.x-t.x,m.z-t.z):99;if(v<t.T.range&&v>5){t.jv--,t.jT=x,t.hold=x+1.7,t.aim=m,t.gyaw=Math.atan2(m.x-t.x,m.z-t.z);for(let M of t.men)M.draw=x+C(0,.45);j("yell"+(1+Math.random()*4|0),t,.8,.9)}}if(t.C==="harch"&&(t.aim=null,t.ammo>0&&!h&&t.order!=="hide")){let m=null,v=t.T.range;for(let y of P)if(y.side!==t.side&&!xe(y)&&y.men.length&&y.order!=="rout"){let _=T(y.x-t.x,y.z-t.z);_<v&&(v=_,m=y)}let M=Ss(t);if(M&&(t.main||t.dash)&&(m=M),t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&c>26&&!t.main||(t.aim=m),t.aim&&x-(t.volley||-9)>As(t)){t.volley=x,t.ammo--,Es(t);for(let y of t.men)y.draw||(y.draw=x+C(0,1.6))}}if(t.siege)Ju(t,h);else if(t.type==="bow"&&t.ammo>0&&!h&&!t.melee&&t.spd<.4&&t.order!=="feint"&&t.order!=="hide"){let m=Ss(t);if(!m||T(m.x-t.x,m.z-t.z)>t.T.range+6){m=null;let v=t.T.range+N((A.y(t.x,t.z)-2)*1.5,0,10);for(let M of P)if(M.side!==t.side&&!xe(M)&&M.men.length&&M.order!=="rout"){let y=T(M.x-t.x,M.z-t.z);y<v&&!(M.busy&&y>24&&t.side===R&&!1)&&(v=y,m=M)}}if(t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&c>30&&!t.main&&!t.dash&&(m=null),t.aim=m,m){t.gyaw=Math.atan2(m.x-t.x,m.z-t.z);let v=Fe(t.gyaw-t.yaw);if(t.yaw+=N(v,-e*.8,e*.8),x-(t.volley||-9)>As(t)){t.volley=x,t.ammo--,t.vn++,Es(t);let M=t.C==="gun";for(let y of t.men)(!M||Fn[y.kind]||((t.sl?.[y.i]?.[2]||0)&1)!==(t.vn&1)||(t.sl?.[y.i]?.[2]||0)===1)&&(y.draw=x+(M?.05+.6*N(.5+(t.sl?.[y.i]?.[0]||0)*(t.vn&1?1:-1)/14,0,1)+C(0,.07):C(0,.5)))}}}else t.C!=="harch"&&!(t.C==="jav"&&x<(t.hold||0))&&(t.aim=null)}var ju=(t,e)=>{let n=(e-((t.gunN||1)-1)/2)*Vr(t),i=Math.cos(t.yaw),a=Math.sin(t.yaw);return[t.x+n*i,t.z-n*a]};function Ju(t,e){if(t.aim=null,e||t.ammo<=0||t.spd>.3||t.order==="rout")return;let n=Ss(t),i=n?T(n.x-t.x,n.z-t.z):1e9;if(!n||i>t.T.range+4||i<13){n=null;let s=1e9;for(let o of P)if(o.side!==t.side&&!xe(o)&&o.men.length&&o.order!=="rout"){i=T(o.x-t.x,o.z-t.z);let r=i-o.men.length*1.2+(o.busy?40:0);i<t.T.range&&i>13&&r<s&&(s=r,n=o)}}if(!n||t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&!t.main)return;t.aim=n,t.gyaw=Math.atan2(n.x-t.x,n.z-t.z);let a=Fe(t.gyaw-t.yaw);if(t.yaw+=N(a,-.012,.012),!(Math.abs(a)>.12))for(let s=0;s<t.gunN;s++)t.gt||=Array.from({length:t.gunN},(o,r)=>x+C(.6,1.4)+r*1.3),!(x<t.gt[s]||t.men.length/Bt<s*3/Bt+1)&&(t.gt[s]=x+As(t)*C(.9,1.15),t.ammo--,s===t.gunN-1&&Es(t),$u(t,s,n))}function $u(t,e,n){let i=n.men;if(!i.length)return;let a=i[Math.random()*i.length|0],[s,o]=ju(t,e),r=Math.atan2(a.x-s,a.z-o),h=T(a.x-s,a.z-o),d=(h*.035+.4)*(t.rapid?1.6:1),c=t.pow?h/62+.12:N(h/22,1.4,4.2),l=a.x+a.vx*c+C(-d,d),f=a.z+a.vz*c+C(-d,d),u=A.y(s,o)+(t.pow?1:4.6),p=A.y(l,f)+.3,w=s+Math.sin(r)*(t.pow?1.6:0),b=o+Math.cos(r)*(t.pow?1.6:0),m={x:w,y:u,z:b,vx:(l-w)/c,vz:(f-b)/c,vy:(p-u)/c+4.9*c,t:0,tt:c,side:t.side,by:null,k:t.pow?3:4,big:t.T.great};dt.push(m),t.shot=x,t.kick||=Array(t.gunN).fill(0),t.kick[e]=1,O&&R==="w"&&Ge.push(["a",...[w,u,b,m.vx,m.vy,m.vz,c].map(v=>+v.toFixed(2)),m.k,t.id,e]),Zu(m,r)}function Zu(t,e){if(t.k===3){let n=Math.sin(e),i=Math.cos(e),a=ne.fx;for(let s=0;s<5;s++)a.emit(1,{x:t.x+n*s*.4,y:t.y,z:t.z+i*s*.4,vx:n*7,vz:i*7,dr:4,life:C(.09,.17),s0:.7-s*.1,s1:1.4-s*.2,a:1.1,c:[5,2.7,1]});for(let s=0;s<9;s++)a.emit(0,{x:t.x+n*s*.45,y:t.y+C(-.1,.2),z:t.z+i*s*.45,vx:n*C(2,8)+.3,vy:C(.2,.8),vz:i*C(2,8)-.2,dr:2,life:C(4.5,9),s0:1.1,s1:C(6,11),a:C(.45,.68),c:[.8,.78,.74],w:C(-.2,.2)});j("boom",{x:t.x,z:t.z},1,C(.85,1.05),.08)}else j("swing1",{x:t.x,z:t.z},.9,.45,.1),j("slam",{x:t.x,z:t.z},.6,.7,.1)}function Qu(t){{let s=ne.fx,o=A.y(t.x,t.z),r=T(t.vx,t.vz)||1,h=t.vx/r,d=t.vz/r;for(let l=0;l<16;l++){let f=C(.3,1);s.emit(0,{x:t.x,y:o+.2,z:t.z,vx:h*C(0,5)+C(-2.4,2.4),vy:C(4,11)*f,vz:d*C(0,5)+C(-2.4,2.4),g:11,dr:.5,life:C(.8,1.5),s0:C(.35,.7),s1:C(1,2.2),a:C(.6,.9),c:l%3?[.27,.19,.11]:[.42,.32,.2]})}for(let l=0;l<9;l++)s.emit(0,{x:t.x+C(-.8,.8),y:o+.4,z:t.z+C(-.8,.8),vx:h*C(0,2)+C(-1.6,1.6),vy:C(.6,2.2),vz:d*C(0,2)+C(-1.6,1.6),dr:1.4,life:C(2.2,4.2),s0:1,s1:C(4,7),a:C(.25,.42),c:df});let c=T(t.x-ne.camera.position.x,t.z-ne.camera.position.z);c<70&&(Dn=Math.max(Dn,.28*(1-c/70)))}if(j("slam",t,.9,t.k===3?1.1:.75,.05),O&&R==="b")return;let e=(t.k===3?1.9:2.9)*(t.big?1.45:1),n=T(t.vx,t.vz)||1,i=new Set,a=(s,o,r)=>ln(s,o,e,h=>{if(h.dead||h.r.side===t.side||i.has(h))return;let d=T(h.x-s,h.z-o);if(!(d>e)&&(i.add(h),!(Bt>1&&Math.random()>1.08/Bt))){if(h.r.mt||(h.shove=t.k===3?6:5),ft(h,(t.k===3?170:200)*r*(1-d/e*.55)*(A.cover(h.x,h.z)?.6:1)*(t.side==="b"&&!O?[.7,.9,1.05,1.15][he]:1),null,{x:t.x-t.vx,z:t.z-t.vz}),h.dead){let c=P.find(l=>l.siege&&l.side===t.side);c&&(c.kills=(c.kills||0)+1)}h.r.morale-=1.6,h.r.hitT=x,h.r.hitBy=P.find(c=>c.siege&&c.side===t.side&&V(c))}});if(a(t.x,t.z,1),t.k===3)for(let s=1;s<4;s++)a(t.x+t.vx/n*s*2,t.z+t.vz/n*s*2,1-s*.2);for(let s of P)s.side!==t.side&&!s.gone&&T(s.x-t.x,s.z-t.z)<8&&(s.morale-=2.2)}function ef(t,e,n){t.t+=n*t.w,t.mix<1&&(t.mix=Math.min(1,t.mix+n/t.fade)),t.busy-=n,t.cd-=n,t.pt+=n;let i=e.T,a=e.order==="rout";if((!e.sl||e.slf!==e.form||e.sln!==e.men.length)&&(e.sl=ra(e),e.slf=e.form,e.sln=e.men.length,e.men.forEach((b,m)=>b.i=m),e.reform=x),t.look-=n,K==="fight"&&!a&&t.look<=0){t.look=C(.25,.5),t.foe&&(t.foe.dead||t.foe.r.gone)&&(t.foe=null);let b=e.order==="feint"||e.order==="move"&&!e.busy?x-(e.strT??-9)<1.5&&!e.flee?4.5:0:e.order==="attack"?e.C==="harch"&&e.ammo>0&&!e.busy?3:e.mt?12:9:e.busy?7:4.5,m=null,v=b,M=Xr(e)?Au(e)+4.5:0;b&&!(e.type==="bow"&&e.ammo>0&&!e.busy&&e.order!=="attack"&&b>4.5)&&ln(t.x,t.z,b,y=>{if(y.r.side===e.side||y.dead||M&&T(y.x-e.post.x,y.z-e.post.z)>M)return;let _=T(y.x-t.x,y.z-t.z)+(y.n||0)*.9;y===t.foe&&(_-=.8),_<v&&!(_>2.5&&Ps(t.x,t.z,y.x,y.z))&&(v=_,m=y)}),t.foe&&(t.foe.n=Math.max(0,(t.foe.n||0)-1)),t.foe=m,m&&(m.n=(m.n||0)+1)}let s=0,o=0,r=e.yaw,h=t.foe;t.near=!1;let d=e.sl[t.i]||[0,0],c=Math.cos(e.yaw),l=Math.sin(e.yaw),f=(e.run||e.busy||a?i.run:i.walk*1.35)*t.sp;if(a){let b=e.side==="w"?1:-1;s=Math.sin(t.k*7.3)*.5*f,o=b*f,r=Math.atan2(s,o)}else if(h){let b=h.x-t.x,m=h.z-t.z,v=T(b,m)||.01,M=Fn[t.kind]?1.3:h.r.mt?Math.max(i.reach,1.7):i.reach;if(r=Math.atan2(b,m),v>M){let y=Math.min(i.run*t.sp,v>5?99:1.2+(v-M)*2.2+(e.mt?3:0));s=b/v*y,o=m/v*y}!e.mt&&v>M+.4&&v<4.2&&x-(h.aT||-9)<.7&&x-(h.bT||-9)<.7&&h.a_!==t&&h.b_!==t&&(s=o=0,t.near=!0),v<M+.5&&(t.near=!0,h.a_===t||x-(h.aT||-9)>.7?(h.a_=t,h.aT=x):(h.b_===t||x-(h.bT||-9)>.7)&&(h.b_=t,h.bT=x),t.cd<=0&&t.busy<=0&&tf(t,h))}else{let[b,m]=yf(t,e,e.x+d[0]*c+d[1]*l+(t.jx||0),e.z-d[0]*l+d[1]*c+(t.jz||0)),v=A.clear(b,m,.55),M=(v?v.x:b)-t.x,y=(v?v.z:m)-t.z,_=T(M,y);if(t.off_=_,t.i===0&&(e.lag=0),e.lag=Math.max(e.lag||0,_),_>.12&&!(t.busy>0&&t.kind!=="mounted")){let g=Math.min(f*(_>2?1.25:1),_*2.4+e.spd*.9);s=M/_*g,o=y/_*g,T(s,o)>.9&&(_>.7||e.spd>.8)&&(r=Math.atan2(s,o))}else e.form==="square"&&(r=Math.atan2(b-e.x,m-e.z))}if(t.wp){let b=t.wp.x-t.x,m=t.wp.z-t.z,v=T(b,m),M=Math.max(T(s,o),1.4);v<.7||x>t.wp.t||h&&t.near||T(s,o)<.3?t.wp=null:(s=b/v*M,o=m/v*M,t.near||(r=Math.atan2(s,o)))}if(t.thru>x){let b=(t.thru-x)/1.25,m=Math.max(3.4,i.run*(.45+.55*b));s=Math.sin(t.td)*m,o=Math.cos(t.td)*m,r=t.td,ln(t.x+Math.sin(t.td)*1.1,t.z+Math.cos(t.td)*1.1,1.5,v=>{if(v.dead||v.r.side===e.side||t.tn<1||t.ts.has(v)||T(v.x-t.x-Math.sin(t.td)*1.1,v.z-t.z-Math.cos(t.td)*1.1)>1.5)return;if(t.ts.add(v),v.r.form==="square"||v.r.mt||v.r.T.hz&&Math.abs(Fe(t.td+Math.PI-v.yaw))<1){t.thru=0;return}t.tn--;let M=Math.sin(t.td),y=Math.cos(t.td),_=Math.sign((v.x-t.x)*y-(v.z-t.z)*M)||1;v.vx+=M*5+y*_*3.5,v.vz+=y*5-M*_*3.5,v.shove=6.5,v.r.morale-=.5,!v.lead&&Math.random()<.42&&ft(v,60,t,t),!v.dead&&v.busy<=0&&(pe(v,"impact",.06),v.busy=.6),ne.fx.dust(v,3,1)})}let u=e.mt?e.busy?1.95:1.35:e.busy?.98:.62;ln(t.x,t.z,u+.5,b=>{if(b===t||b.dead)return;let m=t.x-b.x,v=t.z-b.z,M=T(m,v)||.01,y=b.r.mt&&!e.mt?1:u;if(M<y){let _=(y-M)*(b.r.mt&&!e.mt?5:3);s+=m/M*_,o+=v/M*_}}),t.busy>0&&t.kind!=="mounted"&&(s*=.15,o*=.15);let p=Math.min(1,n*(e.mt?3:7));t.vx+=(s-t.vx)*p,t.vz+=(o-t.vz)*p;{let b=(A.wet(t.x,t.z)?.62:1)*(me.length?Wf(t,e,T(t.vx,t.vz)):1),[m,v]=a?[t.vx*n*b,t.vz*n*b]:gf(t,t.vx*n*b,t.vz*n*b);t.x+=m,t.z+=v}{let b=A.clear(t.x,t.z,.4);if(b){t.x=b.x,t.z=b.z;let m=T(s,o);if(!t.wp&&m>.7){let v=b.o,M=e.mt?1.5:.95,y=t.x+s/m*26,_=t.z+o/m*26,g=1e9;for(let[E,I]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let L=E*(v.hw+M),H=I*(v.hd+M),F=v.x+L*v.c+H*v.n,B=v.z-L*v.n+H*v.c,J=T(F-t.x,B-t.z),Ne=b.side?Math.sign(b.u)===E:0,fn=b.side?0:Math.sign(b.w)===I;if(J<1.1||!(Ne||fn))continue;let Ot=J+T(F-y,B-_);Ot<g&&(g=Ot,t.wp={x:F,z:B,t:x+7})}}}}t.y=A.y(t.x,t.z),t.yaw+=Fe(r-t.yaw)*Math.min(1,n*(e.mt?4:8)),!h&&!a&&e.spd<.25&&t.off_<.55&&T(t.vx,t.vz)<1.1&&(t.vx=t.vz=0);let w=T(t.vx,t.vz);if(t.v=w,t.go=t.go?w>.28:w>.62,t.draw&&x>t.draw){let b=e.aim&&!h&&!e.busy,m=x-t.draw,v=t.kind==="queen"?"bow":t.C||"none";v==="gun"&&b&&w<.6?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"aim",.2),t.busy=2,t.w=1),m>.92&&!t.sent&&(t.sent=1,pe(t,"fire",.03),of(t,e.aim),t.shotT=x),m>1.8&&(t.draw=0,t.sent=0)):v==="jav"&&b?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"throw",.15),t.busy=1.45,t.w=1),m>.74&&!t.sent&&(t.sent=1,ms(t,e.aim,t.r.wpn==="dart"?2:1)),m>1.45&&(t.draw=0,t.sent=0)):v==="harch"&&b?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,w>1.5?"rshoot":"shoot",.2,0),t.busy=2.15,t.w=1),m>1.5&&!t.sent&&(t.sent=1,ms(t,e.aim)),m>2.15&&(t.draw=0,t.sent=0)):(v==="bow"||v==="longbow")&&b&&w<.6?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"draw",.2),t.busy=2.5),m>.95&&t.clip==="draw"&&pe(t,"aim",.2),m>1.7&&!t.sent&&(t.sent=1,ms(t,e.aim)),m>2.5&&(t.draw=0,t.sent=0)):(t.ds===t.draw&&(t.busy=Math.min(t.busy,0)),t.draw=0,t.sent=0)}(t.busy<=0||t.kind==="mounted"&&!t.near&&t.busy<=0)&&(t.w=1,t.kind==="mounted"?(t.go&&w>.9?(pe(t,t.C==="lance"&&e.run&&e.order==="attack"&&e.rdy?"couch":"run",.2),t.w=N(w/8,.55,1.15)):pe(t,"idle",.3),w>4&&(t.st=(t.st||C(0,.4))-n,t.st<0&&(t.st=.45,ne.fx.dust(t,w>7?2:1,w>7?1.15:.7),j("gallop",t,.5,1.05,1.3)))):t.go&&w>(t.clip==="run"?2.2:2.8)?(pe(t,"run",.16),t.w=N(w/3.4,.62,1.5)):t.go?(pe(t,Vu(t,e),.2),t.w=N(w/1.45,.22,1.6)):pe(t,Gu(t,e),.3))}var xt=null;function tf(t,e){let n=ps[t.kind]||ps[t.C]||ps.gun,i=t.r,a=t.v||0,s=(i.mt?N((a-4)/5,0,1)*1.8*(i.T.ch||1):a>2.8?.45:0)*(x-(i.turned||-99)<9?1.35:1),o=i.mt&&a>4?"charge":n[Math.random()*n.length|0],r=Math.min(1.5,Ou(t,o));pe(t,o,.1),t.busy=r*.92,t.w=1,t.cd=r+C(.4,1.5),o==="charge"&&x-(t.thru||-9)>5&&(t.thru=x+1.25,t.td=t.yaw,t.tn=Bt>1?1:3,t.ts=new Set),ii.push([x+(t.kind==="king"?.55:o==="chop"?.62:.5),t,e,s]),Math.random()<.5&&j("swing"+(1+Math.random()*2|0),t,.35,C(.8,1.2),.1)}var Bs=-99,_r=()=>x-Bs<50,ii=[],ks=-99,$r=0;function nf(t,e,n){if(t.dead||e.dead||T(t.x-e.x,t.z-e.z)>Math.max(3,t.r.T.reach+1.1))return;let i=t.r,a=e.r,s=Math.abs(Fe(Math.atan2(t.x-e.x,t.z-e.z)-a.yaw)),o=a.form==="square",r=(.8+.2*(i.wind??100)/100)*i.T.atk/a.T.arm*(t.lead?1.7:1)*(A.wet(t.x,t.z)?.62:1)*(A.wet(e.x,e.z)?1.25:1),h=1;{let d=Me(i.side,"flank")?1.24:1;!o&&s>2.2?h=1.9*d:!o&&s>1.25&&(h=1.45*d)}if(r*=h,Me(a.side,"wall")&&a.order==="hold"&&!a.mt&&(r*=.76),Me(i.side,"storm")&&!i.mt&&i.order==="attack"&&(i.stS=i.stS&&x-i.stE<14?i.stS:x,i.stE=x,x-i.stS<9&&(r*=1.3)),a.mt&&(r*=i.T.hz||1),i.C==="pike"&&T(t.x-e.x,t.z-e.z)<1.5&&(r*=.6),i.type==="horse"&&a.T.hz&&s<1.1&&a.order!=="rout"&&(r*=1/a.T.hz,n/=a.T.hz),h>1.3&&(x-(a.flanked??-99)>12&&le(h>1.6?"Struck from behind":"Flanked",a,a.side===R),a.flanked=x,a.morale-=.9*(h-.6)),i.type==="horse"&&(o?r*=.45:(a.type==="bow"||a.form==="loose")&&(r*=1.6),A.cover(e.x,e.z)&&(n*=.4),n>.5&&!o)){let d=Math.sin(t.yaw),c=Math.cos(t.yaw),l=a.T.hz&&s<1.1?.4:1;a.morale-=2.2,e.vx+=d*7*l,e.vz+=c*7*l,e.shove=5.5*l*Math.min(1.4,n);let f=0;ln(e.x,e.z,2.1,u=>{if(u===e||u.r.side===i.side||u.dead||f>3)return;f++;let p=u.x-t.x,w=u.z-t.z,b=T(p,w)||1;u.vx+=(d*3+p/b*3)*l,u.vz+=(c*3+w/b*3)*l,u.shove=3*l,u.busy<=0&&(pe(u,"impact",.06),u.busy=.5),!u.lead&&Math.random()<.22*l&&ft(u,34*n,t,t)}),j("slam",e,.9,C(.85,1.1),.12),ne.fx.dust(e,9,1.5),T(e.x-sn.x,e.z-sn.z)<26&&us(sn.z0)<85&&(Dn=Math.max(Dn,.14),!O&&x-ks>22&&(ks=x,$r=1.5)),us(sn.z0)<60&&ne.fx.sparks({x:e.x,y:e.y+1.2,z:e.z},8,.8)}a.type==="horse"&&i.form==="square"&&(r*=1.6),i.form==="wedge"&&n>.3&&(r*=1.2),x-i.ambush<12&&(r*=Me(i.side,"guer")?1.7:1.35,a.shock!==i.ambush&&(a.shock=i.ambush,a.morale-=18,a.disorder=6,le(i.side===R?"Ambush":"They were waiting",a,a.side===R))),a.disorder>0&&(r*=1.4),me.length&&Ws(e)<1&&(r*=.72),r*=1+N((t.y-e.y)*.1,-.15,.22),r*=1+n,a.order==="rout"&&(r*=1.7),i.side==="b"&&!O&&(r*=[.72,.9,1.04,1.4][he]*(a.st==="attack"||a.order==="attack"&&a.st!=="hold"?_r()?.7:.8:_r()?.74:1.8)),Math.random()<.62?(ft(e,15*r*C(.7,1.3),t,t),j("hit",e,.5,C(.8,1.1),.1)):(j("clash"+[1,3,5,7][Math.random()*4|0],e,.5,C(.85,1.15),.09),us(sn.z0)<34&&ne.fx.sparks({x:(t.x+e.x)/2,y:e.y+1.3,z:(t.z+e.z)/2},5,.55)),n>.7&&ne.fx.dust(e,2,.7)}var Tr=[27,19,22],af=[34,78,52];function ms(t,e,n=0){let i=e.men;if(!i.length)return;let a=i[Math.random()*i.length|0],s=T(a.x-t.x,a.z-t.z),o=s*(n===1?.05:.035)+(n?.25:.5)+(t.r.rapid?s*.03:0),r=s/Tr[n]+.1,h=a.x+a.vx*r+C(-o,o),d=a.z+a.vz*r+C(-o,o),c=t.y+(t.r.mt?2.6:n?1.7:1.5),l=A.y(h,d)+.3,f=N(s/(Tr[n]-3),.35,2.8);dt.length>260&&dt.shift(),O&&R==="w"&&Ge.push(["a",...[t.x,c,t.z,(h-t.x)/f,(l-c)/f+4.9*f,(d-t.z)/f,f].map(u=>+u.toFixed(2)),n]),dt.push({x:t.x,y:c,z:t.z,vx:(h-t.x)/f,vz:(d-t.z)/f,vy:(l-c)/f+4.9*f,t:0,tt:f,side:t.r.side,by:t,k:n}),t.r.shot=x,j(n?"swing"+(1+Math.random()*2|0):"bow",t,.5,n?C(.6,.8):C(.9,1.15),.07)}function sf(t,e,n,i){let a=Math.sin(i),s=Math.cos(i),o=t+a*1.35,r=n+s*1.35,h=e+1.42,d=ne.fx,c=T(t-ne.camera.position.x,n-ne.camera.position.z)<45;for(let l=0;l<3;l++)d.emit(1,{x:o+a*l*.22,y:h,z:r+s*l*.22,vx:a*5,vz:s*5,dr:4,life:C(.07,.13),s0:.3-l*.06,s1:.62-l*.12,a:1.1,c:[5,2.7,1]});d.emit(1,{x:t+a*.35,y:h+.06,z:n+s*.35,vy:.6,life:.12,s0:.14,s1:.26,a:.9,c:[4,2.2,.9]}),c&&d.sparks({x:o,y:h,z:r},5,.5);for(let l=0;l<3;l++)d.emit(0,{x:o+a*l*.35,y:h,z:r+s*l*.35,vx:a*C(1.6,4.2)+.25,vy:C(.1,.45),vz:s*C(1.6,4.2)-.15,dr:2.2,life:C(3.8,7),s0:.5+l*.15,s1:C(3.2,5.6),a:C(.42,.62),c:[.8,.78,.74],w:C(-.25,.25)});j("musket"+(1+Math.random()*3|0),{x:t,z:n},1,C(.86,1.14),.045)}function of(t,e){if(!e.men.length)return;let n=null,i=1e9;for(let o=0;o<5;o++){let r=e.men[Math.random()*e.men.length|0],h=T(r.x-t.x,r.z-t.z);h<i&&(i=h,n=r)}let a=Math.atan2(n.x-t.x,n.z-t.z);if(sf(t.x,t.y,t.z,a),O&&R==="w"&&Ge.push(["g",+t.x.toFixed(1),+t.y.toFixed(1),+t.z.toFixed(1),+a.toFixed(2)]),t.r.shot=x,n.bare){ne.fx.dust({x:n.x,y:A.y(n.x,n.z),z:n.z},1,.4);return}let s=N(.56-i*.0098,.05,.5)*(t.r.rapid?.68:1)*(e.form==="loose"?.7:e.form==="square"?1.15:1)*(A.wood(n.x,n.z)?.5:A.cover(n.x,n.z)?.6:1)*Ws(n)*(t.r.side==="b"&&!O?[.7,.92,1.05,1.15][he]:1);e.morale-=.35,Math.random()<s?(ft(n,92/Math.sqrt(n.r.T.arm)*C(.75,1.25),t,t),e.morale-=.8,j("hit",n,.4,C(.8,1),.1),n.kind==="mounted"&&ne.fx.dust(n,2,.7)):Math.random()<.5&&ne.fx.dust({x:n.x+C(-1.5,1.5),y:n.y,z:n.z+C(-1.5,1.5)},1,.35)}function Zr(t){for(let e=ii.length-1;e>=0;e--)if(ii[e][0]<=x){let n=ii.splice(e,1)[0];nf(n[1],n[2],n[3])}for(let e=dt.length-1;e>=0;e--){let n=dt[e];if(n.t+=t,n.stuck){n.t>n.stuck&&dt.splice(e,1);continue}if(n.x+=n.vx*t,n.z+=n.vz*t,n.vy-=9.8*t,n.y+=n.vy*t,n.t>=n.tt||n.y<A.y(n.x,n.z)){if(n.k>2){Qu(n),dt.splice(e,1);continue}if(O&&R==="b"){n.stuck=n.t+16,n.y=A.y(n.x,n.z)+.16;continue}let i=null,a=1.05;if(ln(n.x,n.z,1.4,s=>{if(s.r.side===n.side||s.dead)return;let o=T(s.x-n.x,s.z-n.z);o<a&&(a=o,i=s)}),i){let s=(A.wood(i.x,i.z)?.45:A.cover(i.x,i.z)?.55:1)*Ws(i);Math.random()<s&&(ft(i,af[n.k||0]/i.r.T.arm*C(.6,1.3)*(n.side==="b"&&!O?[.75,.95,1.05,1.15][he]:1),n.by,null),i.r.morale-=n.k?.9:.35,j("hit",i,n.k?.6:.35,n.k?.9:1.2,.12)),dt.splice(e,1)}else n.stuck=n.t+9,n.y=A.y(n.x,n.z)+.16,j("arrow",n,.3,C(.9,1.2),.15)}}}function ut(t){let e=0;for(let n of P)n.side===t&&!n.gone&&!n.fake&&n.order!=="rout"&&(e+=n.men.length);return e}var Hn=t=>Ns&&!_t.some(e=>e.r.side===t&&eh(e)&&!e.dead);function rf(){let t=ut("w"),e=ut("b"),n=Hn("w"),i=Hn("b");if(!(!n&&!i&&t>hn.w*.12&&e>hn.b*.12&&t&&e)){xt=n!==i?i?"w":"b":e<t?"w":"b",K="over";for(let a of P)if(a.side!==xt&&!a.gone&&a.men.length)a.order="rout",a.run=!0;else if(a.side===xt){a.order="hold",a.foe=null;for(let s of a.men)s.foe=null}yu=1,j("yell2",{x:sn.x,y:2,z:sn.z},1,1),O&&R==="w"&&O.send({t:"end",won:xt,lost:oi}),lf()}}var Sr=t=>t.p===6?"King":fu(t).toLowerCase();function hf(t){if(O&&R==="b")return"";let e=s=>P.filter(o=>o.side===s&&o.kills).sort((o,r)=>r.kills-o.kills)[0],n=e(R),i=e(t),a=[];if(Hn(R)&&!Hn(t)?a.push("Your King fell, and the army lost heart."):Hn(t)&&!Hn(R)?a.push("Their King fell, and his army ran."):a.push(xt===R?"They lost too many men to go on.":"You lost too many men to go on."),n&&a.push(`Your ${Sr(n)} did the most: ${n.kills} of theirs.`),i&&a.push(`Their ${Sr(i)} hurt you the most: ${i.kills} of yours.`),!O){for(let o of th(t))!o.out_&&!o.gone&&rn.push(`Their ${o.mt?"horse":"foot"} ${sh(o.x)} was a false army.`);let s=wf(t);s&&!rn.some(o=>/double/.test(o))&&rn.push(`Their King was hiding among their ${Qn(s)}.`)}return a.push(...rn.slice(0,2)),a.join(" ")}function lf(){if(ot)return;pp(!0);let t=Ut(R),e=A;setTimeout(()=>{K==="over"&&A===e&&gu(xt===R,[oi[R],hn[R],oi[t],hn[t],hf(t)])},4200)}function cf(){let t=()=>P.filter(f=>f.side==="b"&&V(f)),e=()=>P.filter(f=>f.side==="w"&&V(f)&&!f.outB&&nh(f)).map(vf),n=[3.2,2,1.2,.8][he],i=0,a=0,s=0,o=0,r=0,h=0,d=0,c=Math.random(),l=Math.random()<.5?-1:1;return f=>{if(i-=f,i>0)return;i=n;let u=t(),p=e();if(p.length&&(s=x),!u.length)return;let w=p.length?p.reduce((g,E)=>g+E.x,0)/p.length:0,b=p.length?p.reduce((g,E)=>g+E.z,0)/p.length:40,m=u.some(g=>g.type!=="bow"&&g.morale<g.T.mor*.85),v=u.some(g=>g.busy);!a&&(x>5-he||v||m||p.length&&Math.min(...p.map(g=>Math.min(...u.map(E=>T(E.x-g.x,E.z-g.z)))))<34)&&(a=x);let M=u.filter(g=>g.type==="foot"&&!g.wait&&!g.fake),y=p.length?Math.min(...p.map(g=>g.z)):40;a&&!o&&he>0&&p.length&&(o=x,d=Ff(p),h=N(y-36,-Q+8,20));let _=M.filter(g=>g.z>h-7).length;o&&!r&&(_>=M.length*.8||x-o>(Os().any?30:13)||M.some(g=>g.busy)||y-Math.max(...M.map(g=>g.z),-99)<24)&&(r=x);for(let g of u){if(g.fake){a&&g.order==="hold"&&g.z<-20&&!g.fk&&(g.fk=1,ae(g,g.x,Math.min(-16,g.z+16),!1,0));continue}if(g.busy&&g.type!=="horse")continue;let E=we(g),I=E?T(E.x-g.x,E.z-g.z):99;if(g.hidden&&g.wait&&!(x-s>24)){(I<24||v&&(he>0||I<46)||x-a>26&&a)&&(g.wait=!1,E&&re(g,E,!0));continue}if(E&&E.fled_&&x-E.fled_<5&&g.type==="foot"&&g.wary!==E.fled_&&(g.wary=E.fled_,Math.random()<[.05,.2,.35,.35][he]&&(De(g),g.waitT=x+C(5,11))),!(x<(g.waitT||0)&&!g.busy&&I>9)){if(E&&E.order==="feint"&&g.order==="attack"&&g.foe===E&&Math.random()<[.05,.15,.3,.35][he]){De(g);continue}if(g.C==="harch"&&g.ammo>0&&(a||x>10)){E&&!(g.order==="attack"&&g.foe&&V(g.foe))&&re(g,E,!0);continue}if(g.type==="bow"){I<14&&he>0&&!g.siege?ae(g,g.x,g.z-18,!0,0):g.siege&&g.ammo<=0||(g.ammo<=0&&a?E&&re(g,E,!1):E&&I>g.T.range-7&&ae(g,g.x*.9+E.x*.1,Math.min(g.z+12,E.z-g.T.range+10),!1,0));continue}if(g.type==="horse"){if(g.order==="attack"&&g.foe&&V(g.foe)&&!(he>1&&g.busy&&x-(g.chT||0)>9))continue;if(he>1&&g.busy&&x-(g.chT||0)>9){g.chT=x+6,ae(g,g.x+(g.j%2?1:-1)*20,g.z-22,!0,0);continue}if(!a&&x<6)continue;if(he>0&&o&&x-r<(r?5:1e9)&&!g.busy&&I>26){let B=g.j%2?1:-1,J=B*40,Ne=h-4;g.order!=="move"&&T(J-g.x,Ne-g.z)>6&&ae(g,J,Ne,!1,0);continue}if(g.order==="move"&&T(g.gx-g.x,g.gz-g.z)>6)continue;let L=g.j%2?1:-1;if(!g.went){g.went=1,ae(g,w+L*36,b-12,!1);continue}let H=un.w;if(H&&!H.gone&&he>0&&de.w>=15&&x>16){if(g.raid&&T(H.x-g.x,H.z-g.z)<9&&H.t>0)continue;if(!g.raid&&Math.random()<.5&&!P.some(B=>B.side==="w"&&V(B)&&T(B.x-H.x,B.z-H.z)<24)){g.raid=1,ae(g,H.x,H.z,!0,0);continue}}let F=p.filter(B=>B.form!=="square").sort((B,J)=>(B.siege?-44:B.type==="bow"?-30:B.busy?-20:0)+T(B.x-g.x,B.z-g.z)-((J.siege?-44:J.type==="bow"?-30:J.busy?-20:0)+T(J.x-g.x,J.z-g.z)))[0];F&&(g.chT=x,re(g,F,!0));continue}if(!p.length&&g.type!=="foot"){if(g.order==="hold"&&!g.hidden+1&&a&&(g.type==="horse"||x-s>14)){let L=[...A.woods,...A.tall].filter(F=>Math.abs(F.x)<Z-6),H=L[Math.random()*L.length|0];ae(g,H.x,H.z,!1)}continue}if(g.type==="guard"){if(v&&x-a>16&&E&&I<40)re(g,E,!1);else if(a&&I>32){let L=u.filter(H=>H.type==="foot");if(L.length){let H=L.reduce((B,J)=>B+J.z,0)/L.length,F=L.reduce((B,J)=>B+J.x,0)/L.length;T(F-g.x,H-16-g.z)>6&&ae(g,F,H-16,!1,0)}}continue}if(a){if(he>0&&g.form==="line"&&p.some(L=>L.type==="horse"&&T(L.x-g.x,L.z-g.z)<24&&L.spd>5)){g.form="square",De(g),g.sqT=x;continue}if(g.form==="square")if(x-g.sqT>7)g.form="line";else continue;if(o&&!r&&I>22){g.order!=="move"&&g.z<h-5&&ae(g,g.x+d,h,!1,0);continue}if(o&&r&&p.length){if(g.order!=="attack"||!g.foe||!V(g.foe)){let L=p.slice().sort((H,F)=>Math.abs(H.x-g.x)*1.3+Math.abs(H.z-g.z)-Math.abs(F.x-g.x)*1.3-Math.abs(F.z-g.z))[0];re(g,L,!1)}continue}if(E&&I<30)g.order!=="attack"&&re(g,E,!1);else if(E){let L=p.slice().sort((H,F)=>Math.abs(H.x-g.x)*.8+Math.abs(H.z-g.z)-Math.abs(F.x-g.x)*.8-Math.abs(F.z-g.z))[0]||E;ae(g,g.x+(L.x-g.x)*.35,g.z+13,!1,0)}else if(g.order==="hold"){let L=[...A.woods,...A.tall].filter(F=>F.z>-20&&Math.abs(F.x)<Z-6),H=L[(g.i+(g.srch=(g.srch||0)+1))%L.length];ae(g,H.x,H.z,!1)}}}}}}var Kg=new ze,Yg=sa();var gs=t=>{let e=ra(t),n=9,i=-9,a=9,s=-9;for(let o of e)n=Math.min(n,o[0]),i=Math.max(i,o[0]),a=Math.min(a,o[1]),s=Math.max(s,o[1]);return[Math.max(2,i-n)+1,Math.max(1,s-a)+1]};var jg=new Ui,Jg=new G,$g=new Xe(sa(),2.2);var Zg=new G;var df=[.66,.57,.42];var na=[],ve={},Cs="";var Rs=0,ri=t=>t&&t.n>=4?Math.round((t.w+1)/(t.n+2)*20)*5:null,uf=()=>P.filter(t=>t.side===R).map(t=>[t.x|0,t.z|0,t.yaw.toFixed(1),t.form,t.st,t.keep?1:0,t.sneak,JSON.stringify(t.rules)].join()).join(";")+"|"+rh().map(t=>[t.k,t.x|0,t.z|0,t.x2|0,t.z2|0]).join();function ff(){if(!(O||K!=="plan")){Rs++;for(let t of na)t.busy=0;for(let t in Ks){let e=np(t);e?ve[t]={n:0,w:0,s:t+Rs,d:Yr(e.L,e.trap)}:delete ve[t]}Cs="",pf();for(let t of na)Qr(t);lh()}}function pf(){if(O||K==="off")return;let t=uf();if(t!==Cs){Cs=t,ve.own={n:0,w:0,s:t,d:Yr(null,tp)};for(let e of na)e.busy||Qr(e)}}function Qr(t){if(t.dead||t.busy||K!=="plan")return;let e=null,n=1e9;for(let i in ve){let a=ve[i],s=na.filter(h=>h.busy===i).length,o=a.n+s;if(o>=(i==="own"?20:16))continue;let r=o+(i==="own"?o<6?-8:-2:0)+Math.random()*.5;r<n&&(n=r,e=i)}e&&(t.busy=e,t.s=ve[e].s,t.postMessage({k:e,v:Rs,d:ve[e].d}))}var $e=4,Er=null,ue=null;function Os(){let t=A.grid||A;if(Er===t&&ue.sp===(A.spans?.length||0))return ue;Er=t;let e=2*(Z+14),n=2*(Q+14),i=new Uint8Array(e*n),a=new Float32Array(e*n);for(let c=0;c<n;c++)for(let l=0;l<e;l++)a[c*e+l]=A.y(l-Z-13.5,c-Q-13.5);for(let c=1;c<n-1;c++)for(let l=1;l<e-1;l++){let f=c*e+l;T(a[f+1]-a[f-1],a[f+e]-a[f-e])/2>1&&(i[f]=1)}let s=Math.ceil(e/$e),o=Math.ceil(n/$e),r=new Float32Array(s*o),h=new Uint8Array(s*o);for(let c=0;c<o;c++)for(let l=0;l<s;l++){let f=0,u=1e9,p=-1e9;for(let w=0;w<$e;w++)for(let b=0;b<$e;b++){let m=Math.min(n-1,c*$e+w)*e+Math.min(e-1,l*$e+b);f+=i[m],u=Math.min(u,a[m]),p=Math.max(p,a[m])}h[c*s+l]=f>2?1:0,r[c*s+l]=1+(p-u)*.55+(A.wet((l+.5)*$e-Z-14,(c+.5)*$e-Q-14)?1.2:0)}let d=r.slice();for(let c=1;c<o-1;c++)for(let l=1;l<s-1;l++){let f=c*s+l;if(h[f]){d[f]=60;continue}let u=0;for(let p of[1,-1,s,-s,s+1,s-1,1-s,-1-s])u+=h[f+p];u&&(d[f]+=1.6)}return ue={s:i,w:e,h:n,W_:s,H_:o,b:h,c:d,any:h.some(c=>c),sp:A.spans?.length||0}}var cn=(t,e)=>{let n=t+Z+14|0,i=e+Q+14|0;return n<0||i<0||n>=ue.w||i>=ue.h?0:ue.s[i*ue.w+n]},Is=(t,e)=>N((e+Q+14)/$e|0,0,ue.H_-1)*ue.W_+N((t+Z+14)/$e|0,0,ue.W_-1),Ar=(t,e,n,i)=>{let a=T(n-t,i-e),s=Math.ceil(a/2);for(let o=1;o<=s;o++)if(ue.b[Is(t+(n-t)*o/s,e+(i-e)*o/s)])return!1;return!0};function mf(t,e,n,i){let{W_:a,H_:s,c:o}=ue,r=a*s,h=Is(t,e),d=Is(n,i),c=new Float32Array(r).fill(1e9),l=new Int32Array(r).fill(-1),f=new Uint8Array(r),u=[[0,h]],p=d%a,w=d/a|0;c[h]=0;let b=M=>{let y=u.push(M)-1;for(;y;){let _=y-1>>1;if(u[_][0]<=u[y][0])break;[u[_],u[y]]=[u[y],u[_]],y=_}},m=()=>{let M=u[0],y=u.pop();if(u.length){u[0]=y;let _=0;for(;;){let g=_*2+1;if(g>=u.length||(g+1<u.length&&u[g+1][0]<u[g][0]&&g++,u[_][0]<=u[g][0]))break;[u[g],u[_]]=[u[_],u[g]],_=g}}return M};for(;u.length;){let[,M]=m();if(f[M])continue;if(f[M]=1,M===d)break;let y=M%a,_=M/a|0;for(let g=-1;g<=1;g++)for(let E=-1;E<=1;E++){if(!E&&!g)continue;let I=y+E,L=_+g;if(I<0||L<0||I>=a||L>=s)continue;let H=L*a+I,F=c[M]+o[H]*(E&&g?1.414:1);F<c[H]&&(c[H]=F,l[H]=M,b([F+T(I-p,L-w),H]))}}let v=[];for(let M=d;M!==-1&&M!==h;M=l[M])v.unshift([(M%a+.5)*$e-Z-14,((M/a|0)+.5)*$e-Q-14]);return v.length&&(v[v.length-1]=[n,i]),v}function Gs(t,e,n,i,a){if(Os(),!ue.any||T(i-e,a-n)<5)return[i,a];let s=t.pt_;if(s&&T(s.x-i,s.z-a)<5&&x<s.t&&T(s.sx-e,s.sz-n)<60){for(;s.L.length>1&&T(s.L[0][0]-e,s.L[0][1]-n)<4.5;)s.L.shift();if(s.L.length>1){let r=0;for(let h=Math.min(s.L.length-1,7);h>0;h--)if(Ar(e,n,...s.L[h])){r=h;break}r&&s.L.splice(0,r)}return s.L[0]||[i,a]}let o=Ar(e,n,i,a)?[[i,a]]:mf(e,n,i,a);return t.pt_={x:i,z:a,sx:e,sz:n,t:x+(o.length>1?4:1),L:o.length?o:[[i,a]]},t.pt_.L[0]}function gf(t,e,n){if(!ue||!ue.any)return[e,n];let i=T(e,n);if(i<1e-5)return[e,n];let a=t.x+e/i*1.1,s=t.z+n/i*1.1;if(cn(t.x,t.z)){let b=A.y(t.x+.8,t.z)-A.y(t.x-.8,t.z),m=A.y(t.x,t.z+.8)-A.y(t.x,t.z-.8),v=T(b,m)||1;return[e*.6-b/v*.11,n*.6-m/v*.11]}if(!cn(a,s))return t.ed=Math.max(0,(t.ed||0)-.02),[e,n];if(t.ed=(t.ed||0)+i,t.ed>30)return t.ed>40&&(t.ed=0),[e,n];let o=A.y(a+.8,s)-A.y(a-.8,s),r=A.y(a,s+.8)-A.y(a,s-.8),h=T(o,r)||1,d=o/h,c=r/h,l=e*-c+n*d,f=Math.sign(l)||(t.k%2?1:-1),u=Math.max(Math.abs(l),i*.7)*f,p=-c*u,w=d*u;return cn(t.x+p/i*1.1,t.z+w/i*1.1)?[0,0]:[p,w]}var Ps=(t,e,n,i)=>{if(!ue||!ue.any)return!1;let a=T(n-t,i-e),s=Math.ceil(a/1.3),o=0;for(let r=1;r<=s;r++)if(cn(t+(n-t)*r/s,e+(i-e)*r/s)&&++o>1)return!0;return!1};function yf(t,e,n,i){if(!ue||!ue.any)return[n,i];if(x>(t.sT||0)){t.sT=x+.35+t.k%7*.06,t.sf=1;for(let o of[1,.66,.36,.12])if(t.sf=o,!cn(e.x+(n-e.x)*o,e.z+(i-e.z)*o)&&!Ps(e.x,e.z,e.x+(n-e.x)*o,e.z+(i-e.z)*o))break;t.cut=Ps(t.x,t.z,e.x+(n-e.x)*t.sf,e.z+(i-e.z)*t.sf)}let a=e.x+(n-e.x)*(t.sf??1),s=e.z+(i-e.z)*(t.sf??1);return t.cut?Gs(t,t.x,t.z,a,s):[a,s]}var st={scout:5,x0:15,x1:15,dbl:10,stakes:10,wall:10,pit:15,tower:15,fire:15,tunnel:25,mine:25,bridge:10,steady:20},an={scout:["Scout","A rider goes to look at a place. He tells you who is there and what is buried there. They may catch him.","Touch where he should look."],x0:["False foot","Straw men, boys and flags. From afar it looks like a body of foot. They run if anyone comes close.","Touch where they should stand."],x1:["False horse","Boys on tired horses with too many flags. It pulls his men to the wrong side.","Touch where they should stand."],dbl:["King's double","Another man wears the crown. The real King hides among other men.","Touch the men he should hide with."]},Mt={w:null,b:null},Me=(t,e)=>!!Mt[t]&&Mt[t].sk===e,ai=(t,e=R)=>t==="steady"?st[t]:t==="scout"?Me(e,"eyes")?0:st[t]:an[t]?Me(e,"fox")?Math.ceil(st[t]/2):st[t]:Me(e,"dig")?Math.ceil(st[t]/2):st[t];var de={w:100,b:100},kr=[],He=[],un={},zs={},on=null,$i=0,Zi=0,Qi=0,rn=[],ea={},xe=t=>t.hidden||t.dark,eh=t=>t.real||t.kind==="king"&&!t.r.dbl,th=t=>P.filter(e=>e.side===t&&e.role&&e.role[0]==="x"),wf=t=>P.find(e=>e.side===t&&e.men.some(n=>n.real)),nh=t=>!xe(t)||t.last&&x-t.last.t<30,bf=t=>.72+.28*(t.wind??100)/100,vf=t=>xe(t)?Object.create(t,{x:{value:t.last.x},z:{value:t.last.z},of_:{value:t}}):t;var xf=t=>t.mt?2.9:2.1;function ih(t,e,n,i,a,s,o){let r=T(i-t,a-e),h=Math.min(12,Math.ceil(r/6)),d=A.y(t,e)+n,c=A.y(i,a)+s,l=0;for(let f=1;f<h;f++){let u=f/h,p=t+(i-t)*u,w=e+(a-e)*u;if(A.y(p,w)>d+(c-d)*u+.5||!o&&A.wood(p,w)&&++l>2)return!1}return!0}function Mf(t,e){let n=t.cx??t.x,i=t.cz??t.z,a=e.cx??e.x,s=e.cz??e.z,o=T(a-n,s-i);if(o<18)return!0;let r=66+(Me(t.side,"eyes")?16:0)+N((A.y(n,i)-A.y(a,s))*2,-6,22)+(t.mt?6:0)+(t.tw?30:0)+(e.spd>4?12:0);return o<r&&ih(n,i,xf(t),a,s,e.mt?2.6:1.9,o<30)}var _f=t=>x-t.shot<2.6&&(t.pow||t.C==="gun");function ah(t){if($i-=t,!($i>0)){$i=ot?.5:.25;for(let e of P){if(e.gone||!e.men.length||e.under)continue;let n=_f(e)||e.order==="rout";if(!n){for(let i of P)if(i.side!==e.side&&!i.gone&&i.men.length&&!i.under&&i.order!=="rout"&&Mf(i,e)){n=!0;break}}if(!n){for(let i of He)if(i.side!==e.side&&!i.dead&&T(i.m.x-e.x,i.m.z-e.z)<36){n=!0;break}}n&&(e.sAt=x),e.dark=!n&&x-(e.sAt??-99)>1.6,xe(e)||(e.last={x:e.cx??e.x,z:e.cz??e.z,yaw:e.yaw,n:e.men.length,t:x})}ot||Vs()}}function Tf(){if(O)return;let t=ha();for(let e of P)if(e.side!==R&&!e.gone){let n=!1;for(let i of[-36,0,36])if(T(e.x-i,e.z-15*t)<58&&ih(i,15*t,2.6,e.x,e.z,2,!1)){n=!0;break}e.dark=!n,dn(e)&&(e.last={x:e.x,z:e.z,yaw:e.yaw,n:e.men.length,t:0})}Vs()}var Sf=(t,e)=>{for(let n of He)if(n.side!==t.side&&!n.dead&&T(n.m.x-t.x,n.m.z-t.z)<e)return!0;return!1};var Ef=null;function Vs(){Ef&&(Vs.on=1)}var Af=()=>{if(K==="over")return[ut(Ut(R)),""];let t=0,e="";for(let n of P)if(n.side!==R&&!n.gone&&n.order!=="rout"&&n.men.length){if(n.fake&&(n.out_||!n.last))continue;n.last||dn(n)?t+=xe(n)&&n.last?n.last.n:n.men.length:e="+"}return[t,O&&K==="plan"?"+":e]};var kf=t=>de[R]>=ai(t);function Cf(t){t.order="rout",t.run=!0,t.foe=null,t.morale=0;for(let e of t.men)e.foe=null,e.near=!1;t.side!==R&&(t.out_=1,rn.push(`Their ${t.mt?"horse":"foot"} ${sh(t.last?.x??t.x)} was a false army.`)),le(t.side===R?"They saw through it":"A trick! Straw and flags",t,t.side===R)}var sh=t=>{let e=t*ha();return e<-14?"on the left":e>14?"on the right":"in the middle"};function Rf(t,e){let n=t.side;return de[n]<st.steady||!V(t)||K!=="fight"?!1:(de[n]-=st.steady,t.morale=Math.min(t.T.mor,Math.max(t.morale,30)+45),t.wind=Math.min(100,(t.wind??100)+25),t.paid=x,n===R&&(le("Gold for everyone who stands",t),j("yell2",t,.7,1)),!0)}var Ls=t=>K==="fight"&&V(t)&&!t.fake&&t.morale<t.T.mor*.5;function If(t,e,n){let i=P.find(h=>h.side===t&&h.mt&&h.men.length>1&&!h.fake)||P.find(h=>h.side===t&&h.men.length>1&&h.type==="foot"&&!h.fake)||P.find(h=>h.side===t&&h.men.length>1&&!h.fake);if(!i)return;let a=i.men[1],s=t==="w"?1:-1,o=P.find(h=>h.side===t&&h.type==="guard"&&V(h)),r={...a,x:o?o.x+7:7,z:o?o.z-7*s:50*s,clip:"run",prev:null,mix:1,foe:null,dead:0,busy:0,real:0,sc:1.06,r:{...i,side:t,mt:i.mt,id_:i.id_,men:[],scout:1}};r.y=A.y(r.x,r.z),He.push({side:t,m:r,x:e,z:n,go:1,t:0,q:0,hx:r.x,hz:r.z,met:new Set,got:[]})}var Pf=t=>t.out_?"a false army":t.type==="guard"?t.dblK?"a man in a crown who does not ride like a King":"the King":`${t.men.length} ${t.siege?`men with ${t.gunN} ${t.pow?"cannon":"trebuchets"}`:t.mt?"horse":t.type==="bow"?t.T.name.toLowerCase():"foot"}${A.wood(t.x,t.z)?" in the trees":""}`,zf=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0];function Lf(t){if(t.side!==R||t.told)return;t.told=1;let e=t.got.slice(0,4);on={t:e.length?`Your scout saw ${zf(e)}.`:"Your scout found nobody there.",e:performance.now()+7e3}}function oh(t){for(let e of He){if(e.dead)continue;let n=e.m,i=K==="plan",a=n.kind==="mounted"?i?30:12.5:i?26:8,s=e.go?e.x:e.hx,o=e.go?e.z:e.hz,[r,h]=Gs(e,n.x,n.z,s,o),d=T(s-n.x,o-n.z)<1.5?1:T(r-n.x,h-n.z);if(n.t+=t*n.w,n.pt+=t,n.mix<1&&(n.mix=Math.min(1,n.mix+t/n.fade)),e.stay>0)e.stay-=t,n.clip!=="idle"&&pe(n,"idle",.25),e.stay<=0&&(e.go=0,Lf(e));else if(d>1.5){n.clip!=="run"&&pe(n,"run",.2);let l=Math.atan2(r-n.x,h-n.z);n.yaw+=N(Fe(l-n.yaw),-t*5,t*5);let f=a*t*(A.wood(n.x,n.z)?.6:1);n.x+=(r-n.x)/d*Math.min(f,d),n.z+=(h-n.z)/d*Math.min(f,d);let u=A.clear(n.x,n.z,1.1);u&&(n.x=u.x,n.z=u.z),n.y=A.y(n.x,n.z)}else e.go?e.stay=i?1.1:12:e.dead=1;if(e.go&&(e.age=(e.age||0)+t)>26&&(e.stay||=1),e.t-=t,e.t>0||e.dead)continue;e.t=.2;for(let l of P){if(l.side===e.side||l.gone||!l.men.length||l.under)continue;let f=T(l.x-n.x,l.z-n.z);if(f<(A.wood(l.x,l.z)?Me(l.side,"guer")?9:20:36)&&(i?!l.sc_&&e.side===R&&(l.sc_=1,e.new_=1):(l.hidden=!1,l.sAt=x,l.dark=!1),l.last={x:l.x,z:l.z,yaw:l.yaw,n:l.men.length,t:x},!e.met.has(l)&&f<26&&(e.met.add(l),l.fake&&(Me(e.side,"eyes")||!Me(l.side,"fox")&&Math.random()<.5)&&(e.side===R?(l.out_=1,e.new_=1):l.outB=1),l.dbl&&e.side===R&&Math.random()<.5&&(l.dblK=1),e.got.push(Pf(l))),!l.fake&&Math.random()<(f<9?.1:f<32&&l.shoots&&!l.siege?.022:l.mt&&f<20?.025:0))){e.dead=1,pe(n,"death",.1),n.dead=x||.01,n.vx=n.vz=0,ta.push(n),e.side===R?on={t:"They killed your scout.",e:performance.now()+5e3}:le("We caught their scout",{x:n.x,z:n.z,id:"sc",side:R}),j("hurt",n,.6,1);break}}if(e.side===R)for(let l of me)l.side!==R&&!l.kn&&(l.k==="pit"||l.k==="mine"||l.k==="tunnel"||l.k==="fire")&&T(l.x-n.x,l.z-n.z)<24&&(l.kn=1,hh=1,e.got.push(l.k==="pit"?"hidden pits":l.k==="fire"?"brush laid to burn":"fresh digging"));let c=un[Ut(e.side)];c&&e.side===R&&!c.kn&&T(c.x-n.x,c.z-n.z)<30&&(c.kn=1,e.got.push("their gold"))}if(K==="plan"&&He.some(e=>e.new_)){for(let e of He)e.new_=0;Tf(),ff()}for(let e=He.length-1;e>=0;e--)He[e].dead&&(He[e].m.dead&&He[e].side,He.splice(e,1))}function Hf(t,e){let n=un[t],i=Ut(t);n.gone=1,de[i]+=e,de[t]=Math.max(0,de[t]-e),Cr[t]&&(Cr[t].visible=!1);for(let a of P)a.fake||(a.morale=a.side===t?a.morale-10:Math.min(a.T.mor,a.morale+8));le(t===R?"They took our gold":e?`We took their gold: ${e}`:"Their chest was empty",{x:n.x,z:n.z,id:"chest"+t,side:t},t===R),j("mail",n,.9,.8),O&&R==="w"&&Ge.push(["c",t,e])}function Df(t){if(Zi-=t,Zi>0)return;Zi=.2;let e=(i,a,s,o)=>P.some(r=>r.side===s&&V(r)&&!r.fake&&!r.siege&&!r.under&&T((r.cx??r.x)-i,(r.cz??r.z)-a)<o);for(let i of["w","b"]){let a=un[i];!a||a.gone||(a.t=e(a.x,a.z,Ut(i),10)&&!e(a.x,a.z,i,14)?a.t+.2:Math.max(0,a.t-.1),a.t>3&&Hf(i,de[i]))}let n=A.town;if(n&&n.r)for(let i of["w","b"])zs[i]||(ea[i]=e(n.x,n.z,i,n.r+2)&&!e(n.x,n.z,Ut(i),n.r+4)?(ea[i]||0)+.2:0,ea[i]>9&&(zs[i]=1,de[i]+=15,O&&R==="w"&&Ge.push(["v",i]),i===R&&le("The village pays you 15 gold",{x:n.x,z:n.z,id:"town",side:i})))}var Cr={};function Hs(t){if(!(O||ot&&!de.b)&&(Qi-=t,!(Qi>0))){Qi=2;for(let e of P)if(e.side==="b"&&Ls(e)&&e.morale<34&&he>0&&e.men.length>e.n0*.4&&x-(e.paid??-99)>30&&de.b>=20){Rf(e);break}if(!ot&&he>0&&de.b>=5&&x>3&&x>(Hs.n||0)&&!He.some(e=>e.side==="b")){Hs.n=x+[0,45,32,24][he],de.b-=ai("scout","b");let e=P.filter(a=>a.side==="w"&&V(a)&&xe(a)),n=A.woods.filter(a=>a.z>0&&Math.abs(a.x)<74),i=e.length&&Math.random()<.5?e[Math.random()*e.length|0]:n.length?n[Math.random()*n.length|0]:{x:C(-40,40),z:34};If("b",i.x,i.z-9)}}}var Ff=t=>{let e=0,n=0;for(let i of t)!i.siege&&i.type!=="guard"&&!i.outB&&(e+=i.men.length,n+=i.x*i.men.length);return e?N(n/e*.55,-24,24):0},Rr={stakes:["Stakes","Sharpened poles. Horse that rides into them falls.","line"],wall:["Ditch and bank","Slows them down. Men behind it are hard to shoot.","line"],pit:["Hidden pits","The first body to walk in falls in. They cannot see them.","spot"],tunnel:["Tunnel","Foot soldiers go in here and come out there, behind them.","dig"],mine:["Mine","Dig under a place, then blow it up with them on it.","dig"],tower:["Watchtower","Shooters beside it reach 14 m further. It sees men hiding nearby.","spot"],fire:["Fire trap","Brush and pitch. Light it when they are in it.","line"],bridge:["Bridge","A way across the river or the ravine.","span"]},me=[],Nf=0,Uf=7.5,Ds=9.5;var rh=()=>me.filter(t=>t.side===R&&!t.old),Bf=t=>t!=="bridge"||A.river||A.ravine;function Of(t,e,n,i,a=n,s=i,o){let r=T(a-n,s-i),h={id:t+me.filter(d=>d.side===t).length,side:t,k:e,x:n,z:i,x2:a,z2:s,L:r,ux:r?(a-n)/r:1,uz:r?(s-i)/r:0,hn:me.length+1,used:0,dig:0,need:(5+r/2.3)*(Me(t,"dig")?.5:1),old:o?1:0};return me.push(h),e==="bridge"&&Gf(h),h}var Nn=(t,e,n)=>{let i=(e-t.x)*t.ux+(n-t.z)*t.uz,a=(e-t.x)*-t.uz+(n-t.z)*t.ux;return i>-1.2&&i<t.L+1.2?a:1e3};function Gf(t){if(!A.y0){A.y0=A.y,A.wet0=A.wet,A.spans=[];let e=(n,i)=>{for(let a of A.spans){let s=Nn(a,n,i);if(Math.abs(s)<3.1){let o=N(((n-a.x)*a.ux+(i-a.z)*a.uz)/a.L,0,1);return a.y1+(a.y2-a.y1)*o}}return null};A.y=(n,i)=>{let a=A.y0(n,i),s=e(n,i);return s===null?a:Math.max(a,s)},A.wet=(n,i)=>e(n,i)===null&&A.wet0(n,i)}t.y1=A.y0(t.x,t.z)+.25,t.y2=A.y0(t.x2,t.z2)+.25,A.spans.push(t)}var Vf=t=>["ma","es","pt","fr","ru","tr","in","cn","de","jp"].includes(oa[t]);function Wf(t,e,n){let i=1;for(let a of me)if(!(a.k!=="stakes"&&a.k!=="wall"||Math.abs(Nn(a,t.x,t.z))>2.2))if(a.k==="stakes")if(e.mt){if(i=Math.min(i,.3),n>3&&t.wk!==a.id&&(t.wk=a.id,e.morale-=1.5,e.disorder=Math.max(e.disorder,4),j("slam",t,.7,C(.8,1),.1),ne.fx.dust(t,4,1.2),Math.random()<.6)){let o={x:t.x,z:t.z,r:{shoots:!1}};ft(t,t.lead?60:130,null,null),a.kills=(a.kills||0)+1}}else i=Math.min(i,a.side===e.side?.8:.5);else i=Math.min(i,e.mt?.3:a.side===e.side?.7:.34);return i}var Ws=t=>{for(let e of me)if(e.k==="wall"&&e.side===t.r.side){let n=Nn(e,t.x,t.z);if(Math.abs(n)<6.5&&n*e.in>-.6)return .4}return 1},ys=(t,e,n)=>{let i=0;for(let a of _t)!a.dead&&a.r.side===e&&(t.k==="fire"?Math.abs(Nn(t,a.x,a.z))<n:T(a.x-t.x2,a.z-t.z2)<n)&&i++;return i};function Ir(t){return t.used||t.need>t.dig&&(t.k==="mine"||t.k==="tunnel")?!1:(t.k==="mine"?(t.used=x||.01,t.rd=0,qf(t)):t.k==="fire"&&(t.used=x||.01,j("fire2",{x:(t.x+t.x2)/2,z:(t.z+t.z2)/2},.8,.8)),qs(t),!0)}var qs=t=>{hh=1,O&&R==="w"&&Ge.push(["w",t.id,+t.used.toFixed(1)])};function qf(t){let e=Vf(t.side),n=t.x2,i=t.z2,a=e?Ds:Ds*.8,s=0;for(let o of _t.slice()){if(o.dead)continue;let r=T(o.x-n,o.z-i);if(!(r>a)&&Math.random()<(r<a*.55?.85:.5)){let h=e?1:.2;o.shove=7*h,ft(o,o.lead?200:400,null,{x:n,z:i}),o.dead&&(o.vy=(4+Math.random()*6)*h,o.h=.1,s++)}}for(let o of P)if(V(o)){let r=T(o.x-n,o.z-i);r<a+8?(o.morale-=o.side===t.side?8:24,o.disorder=9):r<40&&o.side!==t.side&&(o.morale-=7)}Xf(t,e),le(s?"The ground goes up":"Nobody on it",{x:n,z:i,id:"mine"+t.id,side:t.side},t.side!==R)}function Xf(t,e){if(ot)return;let n=t.x2,i=t.z2,a=A.y(n,i),s=ne.fx;e&&s.boom({x:n,y:a+.5,z:i},2.6);for(let o=0;o<(e?70:36);o++){let r=C(0,6.28),h=Math.sqrt(Math.random())*5;s.emit(0,{x:n+Math.sin(r)*h,y:a+.3,z:i+Math.cos(r)*h,vx:Math.sin(r)*C(1,6),vy:e?C(6,19):C(1,4),vz:Math.cos(r)*C(1,6),g:11,dr:.5,life:C(1.4,3.2),s0:C(.5,1.4),s1:C(1.5,4.5),a:C(.5,.85),c:Math.random()<.5?[.2,.15,.1]:[.38,.3,.21]})}for(let o=0;o<10;o++)s.smoke({x:n+C(-4,4),y:a+1,z:i+C(-4,4)},1.5,[.34,.29,.23]);Dn=Math.max(Dn,e?.9:.4),j("boom",{x:n,z:i},1,e?.7:.9),j("stone3",{x:n,z:i},.9,.7)}function Kf(t,e){e||=me.filter(n=>n.k==="tunnel"&&n.side===t.side).sort((n,i)=>T(n.x-t.x,n.z-t.z)-T(i.x-t.x,i.z-t.z))[0],!(!e||t.mt||t.siege)&&(De(t),ae(t,e.x,e.z,!0),t.st="hold",t.tun=e.id)}var Yf=t=>me.find(e=>e.id===t);function jf(t){let e=Yf(t.tun);if(!e){t.tun=void 0;return}if(t.under){if(x<t.under)return;let n=we({...t,x:e.x2,z:e.z2}),i=n?Math.atan2(n.x-e.x2,n.z-e.z2):Math.atan2(e.ux,e.uz);t.under=0,t.tun=void 0,Ts(t,e.x2,e.z2,i),t.cx=t.x,t.cz=t.z,t.hidden=!1,t.seen=x,t.ambush=x,De(t),t.post=null;for(let a=0;a<14;a++)ne.fx.dust({x:e.x2+C(-5,5),y:A.y(e.x2,e.z2),z:e.z2+C(-4,4)},4,1.8);j("yell3",t,1,1),le(t.side===R?"Out of the ground":"They came up out of the ground",t,t.side!==R),e.used||(e.used=x,qs(e)),n&&T(n.x-t.x,n.z-t.z)<42&&re(t,n,!0,t.shoots&&!t.mt?1:2);return}if(t.order==="rout"||t.busy||t.order!=="move"&&T(t.x-e.x,t.z-e.z)>7){(t.order!=="hold"||T(t.x-e.x,t.z-e.z)>7)&&(t.tun=void 0);return}if(T(t.x-e.x,t.z-e.z)<6){if(e.dig<e.need){t.order==="move"&&De(t);return}for(let n=0;n<10;n++)ne.fx.dust({x:t.x+C(-5,5),y:A.y(t.x,t.z),z:t.z+C(-3,3)},3,1.3);t.under=x+2+e.L/9,De(t),Ts(t,400+t.id*30,400,0),t.hidden=!0,t.cx=t.x,t.cz=t.z,t.post=null}}var ws=0,hh=0;function Jf(t){for(let e of me)(e.k==="tunnel"||e.k==="mine")&&e.dig<e.need&&(e.dig+=t,e.dig>=e.need&&e.side===R&&le(e.k==="mine"?"The mine is ready":"The tunnel is ready",{x:e.x,z:e.z,id:"dig"+e.id,side:R}));for(let e of P)e.tun!==void 0&&!e.gone&&jf(e);if(ws-=t,!(ws>0)){ws=.2;for(let e of me){let n=Ut(e.side);if(e.k==="pit"&&!e.used){let i=_t.filter(a=>!a.dead&&a.r.side===n&&T(a.x-e.x,a.z-e.z)<Uf);if(i.length>4){e.used=x,qs(e);let a=Math.min(12,Math.ceil(i.length*.6));for(let o of i.sort(()=>Math.random()-.5)){if(!a--)break;ft(o,o.lead?120:400,null,null)}let s=new Set(i.map(o=>o.r));for(let o of s)o.morale-=15,o.disorder=9,o.spd=0;if(!ot)for(let o=0;o<12;o++)ne.fx.dust({x:e.x+C(-6,6),y:A.y(e.x,e.z),z:e.z+C(-6,6)},3,1.6);j("slam",e,1,.7),j("hurt",e,.8,.9),le(n===R?"Our men fell into pits":"They fell into the pits",i[0].r,n===R)}}if(e.k==="fire"&&e.used&&x-e.used<24)for(let i of _t)!i.dead&&Math.abs(Nn(e,i.x,i.z))<2.8&&(i.r.morale-=i.r.mt?.5:.22,Math.random()<.17&&ft(i,C(30,70),null,null));if(e.side==="b"&&!O&&!e.used&&e.k==="fire"&&ys(e,"w",3)>8&&Ir(e),ot&&e.side==="w"&&!e.used&&(e.k==="fire"?ys(e,"b",3)>9:e.k==="mine"&&e.dig>=e.need&&ys(e,"b",Ds)>11)&&Ir(e),e.k==="tower")for(let i of P)i.gone||(i.side===e.side?i.shoots&&i.r0===void 0&&T(i.x-e.x,i.z-e.z)<12?(i.r0=i.T.range,i.T.range+=14,i.tw=e.id):i.tw===e.id&&i.r0!==void 0&&T(i.x-e.x,i.z-e.z)>15&&(i.T.range=i.r0,i.r0=void 0):i.hidden&&!i.under&&T(i.x-e.x,i.z-e.z)<60&&(i.hidden=!1,i.seen=x))}}}var $f=t=>{if(t.hidden&&!t.under){for(let e of me)if(e.k==="tower"&&e.side!==t.side&&T(t.x-e.x,t.z-e.z)<60)return!1;if(He.length&&Sf(t,Me(t.side,"guer")?9:20))return!1}return t.hidden};function Zf(){for(let t of me)if(t.k==="wall"){let e=t.side==="w"?1:-1;t.in=Math.sign(t.ux*e)||(Nn(t,0,90*e)>0?1:-1)}}var Pr=(t,e,n)=>me.filter(i=>i.side===t&&!(e&&i.old)&&!(n&&!i.kn&&!i.old&&/pit|fire|mine|tunnel/.test(i.k))).map(i=>[i.k,i.x,i.z,i.x2,i.z2].map(a=>typeof a=="number"?+a.toFixed(2):a));var zr=!1,at=null,Qf=null,ep=()=>8-rh().length;var Lr="";var ha=()=>R==="b"?-1:1,ct=12;var Xs=()=>P.filter(t=>t.side===R&&V(t));var Dt=null;var Ft=!1;var Je="start",Hr=!0,bs=!1,tp=null,vt=null;var Dr=0;var vs=()=>K==="fight"&&ei[R]<0&&Xs().some(t=>t.rules.some(e=>e.when==="signal"&&!e.off));var Ks={lure:["Lure them in","Our middle waits out in front, then runs. When they chase it onto the marked ground, give the signal. Both sides close on them."],hill:["Hold the high ground","Guns on top, foot in front. Let them climb and tire. On your signal, everyone goes down at them."],horns:["Hit both sides","The middle holds them. The horse goes wide round both ends and strikes from the side. On your signal, the middle goes in too."],hidden:["Hide in the trees","The horse waits in the woods where they cannot see it. On your signal, it comes out behind them and the middle goes in."],river:["Stop them at the river","They are slow in the water. We stand on the bank and shoot them there. On your signal, everyone goes in."],feint:["Pretend to run","The horse rides up, turns and runs. If they chase it, they end up in front of our guns."],hammer:["One heavy side","Almost everyone on the right. We break their left, then roll up the rest."],smash:["Straight through","Everyone at their middle, now. Quick and bloody. It suits the stronger army."]},xs=(t,e,n,i)=>{let a=ha(),s=null,o=-1e9;for(let r=t;r<=e;r+=4)for(let h=n;h<=i;h+=4){let d=h*a;if(A.wood(r,d)||A.wet(r,d)||A.clear(r,d,8))continue;let c=A.y(r,d)-Math.abs(r)*.04-Math.abs(h-34)*.04;c>o&&(o=c,s={x:r,z:h})}return s||{x:0,z:40}};function np(t){let e=ha(),n={},i=[],a=e>0?Math.PI:0;for(let y of Xs())n[y.role]=y;let s=P.filter(y=>y.side!==R&&V(y)),o=s.length?s.reduce((y,_)=>y+_.z*e,0)/s.length:-34,r=["f0","f1","f2"].map(y=>n[y]).filter(Boolean),h=["h0","h1"].map(y=>n[y]).filter(Boolean),d=n.c,c=n.m,l=n.k,f=y=>y.role==="h1"||y.role==="f2"?1:-1,u=null,p=(y,_,g,E={})=>{if(!y)return;let I=N(_,-Z+8,Z-8),L=N(g,ct+3,Q-8)*e,H=A.clear(I,L,6);H&&(I=H.x,L=N(H.z*e,ct+3,Q-6)*e);for(let F of P)F.side===R&&(F.set_=0);for(let F of i){let B=P[F.id];B.sx=B.x,B.sz=B.z,B.x=F.x,B.z=F.z,B.set_=1}{let F=Mu(I,L,y,e,15);I=F[0],L=F[1]}for(let F of i){let B=P[F.id];B.x=B.sx,B.z=B.sz}i.push({id:y.id,x:I,z:L,yaw:a,st:"hold",rules:[],keep:!1,sneak:0,...E})},w=(y,_,g)=>({when:y,do:"way",p:_.map(E=>[E[0],E[1]*e]),run:1,off:0,...g}),b=y=>({when:y,do:"attack",off:0}),m={keep:!0,rules:[{when:"start",do:"shoot",off:0}]},v=(y,_,g,E,I)=>y.forEach((L,H)=>p(L,_+(H-(y.length-1)/2)*E,g,I&&I(L,H))),M=(y,_)=>{d&&p(d,y,_,d.siege?m:{})};if(t==="lure"){if(r.length<2)return null;let y=xs(-22,22,32,50),_=r[r.length>>1],g=r.filter(I=>I!==_),E=Math.max(ct+4,y.z-30);M(y.x,y.z),p(c,y.x,y.z-8,m),p(_,y.x,E,{rules:[w("near",[[y.x+9,y.z-20],[y.x,y.z-14]],{flee:1})]}),u={x:y.x,z:(y.z-25)*e,r:19},g.forEach((I,L)=>p(I,y.x+(g.length>1?L?1:-1:1)*25,y.z-13,{rules:[b("signal")]})),h.forEach(I=>p(I,y.x+f(I)*44,y.z-6,{rules:[w("signal",[[y.x+f(I)*34,y.z-32],[y.x+f(I)*4,y.z-26]],{hit:1})]})),p(l,y.x,y.z+15)}else if(t==="hill"){let y=xs(-26,26,32,48);M(y.x,y.z),p(c,y.x,y.z-7,m),v(r,y.x,y.z-15,16,()=>({rules:[b("signal")]})),h.forEach(_=>p(_,y.x+f(_)*34,y.z-4,{rules:[b("signal")]})),p(l,y.x,y.z+14),u={x:y.x,z:(y.z-27)*e,r:19}}else if(t==="horns"){if(!h.length)return null;v(r,0,25,17,()=>({rules:[b("signal")]})),p(c,-9,36,m),M(11,39),h.forEach(y=>p(y,f(y)*40,22,{rules:[w("start",[[f(y)*54,0],[f(y)*46,o+6],[f(y)*14,o+2]],{hit:1})]})),p(l,0,48)}else if(t==="hidden"){let y=A.woods.filter(_=>_.z*e>2&&Math.abs(_.x)<Z-10).sort((_,g)=>_.z*e-g.z*e).slice(0,2);if(!y.length||!h.length)return null;v(r,0,27,17,()=>({rules:[b("signal")]})),p(c,-9,38,m),M(11,41),u={x:0,z:16*e,r:21},h.forEach((_,g)=>{let E=y[g%y.length],I=y.length<2&&g?9:0;p(_,E.x+I,Math.max(E.z*e,ct+4),{sneak:1,keep:!0,rules:[w("signal",[[E.x*.6,6],[0,6]],{hit:1})]})}),p(l,0,50)}else if(t==="river"){if(!A.river)return null;let y=g=>{let E=-20;for(let I=-30;I<50;I++)A.wet(g,I*e)&&(E=I);return E},_=g=>Math.max(ct+3,y(g)+7);if(_(0)>48)return null;v(r,0,0,17,()=>({rules:[b("signal")]}));for(let g of i)g.z=_(g.x)*e;p(c,-10,_(-10)+11,m),M(11,_(11)+14),h.forEach(g=>p(g,f(g)*34,_(f(g)*34)+8,{rules:[b("signal")]})),p(l,0,_(0)+26)}else if(t==="feint"){if(!h.length||!h[0].mt)return null;let y=xs(-20,20,34,48);M(y.x,y.z),p(c,y.x,y.z-8,m),r.forEach((_,g)=>p(_,y.x+(g-(r.length-1)/2)*24,y.z-(r.length===3&&g===1?-9:9),{rules:[b("signal")]})),h.forEach((_,g)=>p(_,y.x+(h.length>1?f(_)*13:0),ct+6,{rules:[w("start",[[y.x+f(_)*11,-4]]),{when:"near",do:"feint",off:0},b("signal")]})),p(l,y.x,y.z+16),u={x:y.x,z:(y.z-24)*e,r:19}}else if(t==="hammer"){if(r.length<2)return null;let y=r[0],_=r.slice(1);p(y,-14,38,{rules:[b("signal")]}),M(-2,40),p(c,10,34,m),_.forEach((g,E)=>p(g,24+E*15,22+E*2,{rules:[b("start")]})),h.forEach((g,E)=>p(g,46-E*8,28+E*12,{rules:[w("start",[[56,4],[50-E*6,o+8],[26,o+4]],{hit:1})]})),p(l,6,52)}else if(t==="smash"){if(ut(R)<ut(Ut(R))*1.12)return null;v(r,0,ct+5,15,()=>({rules:[b("start")]})),p(c,-10,ct+16,{rules:[b("start")]}),M(12,40),h.forEach(y=>p(y,f(y)*11,ct+19,{rules:[w("start",[[f(y)*26,0],[f(y)*10,o+8]],{hit:1})]})),p(l,0,ct+32)}return i.length?{L:i,trap:u}:null}var Fs=t=>t.T.range+(t.siege||t.C==="harch"?0:N((A.y(t.x,t.z)-2)*1.5,0,10)),Fr=t=>P.filter(e=>e.side!==t.side&&V(e)&&dn(e)&&T(e.x-t.x,e.z-t.z)<Fs(t));var Ys=null,Zn=null,ip=t=>{let e=pu?.g?.[t],n=(Mt.w?.n===t?Mt.w:Mt.b?.n===t?Mt.b:null)||mr(t,e||t),i=[n.name,n.title];return i.img=n.img,i.sk=n.sk,i.c=n,i};var ap=()=>{let t=Object.keys(Ks).filter(e=>ve[e]);return t.length&&t.every(e=>ri(ve[e])!==null)?t.sort((e,n)=>ve[n].w/ve[n].n-ve[e].w/ve[e].n)[0]:null};function lh(){if(K!=="plan"||Ys)return;let t=O?null:ap();for(let n of q("bplans").children){let i=n.dataset.k,a=O||i==="own"&&!vt?null:ri(ve[i==="own"?"own":i]),s=i===vt&&i!=="own"?ri(ve.own):null;n.setAttribute("aria-pressed",vt===i),n.lastChild.textContent=O||i==="own"&&vt!=="own"?"":(s??a)===null?"...":(s??a)+"%",n.classList.toggle("top",i===t)}let e=O?"Pick a plan, or draw your own. We cannot see how they will stand, so I cannot give you odds.":vt&&vt!=="own"?Ks[vt][1]:vt==="own"?"Your own plan, then. Put your finger on any of our men and draw where they go.":t?`I would ${sp[t]}. But you decide.`:"I am weighing up the plans. Pick one, or draw your own.";q("bline").textContent!==e&&(q("bline").textContent=e)}var sp={lure:"lure them in",hill:"hold the high ground",horns:"hit them on both sides",hidden:"hide the horse in the trees",river:"stop them at the river",feint:"pretend to run",hammer:"put everything on one side",smash:"go straight through them"},ch={stay:"Stay here",charge:"Charge",back:"Fall back",feint:"Fake retreat",square:"Form a square",hide:"Hide in trees",tunnel:"Tunnel, then charge"},op={start:"Now",near:"When they come",signal:"On my signal",half:"If half fall",empty:"Out of shots"},ia={near:"When they come close",signal:"On your signal",half:"If half of them fall",empty:"When out of shots"},rp={stakes:"Stakes",wall:"Ditch",pit:"Pits",tunnel:"Tunnel",mine:"Mine",tower:"Tower",fire:"Fire",bridge:"Bridge"},hp={line:"Draw it on the ground.",spot:"Touch the place.",dig:"Draw from your side to where it should come up.",span:"Touch where it should cross."},aa=t=>t.shoots&&!t.mt,lp=t=>t.some(e=>e.fake)?["stay"]:Object.keys(ch).filter(e=>e==="stay"?Je==="start":e==="charge"?!t.some(n=>n.siege):e==="feint"?t.every(n=>n.mt):e==="square"?t.every(n=>n.type==="foot"&&n.T.forms.includes("square")):e==="hide"?!t.some(n=>n.siege||n.type==="guard"):e==="tunnel"?me.some(n=>n.k==="tunnel"&&n.side===R)&&!t.some(n=>n.siege||n.mt||n.type==="guard"):!0),Nr=t=>["start","near","signal","half",...t.every(e=>e.shoots)?["empty"]:[]],Ur=t=>t.do==="way"?t.foe!==void 0&&P[t.foe]?`go for their ${Qn(P[t.foe])}`:t.flee?"run back along the line":"follow the line":t.do==="attack"||t.do==="charge"?"charge":t.do==="back"?"fall back":t.do==="feint"?"fake a retreat":t.do==="square"?"form a square":t.do==="hide"?"hide in the trees":t.do==="tunnel"?"go through the tunnel and charge":t.do==="shoot"?"stand and shoot":"move";function cp(t){let e=t.rules.filter(s=>!s.off),n=e.find(s=>s.when==="start"),i=s=>s[0].toUpperCase()+s.slice(1),a=[K==="plan"?n?`At the start: ${Ur(n)}`:aa(t)?"Staying here and shooting":"Staying here":i(dh(t))];for(let s of e)ia[s.when]&&a.push(`${ia[s.when]}: ${Ur(s)}`);return a.join(". ")+"."}var dp=(t,e)=>{let n=t.rules.find(i=>!i.off&&i.when===Je);return Je==="start"&&K==="fight"?e==="stay"?t.order==="hold"&&!t.way&&t.form!=="square":e==="square"&&t.form==="square":e==="stay"?!n:!!n&&(n.do===e||e==="charge"&&n.do==="attack")};function up(t){let e=null,n=1e9;for(let i of P)if(i.side!==t.side&&V(i)&&nh(i)&&!(t.side===R&&i.out_)){let a=T(i.x-t.x,i.z-t.z);t.mt?a+=(i.siege?-30:i.type==="bow"?-24:0)+((i.T.hz||1)>1.4&&!i.busy?26:0)-(i.busy?14:0):a+=Math.abs(i.x-t.x)*.4,a<n&&(n=a,e=i)}return e}var dh=t=>t.fake?t.order==="rout"?"running away":t.order==="move"?"on the move":"pretending to be soldiers":t.under?"under the ground":t.tun!==void 0?"going to the tunnel":t.order==="rout"?"running away":t.busy?t.morale<40?"close to breaking":"in the fight":t.order==="attack"?t.only||aa(t)&&!t.melee?t.aim?"shooting":"moving up to shoot":"going in":t.way||t.order==="move"?"on the move":t.order==="feint"?"pretending to run":t.aim?"shooting":t.hidden?"hidden":t.form==="square"?"in a square":t.rules.some(e=>e.when==="signal"&&!e.off)&&K==="fight"?"waiting for your signal":t.shoots&&t.ammo<=0?"out of shots":"holding their ground",fp=t=>t.siege?"Reaches far. Helpless up close.":t.mt?"Fast. Ride round their side. Keep away from pikes.":t.type==="bow"?"Best from a distance.":t.type==="guard"?"If the King falls, the army loses heart.":(t.T.hz||1)>1.4?"Stops horse.":"Strong up close. Weak against horse.",Br="",Ms=null;function pp(t){!Ms&&window.ResizeObserver&&(Ms=new ResizeObserver(()=>q("fhud").style.setProperty("--fb",q("bdock").offsetHeight+"px")),Ms.observe(q("bdock")));let e=q("bdock");if(!e)return;let n=K==="plan",i=mu.filter(V),a=wu[R]&&n?"wait":n?Ys?"talk":zr?"build":i.length?"unit":Hr?"plan":"ready":K==="fight"?i.length?"unit":"fight":"none",s=ut(R),[o,r]=Af(),h=Zn&&performance.now()-Zn.t<4500&&V(Zn.r)?Zn:Zn=null,d=[a,n,s,o,i.map(u=>u.id+dh(u)+u.men.length+u.form+JSON.stringify(u.rules.map(p=>[p.when,p.do,p.off,p.foe]))+(u.shoots?Fr(u).length:"")).join(),h&&h.r.id,vs(),Ft,Je,Hr,bs,zr,at,!!Qf,ep(),de[R],on&&on.t,i.map(Ls).join(),Lr,!!Or,a==="ready"&&!O?ri(ve.own):0,wr,Dt&&[!!Dt.foe,Dt.ord].join(),vt,Dr>0,Gr(),x<22].join("|");if(!t&&d===Br)return;Br=d;let c=q("fhud");if(c.dataset.phase=K,c.dataset.duel=O?1:0,c.dataset.pen=Dt?1:0,c.dataset.m=a,e.dataset.m=a,q("bal").style.setProperty("--w",(s/Math.max(1,s+o)*100).toFixed(1)+"%"),q("nw").textContent=s,q("nb").textContent=o+r,q("fpause").dataset.on=wr?1:0,q("asig").hidden=!vs(),a==="unit"){let u=i.length===1?i[0]:null,p=i.find(m=>m.shoots),w=p?Fr(p).length:0;q("bun").innerHTML=`<b>${u?u.nm:i.length+" bodies of men"}<small>${i.reduce((m,v)=>m+v.men.length,0)} men</small></b><span>${u?cp(u):"They take the same order together."}${p&&u?` Reaches ${Math.round(Fs(p))} m${w?`, ${w} in range`:", nobody in range"}. ${p.ammo} shots left.`:""}${u&&!u.fake&&(u.wind??100)<45?" They are tired.":""}${u&&u.men.some(m=>m.real)?" The King is among them.":""}</span>`,Nr(i).includes(Je)||(Je="start"),q("bwhen").innerHTML=Nr(i).map(m=>`<button data-w="${m}" aria-pressed="${m===Je}"${i.some(v=>v.rules.some(M=>!M.off&&M.when===m))?' data-has="1"':""}>${op[m]}</button>`).join("");let b=i.some(m=>m.rules.some(v=>!v.off&&v.when===Je&&v.do==="way"));q("bverbs").innerHTML=(b?'<button data-v="forget">Cancel the line</button>':"")+lp(i).map(m=>`<button data-v="${m}" aria-pressed="${!(b&&m==="stay")&&i.every(v=>dp(v,m))}">${m==="stay"&&i.every(aa)?"Stay and shoot":ch[m]}</button>`).join("")+(i.some(Ls)?`<button data-v="steady"${de[R]<st.steady?" disabled":""}>Pay them to stand<small>${st.steady}</small></button>`:"")}if(a==="build"&&(q("bwn").textContent=`${de[R]} gold`,q("bwork").innerHTML=Object.keys(st).filter(u=>u!=="steady"&&(u==="scout"?!O:an[u]||Bf(u))).map(u=>{let p=u==="dbl"?P.some(w=>w.side===R&&w.dbl):u[0]==="x"&&th(R).some(w=>w.role===u&&!w.gone);return`<button data-k="${u}" aria-pressed="${at===u}"${p||!kf(u)?" disabled":""}>${an[u]?an[u][0]:rp[u]}<small>${p?"Done":ai(u)||"Free"}</small></button>`}).join(""),q("bwt").textContent=Lr||on?.t||(at?an[at]?`${an[at][1]} ${an[at][2]}`:`${Rr[at][1]} ${hp[Rr[at][2]]}`:"He has the same gold as you. What you keep can steady your men in the fight, but he can steal it."),q("bundo").hidden=!kr.length),a==="ready"&&(q("bopen").innerHTML=`Gold<small>${de[R]}</small>`),a==="fight"&&(q("bscout").innerHTML=at==="scout"?"Cancel":`Scout<small>${ai("scout")||"Free"}</small>`,q("bscout").disabled=de[R]<ai("scout"),q("bscout").setAttribute("aria-pressed",at==="scout")),q("gface").hidden=!(a==="ready"||a==="fight"&&Gr()),q("gface").dataset.new=a==="fight"&&Or&&!bs&&!Ft?1:0,q("gface").dataset.lead=Ft?1:0,q("gface").style.backgroundImage=`url(${ip(oa[R]).img})`,a==="ready"){let u=O?null:ri(ve.own);q("fgo").innerHTML="Begin"+(u===null?"":`<small>${u}% chance</small>`)}a==="plan"&&(lh(),q("fgo").textContent="Begin"),a==="wait"&&(q("bline").textContent="Waiting for your friend");let l=q("btip"),f=K==="fight"&&at==="scout"?"Touch where he should look":on?on.t:h&&!dn(h.r)?`<b>Their ${Qn(h.r)}</b> were here ${Math.round(x-h.r.last.t)} seconds ago.`:h?`<b>Their ${Qn(h.r)}</b> ${h.r.type==="foot"?h.r.T.name+", ":""}${h.r.men.length} men. ${h.r.shoots?`Reaches ${Math.round(Fs(h.r))} m.`:h.r.out_?"A false army.":h.r.dblK?"That is not the real King.":fp(h.r)}`:Dt?Dt.foe?`${Je==="start"?"":ia[Je]+": "}${Dt.L.every(aa)?"Shoot at":"Attack"} their ${Qn(Dt.foe)}`:Je!=="start"?`${ia[Je]}: go here`:"":a==="ready"&&!kr.length&&!Xs().some(u=>u.rules.length)?"Tap any of your men to tell them what to do":K==="fight"&&a==="fight"&&Dr<1&&!Ft&&x<22&&!vs()?"Tap your men to give them orders, or draw where they go":"";l.innerHTML=f,l.hidden=!f||bs||a==="build"||a==="plan"||a==="talk",q("ball").hidden=a!=="fight",q("lead").setAttribute("aria-pressed",Ft),q("lead").hidden=!!O,q("lead").textContent=Ft?"I take over":"You lead",q("take").hidden=!Ft,q("allat").hidden=q("allho").hidden=Ft}var Or=null;var Gr=()=>document.body.dataset.gen!=="0";var mp=["idle","walk","run","slash","attack2","impact","death","death2","death3","cheer","taunt","kneel","draw","aim","uidle","swalk","gsidle","gswalk","gsspin","gsattack","gsdeath","charge","rear","level","lwalk","thrust","chop","slant","ready","fire","load","throw","couch","shoot","rshoot"],gp=["hold","move","attack","feint","hide","rout"],yp=["line","loose","square","wedge"],Ji=t=>N(Math.round(t*280),-32767,32767);function wp(){let t=new ArrayBuffer(4+P.length*12+_t.length*8),e=new DataView(t);e.setFloat32(0,x);let n=4;for(let i of P)e.setInt16(n,Ji(i.x)),e.setInt16(n+2,Ji(i.z)),e.setInt16(n+4,Math.round(Fe(i.yaw)*1e4)),e.setUint8(n+6,yp.indexOf(i.form)),e.setUint8(n+7,gp.indexOf(i.order)),e.setUint8(n+8,N(i.morale,0,255)),e.setUint8(n+9,(i.hidden?1:0)|(i.busy?2:0)|(i.cover?4:0)|(i.gone?8:0)),e.setUint8(n+10,N(i.spd*20,0,255)),e.setUint8(n+11,i.wind??100),n+=12;for(let i of _t)e.setInt16(n,Ji(i.x)),e.setInt16(n+2,Ji(i.z)),e.setInt8(n+4,Math.round(Fe(i.yaw)/Math.PI*127)),e.setUint8(n+5,(a=>a&31|(a&32?128:0))(Math.max(0,mp.indexOf(i.clip)))|(i.dead?32:0)|(i.out?64:0)),e.setUint8(n+6,Math.round(i.t*30)&255),e.setUint8(n+7,N(Math.round(i.w*100),0,255)),n+=8;return t}function bp(t){let e=Math.min(1,t*9);for(let n of P)if(n.nx!==void 0){n.x+=(n.nx-n.x)*e,n.z+=(n.nz-n.z)*e,n.yaw+=Fe(n.nyaw-n.yaw)*e;for(let i of n.men)i.x+=(i.nx-i.x)*e,i.z+=(i.nz-i.z)*e,i.yaw+=Fe(i.nyaw-i.yaw)*e,i.y=A.y(i.x,i.z),i.t+=t*i.w,i.pt+=t,i.mix<1&&(i.mix=Math.min(1,i.mix+t/i.fade))}Zr(t),oh(t),ah(t)}var uh=null;onmessage=t=>{let e=t.data;if(e.g&&(uh=e.g),!!e.d)try{let n=performance.now(),i=jr(e.d,uh);postMessage({k:e.k,v:e.v,win:i.win,a:i.a,b:i.b,T:i.T,ms:performance.now()-n})}catch(n){postMessage({k:e.k,v:e.v,bad:String(n&&n.stack||n)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
