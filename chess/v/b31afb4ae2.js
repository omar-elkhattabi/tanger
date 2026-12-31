(()=>{globalThis.document||={getElementById:()=>null,createElement:()=>({getContext:()=>null,style:{}}),createElementNS:()=>({style:{}}),querySelectorAll:()=>[],body:{dataset:{}},addEventListener(){},baseURI:""};globalThis.Image||=class{decode(){return Promise.resolve()}};globalThis.innerWidth||=400;globalThis.innerHeight||=800;globalThis.window||=globalThis;globalThis.localStorage||={getItem:()=>null,setItem(){}};var Xi=0,Rr=1,Ie=2;var Us=1;var Fs=100;var Ns=204,Os=205;var Bs=0,Hs=1,Vs=2,ii=3,Gs=4,Ws=5,Xs=6,qs=7,Eo=0;var Ys="attached",To="detached",Cr=300;var qi=1e3,Fn=1001,$s=1002,Yi=1003;var Ir=1006;var Ao=1008;var Ro=1009;var fs=1015;var ui=1023;var si=2300,$i=2301,bi=2302,Zs=2400,js=2401,Js=2402;var Co=0;var Pr="",Et="srgb",zr="srgb-linear",Lr="linear",Zi="srgb";var Be=7680;var Ks=519;var Qs=35044;var Qe=2e3,ji=2001,en=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tr=1234567,kr=Math.PI/180,Dr=180/Math.PI;function Pe(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ct[n&255]+ct[n>>8&255]+ct[n>>16&255]+ct[n>>24&255]+"-"+ct[t&255]+ct[t>>8&255]+"-"+ct[t>>16&15|64]+ct[t>>24&255]+"-"+ct[e&63|128]+ct[e>>8&255]+"-"+ct[e>>16&255]+ct[e>>24&255]+ct[i&255]+ct[i>>8&255]+ct[i>>16&255]+ct[i>>24&255]).toLowerCase()}function gt(n,t,e){return Math.max(t,Math.min(e,n))}function ds(n,t){return(n%t+t)%t}function Io(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Po(n,t,e){return n!==t?(e-n)/(t-n):0}function dn(n,t,e){return(1-e)*n+e*t}function zo(n,t,e,i){return dn(n,t,1-Math.exp(-e*i))}function Lo(n,t=1){return t-Math.abs(ds(n,t*2)-t)}function ko(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Do(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Uo(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fo(n,t){return n+Math.random()*(t-n)}function No(n){return n*(.5-Math.random())}function Oo(n){n!==void 0&&(tr=n);let t=tr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bo(n){return n*kr}function Ho(n){return n*Dr}function Vo(n){return(n&n-1)===0&&n!==0}function Go(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xo(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),h=o((t+i)/2),c=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*c,l*f,a*u);break;case"YZY":n.set(l*f,a*h,l*c,a*u);break;case"ZXZ":n.set(l*c,l*f,a*h,a*u);break;case"XZX":n.set(a*h,l*p,l*d,a*u);break;case"YXY":n.set(l*d,a*h,l*p,a*u);break;case"ZYZ":n.set(l*p,l*d,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:kr,RAD2DEG:Dr,generateUUID:Pe,clamp:gt,euclideanModulo:ds,mapLinear:Io,inverseLerp:Po,lerp:dn,damp:zo,pingpong:Lo,smoothstep:ko,smootherstep:Do,randInt:Uo,randFloat:Fo,randFloatSpread:No,seededRandom:Oo,degToRad:Bo,radToDeg:Ho,isPowerOfTwo:Vo,ceilPowerOfTwo:Go,floorPowerOfTwo:Wo,setQuaternionFromProperEuler:Xo,normalize:mt,denormalize:Ke},rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},F=class n{constructor(t,e,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],c=i[7],f=i[2],d=i[5],p=i[8],x=s[0],y=s[3],m=s[6],v=s[1],w=s[4],b=s[7],g=s[2],T=s[5],C=s[8];return r[0]=o*x+a*v+l*g,r[3]=o*y+a*w+l*T,r[6]=o*m+a*b+l*C,r[1]=u*x+h*v+c*g,r[4]=u*y+h*w+c*T,r[7]=u*m+h*b+c*C,r[2]=f*x+d*v+p*g,r[5]=f*y+d*w+p*T,r[8]=f*m+d*b+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*o*h-e*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],c=h*o-a*u,f=a*l-h*r,d=u*r-o*l,p=e*c+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=c*x,t[1]=(s*u-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wi.makeScale(t,e)),this}rotate(t){return this.premultiply(wi.makeRotation(-t)),this}translate(t,e){return this.premultiply(wi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wi=new F;function qo(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var Ct={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Zi&&(n.r=te(n.r),n.g=te(n.g),n.b=te(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Zi&&(n.r=tn(n.r),n.g=tn(n.g),n.b=tn(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pr?Lr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function te(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr=[.64,.33,.3,.6,.15,.06],ir=[.2126,.7152,.0722],sr=[.3127,.329],rr=new F().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),or=new F().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[zr]:{primaries:nr,whitePoint:sr,transfer:Lr,toXYZ:rr,fromXYZ:or,luminanceCoefficients:ir,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:nr,whitePoint:sr,transfer:Zi,toXYZ:rr,fromXYZ:or,luminanceCoefficients:ir,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});var He,Ji=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{He===void 0&&(He=er("canvas")),He.width=t.width,He.height=t.height;let i=He.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=He}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=te(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(te(e[i]/255)*255):e[i]=te(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yo=0,Ki=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yo++}),this.uuid=Pe(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Si(s[o].image)):r.push(Si(s[o]))}else r=Si(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Si(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ji.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $o=0,ce=class n extends en{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fn,s=Fn,r=Ir,o=Ao,a=ui,l=Ro,u=n.DEFAULT_ANISOTROPY,h=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$o++}),this.uuid=Pe(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case $s:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case $s:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ce.DEFAULT_IMAGE=null;ce.DEFAULT_MAPPING=Cr;ce.DEFAULT_ANISOTROPY=1;var at=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,u=l[0],h=l[4],c=l[8],f=l[1],d=l[5],p=l[9],x=l[2],y=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(c-x)<.01&&Math.abs(p-y)<.01){if(Math.abs(h+f)<.1&&Math.abs(c+x)<.1&&Math.abs(p+y)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(u+1)/2,b=(d+1)/2,g=(m+1)/2,T=(h+f)/4,C=(c+x)/4,R=(p+y)/4;return w>b&&w>g?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=C/i):b>g?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=R/s):g<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(g),i=C/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((y-p)*(y-p)+(c-x)*(c-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(c-x)/v,this.z=(f-h)/v,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var K=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],c=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=c;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(c!==x||l!==f||u!==d||h!==p){let y=1-a,m=l*f+u*d+h*p+c*x,v=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let g=Math.sqrt(w),T=Math.atan2(g,m*v);y=Math.sin(y*T)/g,a=Math.sin(a*T)/g}let b=a*v;if(l=l*y+f*b,u=u*y+d*b,h=h*y+p*b,c=c*y+x*b,y===1-a){let g=1/Math.sqrt(l*l+u*u+h*h+c*c);l*=g,u*=g,h*=g,c*=g}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],c=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*c+l*d-u*f,t[e+1]=l*p+h*f+u*c-a*d,t[e+2]=u*p+h*d+a*f-l*c,t[e+3]=h*p-a*c-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),c=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"YXZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"ZXY":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"ZYX":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"YZX":this._x=f*h*c+u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c-f*d*p;break;case"XZY":this._x=f*h*c-u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],h=e[6],c=e[10],f=i+a+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>c){let d=2*Math.sqrt(1+i-a-c);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>c){let d=2*Math.sqrt(1+a-i-c);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+c-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),c=Math.sin((1-e)*h)/u,f=Math.sin(e*h)/u;return this._w=o*c+this._w*f,this._x=i*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ar.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ar.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),h=2*(a*e-r*s),c=2*(r*i-o*e);return this.x=e+l*u+o*c-a*h,this.y=i+l*h+a*u-r*c,this.z=s+l*c+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ei.copy(this).projectOnVector(t),this.sub(Ei)}reflect(t){return this.sub(Ei.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ei=new _,ar=new K,he=class{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dt):Dt.fromBufferAttribute(r,o),Dt.applyMatrix4(t.matrixWorld),this.expandByPoint(Dt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nn.copy(i.boundingBox)),Nn.applyMatrix4(t.matrixWorld),this.union(Nn)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dt),Dt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cn),On.subVectors(this.max,cn),Ve.subVectors(t.a,cn),Ge.subVectors(t.b,cn),We.subVectors(t.c,cn),ie.subVectors(Ge,Ve),se.subVectors(We,Ge),Me.subVectors(Ve,We);let e=[0,-ie.z,ie.y,0,-se.z,se.y,0,-Me.z,Me.y,ie.z,0,-ie.x,se.z,0,-se.x,Me.z,0,-Me.x,-ie.y,ie.x,0,-se.y,se.x,0,-Me.y,Me.x,0];return!Ti(e,Ve,Ge,We,On)||(e=[1,0,0,0,1,0,0,0,1],!Ti(e,Ve,Ge,We,On))?!1:(Bn.crossVectors(ie,se),e=[Bn.x,Bn.y,Bn.z],Ti(e,Ve,Ge,We,On))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zt=[new _,new _,new _,new _,new _,new _,new _,new _],Dt=new _,Nn=new he,Ve=new _,Ge=new _,We=new _,ie=new _,se=new _,Me=new _,cn=new _,On=new _,Bn=new _,be=new _;function Ti(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){be.fromArray(n,r);let a=s.x*Math.abs(be.x)+s.y*Math.abs(be.y)+s.z*Math.abs(be.z),l=t.dot(be),u=e.dot(be),h=i.dot(be);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var Zo=new he,hn=new _,Ai=new _,Pt=class{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zo.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);let e=hn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(hn,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ai.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(Ai)),this.expandByPoint(hn.copy(t.center).sub(Ai))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jt=new _,Ri=new _,Hn=new _,re=new _,Ci=new _,Vn=new _,Ii=new _,pn=class{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jt.copy(this.origin).addScaledVector(this.direction,e),jt.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ri.copy(t).add(e).multiplyScalar(.5),Hn.copy(e).sub(t).normalize(),re.copy(this.origin).sub(Ri);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hn),a=re.dot(this.direction),l=-re.dot(Hn),u=re.lengthSq(),h=Math.abs(1-o*o),c,f,d,p;if(h>0)if(c=o*l-a,f=o*a-l,p=r*h,c>=0)if(f>=-p)if(f<=p){let x=1/h;c*=x,f*=x,d=c*(c+o*f+2*a)+f*(o*c+f+2*l)+u}else f=r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f=-r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f<=-p?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ri).addScaledVector(Hn,f),d}intersectSphere(t,e){jt.subVectors(t.center,this.origin);let i=jt.dot(this.direction),s=jt.dot(jt)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(a=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jt)!==null}intersectTriangle(t,e,i,s,r){Ci.subVectors(e,t),Vn.subVectors(i,t),Ii.crossVectors(Ci,Vn);let o=this.direction.dot(Ii),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;re.subVectors(this.origin,t);let l=a*this.direction.dot(Vn.crossVectors(re,Vn));if(l<0)return null;let u=a*this.direction.dot(Ci.cross(re));if(u<0||l+u>o)return null;let h=-a*re.dot(Ii);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},D=class n{constructor(t,e,i,s,r,o,a,l,u,h,c,f,d,p,x,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,h,c,f,d,p,x,y)}set(t,e,i,s,r,o,a,l,u,h,c,f,d,p,x,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=h,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Xe.setFromMatrixColumn(t,0).length(),r=1/Xe.setFromMatrixColumn(t,1).length(),o=1/Xe.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*c,p=a*h,x=a*c;e[0]=l*h,e[4]=-l*c,e[8]=u,e[1]=d+p*u,e[5]=f-x*u,e[9]=-a*l,e[2]=x-f*u,e[6]=p+d*u,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*c,p=u*h,x=u*c;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*u,e[1]=o*c,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*c,p=u*h,x=u*c;e[0]=f-x*a,e[4]=-o*c,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*c,p=a*h,x=a*c;e[0]=l*h,e[4]=p*u-d,e[8]=f*u+x,e[1]=l*c,e[5]=x*u+f,e[9]=d*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*u,p=a*l,x=a*u;e[0]=l*h,e[4]=x-f*c,e[8]=p*c+d,e[1]=c,e[5]=o*h,e[9]=-a*h,e[2]=-u*h,e[6]=d*c+p,e[10]=f-x*c}else if(t.order==="XZY"){let f=o*l,d=o*u,p=a*l,x=a*u;e[0]=l*h,e[4]=-c,e[8]=u*h,e[1]=f*c+x,e[5]=o*h,e[9]=d*c-p,e[2]=p*c-d,e[6]=a*h,e[10]=x*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jo,t,Jo)}lookAt(t,e,i){let s=this.elements;return wt.subVectors(t,e),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),oe.crossVectors(i,wt),oe.lengthSq()===0&&(Math.abs(i.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),oe.crossVectors(i,wt)),oe.normalize(),Gn.crossVectors(wt,oe),s[0]=oe.x,s[4]=Gn.x,s[8]=wt.x,s[1]=oe.y,s[5]=Gn.y,s[9]=wt.y,s[2]=oe.z,s[6]=Gn.z,s[10]=wt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],c=i[5],f=i[9],d=i[13],p=i[2],x=i[6],y=i[10],m=i[14],v=i[3],w=i[7],b=i[11],g=i[15],T=s[0],C=s[4],R=s[8],L=s[12],z=s[1],B=s[5],it=s[9],st=s[13],Vt=s[2],Oe=s[6],_e=s[10],zn=s[14],Ln=s[3],kn=s[7],Dn=s[11],Un=s[15];return r[0]=o*T+a*z+l*Vt+u*Ln,r[4]=o*C+a*B+l*Oe+u*kn,r[8]=o*R+a*it+l*_e+u*Dn,r[12]=o*L+a*st+l*zn+u*Un,r[1]=h*T+c*z+f*Vt+d*Ln,r[5]=h*C+c*B+f*Oe+d*kn,r[9]=h*R+c*it+f*_e+d*Dn,r[13]=h*L+c*st+f*zn+d*Un,r[2]=p*T+x*z+y*Vt+m*Ln,r[6]=p*C+x*B+y*Oe+m*kn,r[10]=p*R+x*it+y*_e+m*Dn,r[14]=p*L+x*st+y*zn+m*Un,r[3]=v*T+w*z+b*Vt+g*Ln,r[7]=v*C+w*B+b*Oe+g*kn,r[11]=v*R+w*it+b*_e+g*Dn,r[15]=v*L+w*st+b*zn+g*Un,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],h=t[2],c=t[6],f=t[10],d=t[14],p=t[3],x=t[7],y=t[11],m=t[15];return p*(+r*l*c-s*u*c-r*a*f+i*u*f+s*a*d-i*l*d)+x*(+e*l*d-e*u*f+r*o*f-s*o*d+s*u*h-r*l*h)+y*(+e*u*c-e*a*d-r*o*c+i*o*d+r*a*h-i*u*h)+m*(-s*a*h-e*l*c+e*a*f+s*o*c-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],c=t[9],f=t[10],d=t[11],p=t[12],x=t[13],y=t[14],m=t[15],v=c*y*u-x*f*u+x*l*d-a*y*d-c*l*m+a*f*m,w=p*f*u-h*y*u-p*l*d+o*y*d+h*l*m-o*f*m,b=h*x*u-p*c*u+p*a*d-o*x*d-h*a*m+o*c*m,g=p*c*l-h*x*l-p*a*f+o*x*f+h*a*y-o*c*y,T=e*v+i*w+s*b+r*g;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=v*C,t[1]=(x*f*r-c*y*r-x*s*d+i*y*d+c*s*m-i*f*m)*C,t[2]=(a*y*r-x*l*r+x*s*u-i*y*u-a*s*m+i*l*m)*C,t[3]=(c*l*r-a*f*r-c*s*u+i*f*u+a*s*d-i*l*d)*C,t[4]=w*C,t[5]=(h*y*r-p*f*r+p*s*d-e*y*d-h*s*m+e*f*m)*C,t[6]=(p*l*r-o*y*r-p*s*u+e*y*u+o*s*m-e*l*m)*C,t[7]=(o*f*r-h*l*r+h*s*u-e*f*u-o*s*d+e*l*d)*C,t[8]=b*C,t[9]=(p*c*r-h*x*r-p*i*d+e*x*d+h*i*m-e*c*m)*C,t[10]=(o*x*r-p*a*r+p*i*u-e*x*u-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*c*r-h*i*u+e*c*u+o*i*d-e*a*d)*C,t[12]=g*C,t[13]=(h*x*s-p*c*s+p*i*f-e*x*f-h*i*y+e*c*y)*C,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*y-e*a*y)*C,t[15]=(o*c*s-h*a*s+h*i*l-e*c*l-o*i*f+e*a*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,h=o+o,c=a+a,f=r*u,d=r*h,p=r*c,x=o*h,y=o*c,m=a*c,v=l*u,w=l*h,b=l*c,g=i.x,T=i.y,C=i.z;return s[0]=(1-(x+m))*g,s[1]=(d+b)*g,s[2]=(p-w)*g,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(f+m))*T,s[6]=(y+v)*T,s[7]=0,s[8]=(p+w)*C,s[9]=(y-v)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Xe.set(s[0],s[1],s[2]).length(),o=Xe.set(s[4],s[5],s[6]).length(),a=Xe.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ut.copy(this);let u=1/r,h=1/o,c=1/a;return Ut.elements[0]*=u,Ut.elements[1]*=u,Ut.elements[2]*=u,Ut.elements[4]*=h,Ut.elements[5]*=h,Ut.elements[6]*=h,Ut.elements[8]*=c,Ut.elements[9]*=c,Ut.elements[10]*=c,e.setFromRotationMatrix(Ut),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qe){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),c=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Qe)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ji)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qe){let l=this.elements,u=1/(e-t),h=1/(i-s),c=1/(o-r),f=(e+t)*u,d=(i+s)*h,p,x;if(a===Qe)p=(o+r)*c,x=-2*c;else if(a===ji)p=r*c,x=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xe=new _,Ut=new D,jo=new _(0,0,0),Jo=new _(1,1,1),oe=new _,Gn=new _,wt=new _,lr=new D,cr=new K,Tt=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],c=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lr,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cr.setFromEuler(this),this.setFromQuaternion(cr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER="XYZ";var ri=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ko=0,hr=new _,qe=new K,Jt=new D,Wn=new _,un=new _,Qo=new _,ta=new K,ur=new _(1,0,0),fr=new _(0,1,0),dr=new _(0,0,1),pr={type:"added"},ea={type:"removed"},Ye={type:"childadded",child:null},Pi={type:"childremoved",child:null},Mt=class n extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ko++}),this.uuid=Pe(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new _,e=new Tt,i=new K,s=new _(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new D},normalMatrix:{value:new F}}),this.matrix=new D,this.matrixWorld=new D,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qe.setFromAxisAngle(t,e),this.quaternion.multiply(qe),this}rotateOnWorldAxis(t,e){return qe.setFromAxisAngle(t,e),this.quaternion.premultiply(qe),this}rotateX(t){return this.rotateOnAxis(ur,t)}rotateY(t){return this.rotateOnAxis(fr,t)}rotateZ(t){return this.rotateOnAxis(dr,t)}translateOnAxis(t,e){return hr.copy(t).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ur,t)}translateY(t){return this.translateOnAxis(fr,t)}translateZ(t){return this.translateOnAxis(dr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jt.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wn.copy(t):Wn.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jt.lookAt(un,Wn,this.up):Jt.lookAt(Wn,un,this.up),this.quaternion.setFromRotationMatrix(Jt),s&&(Jt.extractRotation(s.matrixWorld),qe.setFromRotationMatrix(Jt),this.quaternion.premultiply(qe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pr),Ye.child=t,this.dispatchEvent(Ye),Ye.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ea),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pr),Ye.child=t,this.dispatchEvent(Ye),Ye.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,t,Qo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,ta,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),h=o(t.images),c=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Mt.DEFAULT_UP=new _(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=new _,Kt=new _,zi=new _,Qt=new _,$e=new _,Ze=new _,mr=new _,Li=new _,ki=new _,Di=new _,Ui=new at,Fi=new at,Ni=new at,Te=class n{constructor(t=new _,e=new _,i=new _){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ft.subVectors(t,e),s.cross(Ft);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ft.subVectors(s,e),Kt.subVectors(i,e),zi.subVectors(t,e);let o=Ft.dot(Ft),a=Ft.dot(Kt),l=Ft.dot(zi),u=Kt.dot(Kt),h=Kt.dot(zi),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(u*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qt.x),l.addScaledVector(o,Qt.y),l.addScaledVector(a,Qt.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ui.setScalar(0),Fi.setScalar(0),Ni.setScalar(0),Ui.fromBufferAttribute(t,e),Fi.fromBufferAttribute(t,i),Ni.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ui,r.x),o.addScaledVector(Fi,r.y),o.addScaledVector(Ni,r.z),o}static isFrontFacing(t,e,i,s){return Ft.subVectors(i,e),Kt.subVectors(t,e),Ft.cross(Kt).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ft.subVectors(this.c,this.b),Kt.subVectors(this.a,this.b),Ft.cross(Kt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$e.subVectors(s,i),Ze.subVectors(r,i),Li.subVectors(t,i);let l=$e.dot(Li),u=Ze.dot(Li);if(l<=0&&u<=0)return e.copy(i);ki.subVectors(t,s);let h=$e.dot(ki),c=Ze.dot(ki);if(h>=0&&c<=h)return e.copy(s);let f=l*c-h*u;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector($e,o);Di.subVectors(t,r);let d=$e.dot(Di),p=Ze.dot(Di);if(p>=0&&d<=p)return e.copy(r);let x=d*u-l*p;if(x<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(i).addScaledVector(Ze,a);let y=h*p-d*c;if(y<=0&&c-h>=0&&d-p>=0)return mr.subVectors(r,s),a=(c-h)/(c-h+(d-p)),e.copy(s).addScaledVector(mr,a);let m=1/(y+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector($e,o).addScaledVector(Ze,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ur={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ae={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function Oi(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var q=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Et){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ct.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ct.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ct.workingColorSpace){if(t=ds(t,1),e=gt(e,0,1),i=gt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Oi(o,r,t+1/3),this.g=Oi(o,r,t),this.b=Oi(o,r,t-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(t,e=Et){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Et){let i=Ur[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=te(t.r),this.g=te(t.g),this.b=te(t.b),this}copyLinearToSRGB(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Et){return Ct.fromWorkingColorSpace(ht.copy(this),t),Math.round(gt(ht.r*255,0,255))*65536+Math.round(gt(ht.g*255,0,255))*256+Math.round(gt(ht.b*255,0,255))}getHexString(t=Et){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ct.workingColorSpace){Ct.fromWorkingColorSpace(ht.copy(this),e);let i=ht.r,s=ht.g,r=ht.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let c=o-a;switch(u=h<=.5?c/(o+a):c/(2-o-a),o){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(ht.copy(this),e),t.r=ht.r,t.g=ht.g,t.b=ht.b,t}getStyle(t=Et){Ct.fromWorkingColorSpace(ht.copy(this),t);let e=ht.r,i=ht.g,s=ht.b;return t!==Et?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ae),this.setHSL(ae.h+t,ae.s+e,ae.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ae),t.getHSL(Xn);let i=dn(ae.h,Xn.h,e),s=dn(ae.s,Xn.s,e),r=dn(ae.l,Xn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ht=new q;q.NAMES=Ur;var na=0,oi=class extends en{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=Pe(),this.name="",this.blending=Us,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ns,this.blendDst=Os,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ks,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ns&&(i.blendSrc=this.blendSrc),this.blendDst!==Os&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ii&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ks&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Be&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Be&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Be&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tt=new _,qn=new rt,It=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qs,this.updateRanges=[],this.gpuType=fs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix3(t),this.setXY(e,qn.x,qn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tt.fromBufferAttribute(this,e),tt.applyMatrix3(t),this.setXYZ(e,tt.x,tt.y,tt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tt.fromBufferAttribute(this,e),tt.applyMatrix4(t),this.setXYZ(e,tt.x,tt.y,tt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tt.fromBufferAttribute(this,e),tt.applyNormalMatrix(t),this.setXYZ(e,tt.x,tt.y,tt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tt.fromBufferAttribute(this,e),tt.transformDirection(t),this.setXYZ(e,tt.x,tt.y,tt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ke(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=mt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=mt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=mt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=mt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=mt(e,this.array),i=mt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=mt(e,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=mt(e,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qs&&(t.usage=this.usage),t}};var Qi=class extends It{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ts=class extends It{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var mn=class extends It{constructor(t,e,i){super(new Float32Array(t),e,i)}},ia=0,Rt=new D,Bi=new Mt,je=new _,St=new he,fn=new he,ot=new _,ue=class n extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=Pe(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qo(t)?ts:Qi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new F().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rt.makeRotationFromQuaternion(t),this.applyMatrix4(Rt),this}rotateX(t){return Rt.makeRotationX(t),this.applyMatrix4(Rt),this}rotateY(t){return Rt.makeRotationY(t),this.applyMatrix4(Rt),this}rotateZ(t){return Rt.makeRotationZ(t),this.applyMatrix4(Rt),this}translate(t,e,i){return Rt.makeTranslation(t,e,i),this.applyMatrix4(Rt),this}scale(t,e,i){return Rt.makeScale(t,e,i),this.applyMatrix4(Rt),this}lookAt(t){return Bi.lookAt(t),Bi.updateMatrix(),this.applyMatrix4(Bi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(je).negate(),this.translate(je.x,je.y,je.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new he);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];St.setFromBufferAttribute(r),this.morphTargetsRelative?(ot.addVectors(this.boundingBox.min,St.min),this.boundingBox.expandByPoint(ot),ot.addVectors(this.boundingBox.max,St.max),this.boundingBox.expandByPoint(ot)):(this.boundingBox.expandByPoint(St.min),this.boundingBox.expandByPoint(St.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){let i=this.boundingSphere.center;if(St.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(ot.addVectors(St.min,fn.min),St.expandByPoint(ot),ot.addVectors(St.max,fn.max),St.expandByPoint(ot)):(St.expandByPoint(fn.min),St.expandByPoint(fn.max))}St.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ot.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ot));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)ot.fromBufferAttribute(a,u),l&&(je.fromBufferAttribute(t,u),ot.add(je)),s=Math.max(s,i.distanceToSquared(ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new _,l[R]=new _;let u=new _,h=new _,c=new _,f=new rt,d=new rt,p=new rt,x=new _,y=new _;function m(R,L,z){u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),c.fromBufferAttribute(i,z),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,z),h.sub(u),c.sub(u),d.sub(f),p.sub(f);let B=1/(d.x*p.y-p.x*d.y);isFinite(B)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(c,-d.y).multiplyScalar(B),y.copy(c).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(B),a[R].add(x),a[L].add(x),a[z].add(x),l[R].add(y),l[L].add(y),l[z].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,L=v.length;R<L;++R){let z=v[R],B=z.start,it=z.count;for(let st=B,Vt=B+it;st<Vt;st+=3)m(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let w=new _,b=new _,g=new _,T=new _;function C(R){g.fromBufferAttribute(s,R),T.copy(g);let L=a[R];w.copy(L),w.sub(g.multiplyScalar(g.dot(L))).normalize(),b.crossVectors(T,L);let B=b.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,B)}for(let R=0,L=v.length;R<L;++R){let z=v[R],B=z.start,it=z.count;for(let st=B,Vt=B+it;st<Vt;st+=3)C(t.getX(st+0)),C(t.getX(st+1)),C(t.getX(st+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new _,r=new _,o=new _,a=new _,l=new _,u=new _,h=new _,c=new _;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),y=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,y),a.add(h),l.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ot.fromBufferAttribute(t,e),ot.normalize(),t.setXYZ(e,ot.x,ot.y,ot.z)}toNonIndexed(){function t(a,l){let u=a.array,h=a.itemSize,c=a.normalized,f=new u.constructor(l.length*h),d=0,p=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=u[d++]}return new It(f,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,c=u.length;h<c;h++){let f=u[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,f=u.length;c<f;c++){let d=u[c];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],c=r[u];for(let f=0,d=c.length;f<d;f++)h.push(c[f].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gr=new D,we=new pn,Yn=new Pt,xr=new _,$n=new _,Zn=new _,jn=new _,Hi=new _,Jn=new _,yr=new _,Kn=new _,fe=class extends Mt{constructor(t=new ue,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jn.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],c=r[l];h!==0&&(Hi.fromBufferAttribute(c,t),o?Jn.addScaledVector(Hi,h):Jn.addScaledVector(Hi.sub(e),h))}e.add(Jn)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(r),we.copy(t.ray).recast(t.near),!(Yn.containsPoint(we.origin)===!1&&(we.intersectSphere(Yn,xr)===null||we.origin.distanceToSquared(xr)>(t.far-t.near)**2))&&(gr.copy(r).invert(),we.copy(t.ray).applyMatrix4(gr),!(i.boundingBox!==null&&we.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,we)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let y=f[p],m=o[y.materialIndex],v=Math.max(y.start,d.start),w=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let b=v,g=w;b<g;b+=3){let T=a.getX(b),C=a.getX(b+1),R=a.getX(b+2);s=Qn(this,m,t,i,u,h,c,T,C,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=p,m=x;y<m;y+=3){let v=a.getX(y),w=a.getX(y+1),b=a.getX(y+2);s=Qn(this,o,t,i,u,h,c,v,w,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let y=f[p],m=o[y.materialIndex],v=Math.max(y.start,d.start),w=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let b=v,g=w;b<g;b+=3){let T=b,C=b+1,R=b+2;s=Qn(this,m,t,i,u,h,c,T,C,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let y=p,m=x;y<m;y+=3){let v=y,w=y+1,b=y+2;s=Qn(this,o,t,i,u,h,c,v,w,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function sa(n,t,e,i,s,r,o,a){let l;if(t.side===Rr?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;Kn.copy(a),Kn.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(Kn);return u<e.near||u>e.far?null:{distance:u,point:Kn.clone(),object:n}}function Qn(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,$n),n.getVertexPosition(l,Zn),n.getVertexPosition(u,jn);let h=sa(n,t,e,i,$n,Zn,jn,yr);if(h){let c=new _;Te.getBarycoord(yr,$n,Zn,jn,c),s&&(h.uv=Te.getInterpolatedAttribute(s,a,l,u,c,new rt)),r&&(h.uv1=Te.getInterpolatedAttribute(r,a,l,u,c,new rt)),o&&(h.normal=Te.getInterpolatedAttribute(o,a,l,u,c,new _),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new _,materialIndex:0};Te.getNormal($n,Zn,jn,f.normal),h.face=f,h.barycoord=c}return h}function ra(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _t(n){let t={};for(let e=0;e<n.length;e++){let i=ra(n[e]);for(let s in i)t[s]=i[s]}return t}var Vi=new _,oa=new _,aa=new F,le=class{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vi.subVectors(i,e).cross(oa.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Vi),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||aa.getNormalMatrix(t),s=this.coplanarPoint(Vi).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Se=new Pt,ti=new _,li=class{constructor(t=new le,e=new le,i=new le,s=new le,r=new le,o=new le){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qe){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],c=s[6],f=s[7],d=s[8],p=s[9],x=s[10],y=s[11],m=s[12],v=s[13],w=s[14],b=s[15];if(i[0].setComponents(l-r,f-u,y-d,b-m).normalize(),i[1].setComponents(l+r,f+u,y+d,b+m).normalize(),i[2].setComponents(l+o,f+h,y+p,b+v).normalize(),i[3].setComponents(l-o,f-h,y-p,b-v).normalize(),i[4].setComponents(l-a,f-c,y-x,b-w).normalize(),e===Qe)i[5].setComponents(l+a,f+c,y+x,b+w).normalize();else if(e===ji)i[5].setComponents(a,c,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Se.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Se)}intersectsSprite(t){return Se.center.set(0,0,0),Se.radius=.7071067811865476,Se.applyMatrix4(t.matrixWorld),this.intersectsSphere(Se)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ti.x=s.normal.x>0?t.max.x:t.min.x,ti.y=s.normal.y>0?t.max.y:t.min.y,ti.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ti)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ca=`#ifdef USE_ALPHAHASH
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
#endif`,ha=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ua=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,da=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pa=`#ifdef USE_AOMAP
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
#endif`,ma=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ga=`#ifdef USE_BATCHING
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
#endif`,xa=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ya=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,va=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_a=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ma=`#ifdef USE_IRIDESCENCE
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
#endif`,ba=`#ifdef USE_BUMPMAP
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
#endif`,wa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ea=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ta=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Aa=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ra=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ca=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ia=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pa=`#define PI 3.141592653589793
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
} // validated`,za=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,La=`vec3 transformedNormal = objectNormal;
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
#endif`,ka=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Da=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ua=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fa=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Na="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oa=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ba=`#ifdef USE_ENVMAP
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
#endif`,Ha=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Va=`#ifdef USE_ENVMAP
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
#endif`,Ga=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wa=`#ifdef USE_ENVMAP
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
#endif`,Xa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qa=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ya=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$a=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Za=`#ifdef USE_GRADIENTMAP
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
}`,ja=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ja=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ka=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qa=`uniform bool receiveShadow;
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
#endif`,tl=`#ifdef USE_ENVMAP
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
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,il=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rl=`PhysicalMaterial material;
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
#endif`,ol=`struct PhysicalMaterial {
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
}`,al=`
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
#endif`,ll=`#if defined( RE_IndirectDiffuse )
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
#endif`,cl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ul=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ml=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xl=`#if defined( USE_POINTS_UV )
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
#endif`,yl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_l=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ml=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`#ifdef USE_MORPHTARGETS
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
#endif`,Sl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,El=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Il=`#ifdef USE_NORMALMAP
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
#endif`,Pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ll=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ul=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ol=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ql=`float getShadowMask() {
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
}`,Yl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$l=`#ifdef USE_SKINNING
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
#endif`,Zl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jl=`#ifdef USE_SKINNING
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
#endif`,Jl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ql=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ec=`#ifdef USE_TRANSMISSION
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
#endif`,nc=`#ifdef USE_TRANSMISSION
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
#endif`,ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ac=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lc=`uniform sampler2D t2D;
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
}`,cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dc=`#include <common>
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
}`,pc=`#if DEPTH_PACKING == 3200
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
}`,mc=`#define DISTANCE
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
}`,gc=`#define DISTANCE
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
}`,xc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vc=`uniform float scale;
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
}`,_c=`uniform vec3 diffuse;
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
}`,Mc=`#include <common>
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
}`,bc=`uniform vec3 diffuse;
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
}`,wc=`#define LAMBERT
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
}`,Sc=`#define LAMBERT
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
}`,Ec=`#define MATCAP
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
}`,Tc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Rc=`#define NORMAL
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
}`,Cc=`#define PHONG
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
}`,Ic=`#define PHONG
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
}`,Pc=`#define STANDARD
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
}`,zc=`#define STANDARD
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
}`,Lc=`#define TOON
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
}`,kc=`#define TOON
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
}`,Dc=`uniform float size;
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Fc=`#include <common>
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
}`,Nc=`uniform vec3 color;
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
}`,Oc=`uniform float rotation;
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
}`,Bc=`uniform vec3 diffuse;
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
}`,U={alphahash_fragment:la,alphahash_pars_fragment:ca,alphamap_fragment:ha,alphamap_pars_fragment:ua,alphatest_fragment:fa,alphatest_pars_fragment:da,aomap_fragment:pa,aomap_pars_fragment:ma,batching_pars_vertex:ga,batching_vertex:xa,begin_vertex:ya,beginnormal_vertex:va,bsdfs:_a,iridescence_fragment:Ma,bumpmap_pars_fragment:ba,clipping_planes_fragment:wa,clipping_planes_pars_fragment:Sa,clipping_planes_pars_vertex:Ea,clipping_planes_vertex:Ta,color_fragment:Aa,color_pars_fragment:Ra,color_pars_vertex:Ca,color_vertex:Ia,common:Pa,cube_uv_reflection_fragment:za,defaultnormal_vertex:La,displacementmap_pars_vertex:ka,displacementmap_vertex:Da,emissivemap_fragment:Ua,emissivemap_pars_fragment:Fa,colorspace_fragment:Na,colorspace_pars_fragment:Oa,envmap_fragment:Ba,envmap_common_pars_fragment:Ha,envmap_pars_fragment:Va,envmap_pars_vertex:Ga,envmap_physical_pars_fragment:tl,envmap_vertex:Wa,fog_vertex:Xa,fog_pars_vertex:qa,fog_fragment:Ya,fog_pars_fragment:$a,gradientmap_pars_fragment:Za,lightmap_pars_fragment:ja,lights_lambert_fragment:Ja,lights_lambert_pars_fragment:Ka,lights_pars_begin:Qa,lights_toon_fragment:el,lights_toon_pars_fragment:nl,lights_phong_fragment:il,lights_phong_pars_fragment:sl,lights_physical_fragment:rl,lights_physical_pars_fragment:ol,lights_fragment_begin:al,lights_fragment_maps:ll,lights_fragment_end:cl,logdepthbuf_fragment:hl,logdepthbuf_pars_fragment:ul,logdepthbuf_pars_vertex:fl,logdepthbuf_vertex:dl,map_fragment:pl,map_pars_fragment:ml,map_particle_fragment:gl,map_particle_pars_fragment:xl,metalnessmap_fragment:yl,metalnessmap_pars_fragment:vl,morphinstance_vertex:_l,morphcolor_vertex:Ml,morphnormal_vertex:bl,morphtarget_pars_vertex:wl,morphtarget_vertex:Sl,normal_fragment_begin:El,normal_fragment_maps:Tl,normal_pars_fragment:Al,normal_pars_vertex:Rl,normal_vertex:Cl,normalmap_pars_fragment:Il,clearcoat_normal_fragment_begin:Pl,clearcoat_normal_fragment_maps:zl,clearcoat_pars_fragment:Ll,iridescence_pars_fragment:kl,opaque_fragment:Dl,packing:Ul,premultiplied_alpha_fragment:Fl,project_vertex:Nl,dithering_fragment:Ol,dithering_pars_fragment:Bl,roughnessmap_fragment:Hl,roughnessmap_pars_fragment:Vl,shadowmap_pars_fragment:Gl,shadowmap_pars_vertex:Wl,shadowmap_vertex:Xl,shadowmask_pars_fragment:ql,skinbase_vertex:Yl,skinning_pars_vertex:$l,skinning_vertex:Zl,skinnormal_vertex:jl,specularmap_fragment:Jl,specularmap_pars_fragment:Kl,tonemapping_fragment:Ql,tonemapping_pars_fragment:tc,transmission_fragment:ec,transmission_pars_fragment:nc,uv_pars_fragment:ic,uv_pars_vertex:sc,uv_vertex:rc,worldpos_vertex:oc,background_vert:ac,background_frag:lc,backgroundCube_vert:cc,backgroundCube_frag:hc,cube_vert:uc,cube_frag:fc,depth_vert:dc,depth_frag:pc,distanceRGBA_vert:mc,distanceRGBA_frag:gc,equirect_vert:xc,equirect_frag:yc,linedashed_vert:vc,linedashed_frag:_c,meshbasic_vert:Mc,meshbasic_frag:bc,meshlambert_vert:wc,meshlambert_frag:Sc,meshmatcap_vert:Ec,meshmatcap_frag:Tc,meshnormal_vert:Ac,meshnormal_frag:Rc,meshphong_vert:Cc,meshphong_frag:Ic,meshphysical_vert:Pc,meshphysical_frag:zc,meshtoon_vert:Lc,meshtoon_frag:kc,points_vert:Dc,points_frag:Uc,shadow_vert:Fc,shadow_frag:Nc,sprite_vert:Oc,sprite_frag:Bc},A={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},vr={basic:{uniforms:_t([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:_t([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new q(0)}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:_t([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:_t([A.common,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.roughnessmap,A.metalnessmap,A.fog,A.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:_t([A.common,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.gradientmap,A.fog,A.lights,{emissive:{value:new q(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:_t([A.common,A.bumpmap,A.normalmap,A.displacementmap,A.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:_t([A.points,A.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:_t([A.common,A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:_t([A.common,A.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:_t([A.common,A.bumpmap,A.normalmap,A.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:_t([A.sprite,A.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distanceRGBA:{uniforms:_t([A.common,A.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distanceRGBA_vert,fragmentShader:U.distanceRGBA_frag},shadow:{uniforms:_t([A.lights,A.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};vr.physical={uniforms:_t([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var Ee=(1+Math.sqrt(5))/2,Je=1/Ee,zu=[new _(-Ee,Je,0),new _(Ee,Je,0),new _(-Je,0,Ee),new _(Je,0,Ee),new _(0,Ee,-Je),new _(0,Ee,Je),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];var Lu=new Float32Array(16),ku=new Float32Array(9),Du=new Float32Array(4);var Uu={[Bs]:Hs,[Vs]:Xs,[Gs]:qs,[ii]:Ws,[Hs]:Bs,[Xs]:Vs,[qs]:Gs,[Ws]:ii};var Gt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _r=new _,Mr=new at,br=new at,Hc=new _,wr=new D,ei=new _,Gi=new Pt,Sr=new D,Wi=new pn,gn=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ys,this.bindMatrix=new D,this.bindMatrixInverse=new D,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new he),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ei),this.boundingBox.expandByPoint(ei)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ei),this.boundingSphere.expandByPoint(ei)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gi.copy(this.boundingSphere),Gi.applyMatrix4(s),t.ray.intersectsSphere(Gi)!==!1&&(Sr.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(Sr),!(this.boundingBox!==null&&Wi.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new at,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ys?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===To?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Mr.fromBufferAttribute(s.attributes.skinIndex,t),br.fromBufferAttribute(s.attributes.skinWeight,t),_r.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=br.getComponent(r);if(o!==0){let a=Mr.getComponent(r);wr.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Hc.copy(_r).applyMatrix4(wr),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},nn=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xn=class extends ce{constructor(t=null,e=1,i=1,s,r,o,a,l,u=Yi,h=Yi,c,f){super(null,o,a,l,u,h,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Er=new D,Vc=new D,yn=class n{constructor(t=[],e=[]){this.uuid=Pe(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new D)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new D;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Vc;Er.multiplyMatrices(a,e[r]),Er.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new xn(e,t,t,ui,fs);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new nn),this.bones.push(o),this.boneInverses.push(new D().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Ae=class extends oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ni(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gc(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var sn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},es=class extends sn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zs,endingEnd:Zs}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case js:r=t,a=2*e-i;break;case Js:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case js:o=t,l=2*i-e;break;case Js:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,y=x*p,m=-f*y+2*f*x-f*p,v=(1+f)*y+(-1.5-2*f)*x+(-.5+f)*p+1,w=(-1-d)*y+(1.5+d)*x+.5*p,b=d*y-d*x;for(let g=0;g!==a;++g)r[g]=m*o[h+g]+v*o[u+g]+w*o[l+g]+b*o[c+g];return r}},ns=class extends sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=(i-e)/(s-e),c=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*c+o[l+f]*h;return r}},is=class extends sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nt=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ni(e,this.TimeBufferType),this.values=ni(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ni(t.times,Array),values:ni(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new is(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ns(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new es(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case si:e=this.InterpolantFactoryMethodDiscrete;break;case $i:e=this.InterpolantFactoryMethodLinear;break;case bi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return si;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return bi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gc(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bi,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],h=t[a+1];if(u!==h&&(a!==1||u!==t[0]))if(s)l=!0;else{let c=a*i,f=c-i,d=c+i;for(let p=0;p!==i;++p){let x=e[c+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let c=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[c+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nt.prototype.TimeBufferType=Float32Array;Nt.prototype.ValueBufferType=Float32Array;Nt.prototype.DefaultInterpolation=$i;var Re=class extends Nt{constructor(t,e,i){super(t,e,i)}};Re.prototype.ValueTypeName="bool";Re.prototype.ValueBufferType=Array;Re.prototype.DefaultInterpolation=si;Re.prototype.InterpolantFactoryMethodLinear=void 0;Re.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Nt{};ss.prototype.ValueTypeName="color";var rs=class extends Nt{};rs.prototype.ValueTypeName="number";var os=class extends sn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),u=t*a;for(let h=u+a;u!==h;u+=4)K.slerpFlat(r,0,o,u-a,o,u,l);return r}},ci=class extends Nt{InterpolantFactoryMethodLinear(t){return new os(this.times,this.values,this.getValueSize(),t)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ce=class extends Nt{constructor(t,e,i){super(t,e,i)}};Ce.prototype.ValueTypeName="string";Ce.prototype.ValueBufferType=Array;Ce.prototype.DefaultInterpolation=si;Ce.prototype.InterpolantFactoryMethodLinear=void 0;Ce.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Nt{};as.prototype.ValueTypeName="vector";var ls=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){let c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,f=u.length;c<f;c+=2){let d=u[c],p=u[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Wc=new ls,cs=class{constructor(t){this.manager=t!==void 0?t:Wc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps="\\[\\]\\.:\\/",Xc=new RegExp("["+ps+"]","g"),ms="[^"+ps+"]",qc="[^"+ps.replace("\\.","")+"]",Yc=/((?:WC+[\/:])*)/.source.replace("WC",ms),$c=/(WCOD+)?/.source.replace("WCOD",qc),Zc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ms),jc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ms),Jc=new RegExp("^"+Yc+$c+Zc+jc+"$"),Kc=["material","materials","bones","map"],hs=class{constructor(t,e,i){let s=i||$.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xc,"")}static parseTrackName(t){let e=Jc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kc.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$.Composite=hs;$.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$.prototype.GetterByBindingType=[$.prototype._getValue_direct,$.prototype._getValue_array,$.prototype._getValue_arrayElement,$.prototype._getValue_toArray];$.prototype.SetterByBindingTypeAndVersioning=[[$.prototype._setValue_direct,$.prototype._setValue_direct_setNeedsUpdate,$.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$.prototype._setValue_array,$.prototype._setValue_array_setNeedsUpdate,$.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$.prototype._setValue_arrayElement,$.prototype._setValue_arrayElement_setNeedsUpdate,$.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$.prototype._setValue_fromArray,$.prototype._setValue_fromArray_setNeedsUpdate,$.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fu=new Float32Array(1);var Tr=new D,hi=class{constructor(t,e,i=0,s=1/0){this.ray=new pn(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ri,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tr.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tr),this}intersectObject(t,e=!0,i=[]){return us(t,this,i,e),i.sort(Ar),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)us(t[s],this,i,e);return i.sort(Ar),i}};function Ar(n,t){return n.distance-t.distance}function us(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)us(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var zt={models:null,scen:null,clips:null,tex:{},mats:{},nat:{}},de=(n=0,t=0,e=0)=>new _(n,t,e),bn={time:{value:0},wind:{value:new _(.8,0,.5)}};var gs="vec3 fogTone(vec3 d){vec3 n=normalize(d);float s=max(dot(n,normalize(vec3(.30,.10,-.95))),0.);return mix(vec3(.40,.41,.41),vec3(.86,.72,.52),pow(s,2.)*.8)+vec3(.02,.03,.04)*smoothstep(-.1,.3,n.y);}";U.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;U.fog_vertex=`#ifdef USE_FOG
{vec4 fp=vec4(transformed,1.);
#ifdef USE_INSTANCING
fp=instanceMatrix*fp;
#endif
vFogP=(modelMatrix*fp).xyz;}
#endif`;U.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;`+gs+`
#endif`;U.fog_fragment=`#ifdef USE_FOG
{vec3 fd=vFogP-cameraPosition;float fl=length(fd),fh=exp(-max(vFogP.y,0.)*.16);float fa=1.-exp(-fogDensity*fogDensity*fl*fl);float gm=smoothstep(40.,210.,length(vFogP.xz))*fh*.62*clamp(fogDensity/.0036,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTone(fd),clamp(max(fa,gm),0.,1.));}
#endif`;var eh=[0,`{vec3 t=diffuseColor.rgb,k=vColor.rgb*vColor.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,mix(.60,1.,vColor.a))*mix(.86,1.,vColor.a);float au=smoothstep(.28,.46,t.r-t.b)*smoothstep(.10,.20,t.g),me=vColor.a,w=bn(vRest*5.)*.6+bn(vRest*19.)*.4,l=dot(k,vec3(.3,.59,.11));vec3 c=t*k*1.12;c=mix(c,c*vec3(.62,.60,.66)+vec3(.004),uDark);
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
vec2 b=vec2(abs(vRest.z+.09)-.36,.92-vRest.y);float e=max(b.x,b.y);if(e<0.&&abs(vRest.x)>.02){float bd=step(-.05,e)*step(e,-.02),wv=bn(vRest*vec3(90.,90.,90.));vec3 k=uBlk.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,.7)*(.45+.6*wv);float sd=step(abs(vRest.z+.07),.25)*step(1.16,vRest.y);k=mix(k,vec3(.075,.040,.022)*(.6+.8*bn(vRest*22.)),sd);c=mix(k,vec3(.24,.16,.06),bd*(1.-sd));sR=.85-.3*sd;}else c*=mix(.5,1.,smoothstep(0.,.05,e));diffuseColor.rgb=c;}`];function fi(n){n.userData.burn=n.userData.burn&&n.userData.fresh?n.userData.burn:{value:0};let t=n.userData.dark,e=n.userData.stone,i=n.userData.nat||0;return n.onBeforeCompile=s=>{s.uniforms.uBurn=n.userData.burn,s.uniforms.uVein={value:t?zt.tex.m2_d:zt.tex.m1_d},s.uniforms.uDark={value:t?1:0},s.uniforms.uBlk={value:n.userData.blk||new at},s.uniforms.uTeam={value:n.userData.team||new at(0,0,0,0)},s.uniforms.uCap={value:n.userData.cap||new q(1,1,1)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform float uBurn,uDark; uniform vec3 uCap; uniform vec4 uBlk,uTeam; uniform sampler2D uVein; float sM,sR,sA;
float bh(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float bE=0.;if(uBurn>0.){float q=bn(vRest*7.)*.6+bn(vRest*21.)*.4;float k=uBurn*1.25-q;if(k>.12)discard;bE=smoothstep(-.10,.12,k);}`).replace("#include <color_fragment>",i?eh[i]:e?`{vec3 t=diffuseColor.rgb;float au=smoothstep(.09,.24,t.r-t.b),st=smoothstep(.05,.13,t.b-t.r);float cv=clamp(dot(t,vec3(.333)),0.,1.);vec2 uv=vRest.xy*.62+vRest.zx*vec2(.37,.29);vec3 vn=texture2D(uVein,uv).rgb;
vec3 ms=uDark>.5?(vn*vec3(1.0,.90,.82)*1.1+vec3(.019,.018,.020)):(pow(vn,vec3(2.0))*vec3(1.28,1.20,1.06));ms*=uDark>.5?vec3(mix(.35,1.,smoothstep(.16,.72,cv))):mix(vec3(.50,.44,.38),vec3(1.),smoothstep(.12,.66,cv));
vec3 gd=mix(vec3(.86,.60,.30),vec3(.70,.46,.22),uDark)*(.45+.65*cv),sl=mix(vec3(.62,.62,.62),vec3(.20,.20,.21),uDark)*(.35+.9*cv);
diffuseColor.rgb=mix(mix(ms,gd,au),sl,st);sM=max(au,st);sR=mix(mix(.40,.20,uDark)+.22*(bn(vRest*9.)-.4),.27+.16*bn(vRest*30.),sM);if(uBlk.a>1.5){float ey=smoothstep(.035,.15,cv);diffuseColor.rgb*=mix(.07,1.,ey);sR=mix(.10,sR,ey);}}`:`sM=0.;sR=roughness;
#include <color_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(sR,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(sM,metalness);").replace("#include <aomap_fragment>",i===5?"{float k=sA*sA*(3.-2.*sA);reflectedLight.indirectDiffuse*=mix(.34,1.15,k);reflectedLight.indirectSpecular*=mix(.10,1.,k);reflectedLight.directDiffuse*=mix(.45,1.,k);reflectedLight.directSpecular*=mix(.15,1.,k);float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6)*k;reflectedLight.indirectDiffuse+=(diffuseColor.rgb*1.2+vec3(.10,.085,.06))*rm*.9;}":"#include <aomap_fragment>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(bE>0.){diffuseColor.rgb*=1.-bE*.95;totalEmissiveRadiance+=vec3(4.,1.45,.34)*smoothstep(.45,1.,bE);}`)},n.customProgramCacheKey=()=>"carved"+i+(e?1:0)+(n.vertexColors?1:0),n}var _n=new K,Fr=new K,nh=new K,ih=new K,Nr=new Tt,Ot={};{let n=(t,e,i)=>new K().setFromEuler(new Tt(t,e,i,"ZYX"));Ot.LeftUpLeg=n(-1.02,.1,.52),Ot.RightUpLeg=n(-1.02,-.1,-.52),Ot.LeftLeg=n(1.12,0,-.32),Ot.RightLeg=n(1.12,0,.32),Ot.LeftFoot=n(-.28,.15,0),Ot.RightFoot=n(-.28,-.15,0),Ot.LeftToeBase=n(0,0,0),Ot.RightToeBase=n(0,0,0),Ot.Hips=n(-.04,0,0)}var Le=class{constructor(t,e,i){let s=i&&i.m[t]||zt.models[t],r=i?i.mats:zt.mats[e];this.m=s,this.model=t,this.side=e,this.root=new Gt,this.root.scale.setScalar(s.scale),this.bones=s.bones.map(l=>{let u=new nn;return u.name=l,u}),this.ix={},s.bones.forEach((l,u)=>this.ix[l]=u);let o=[];s.bones.forEach((l,u)=>{let h=s.par[u],c=s.j[u],f=this.bones[u];if(h<0)f.position.set(...c),this.root.add(f);else{let d=s.j[h];f.position.set(c[0]-d[0],c[1]-d[1],c[2]-d[2]),this.bones[h].add(f)}o.push(new D().makeTranslation(-c[0],-c[1],-c[2]))}),this.skel=new yn(this.bones,o),this.meshes=[];let a=t==="horse";for(let l of s.parts){let u=new gn(l.geo,r[l.mat]||r.nc);u.bind(this.skel,new D),u.castShadow=!0,u.receiveShadow=!0,u.boundingSphere=new Pt(de(0,1,0),a?2.6:2.4),this.root.add(u),this.meshes.push(u)}this.base=de(...s.j[0]),this.cur=null,this.prev=null,this.mix=1,this.mixT=.25,this.speed=1,this.ride=!1,this.capes=a?null:[0,1,2].map(()=>({p:.1,r:0,vp:0,vr:0})),this.vel=de(),this.seed=Math.random()*100,this.nb=a?this.bones.length:22,this.tmp=Array.from({length:this.nb},()=>new K)}play(t,{fade:e=.25,speed:i=1,at:s=0,loop:r,hold:o=!0}={}){let a=zt.clips[t];if(!a)throw new Error("clip "+t);return this.cur&&e>0?(this.prev=this.cur,this.mix=0,this.mixT=e):(this.prev=null,this.mix=1),this.cur={c:a,t:s*a.dur,speed:i,loop:r??a.loop,name:t},a.dur/i}get left(){let t=this.cur;return t?(t.c.dur-t.t)/t.speed:0}sample(t,e,i){let s=t.c,r=Math.min(t.t/s.dur,1)*(s.n-1),o=Math.min(r|0,s.n-2),a=r-o,l=s.Q,u=s.b*4;for(let f=0;f<s.b&&f<e.length;f++){let d=o*u+f*4,p=d+u;e[f].set(l[d]+(l[p]-l[d])*a,l[d+1]+(l[p+1]-l[d+1])*a,l[d+2]+(l[p+2]-l[d+2])*a,l[d+3]+(l[p+3]-l[d+3])*a).normalize()}let h=s.P,c=o*3;i.set(h[c]+(h[c+3]-h[c])*a,h[c+1]+(h[c+4]-h[c+1])*a,h[c+2]+(h[c+5]-h[c+2])*a)}update(t){let e=this.cur;if(!e)return;let i=l=>{l.t+=t*l.speed,l.loop?l.t=(l.t%l.c.dur+l.c.dur)%l.c.dur:l.t=Math.min(l.t,l.c.dur)};i(e);let s=this._p||(this._p=de()),r=this._pp||(this._pp=de());this.sample(e,this.tmp,s);let o=this.bones;if(this.prev){i(this.prev),this.mix=Math.min(1,this.mix+t/this.mixT);let l=this.mix*this.mix*(3-2*this.mix),u=this._o||(this._o=Array.from({length:this.nb},()=>new K));this.sample(this.prev,u,r);for(let h=0;h<this.nb;h++)o[h].quaternion.copy(u[h]).slerp(this.tmp[h],l);s.lerpVectors(r,s,l),this.mix>=1&&(this.prev=null)}else for(let l=0;l<this.nb;l++)o[l].quaternion.copy(this.tmp[l]);let a=this.model==="horse"?1:this.base.y;if(o[0].position.set(this.base.x+s.x*a,this.base.y+s.y*a,this.base.z+s.z*a),this.ride){for(let u in Ot)o[this.ix[u]].quaternion.copy(Ot[u]);o[0].position.copy(this.base),o[this.ix.Spine].quaternion.slerp(_n.identity(),.55)}this.pose&&this.pose(o,this.ix,t),this.capes&&this.cloth(Math.min(t,.05))}cloth(t){let e=this.bones,i=this.ix,s=nh.copy(e[i.Hips].quaternion).multiply(e[i.Spine].quaternion).multiply(e[i.Spine1].quaternion).multiply(e[i.Spine2].quaternion),r=de(0,1,0).applyQuaternion(s),o=vn.clamp((e[0].position.y/this.base.y-.32)/.25,0,1)*vn.clamp((r.y+.1)/.3,0,1),a=Math.max(0,Math.acos(Math.min(1,r.y))*(r.z>0?1:0)-.1),l=bn.time.value+this.seed,u=this.vel.z,h=this.vel.x,c=s,f=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.x*s.x));for(let d=0;d<3;d++){let p=this.capes[d],x=Math.sin(l*1.3+d*.8)*.5+Math.sin(l*2.9+d*1.3)*.3,y=({king:.4,queen:.13,bishop:.15}[this.model]||.05)+d*.035+Math.min(u,6)*(.13+d*.055)+(.05+x*.055)*(1+d*.6),m=-h*.1+Math.sin(l*.9+d)*.03*(d+1);p.vp+=((y-p.p)*34-p.vp*6.5)*t,p.vr+=((m-p.r)*34-p.vr*6.5)*t,p.p=vn.clamp(p.p+p.vp*t,0,1.35),p.r=vn.clamp(p.r+p.vr*t,-.5,.5),Nr.set(d?p.p:Math.max(p.p,a*.55),f,p.r,"YXZ"),_n.setFromEuler(Nr),Fr.copy(c).invert().multiply(_n),e[22+d].quaternion.identity().slerp(Fr,o),c=d===0?ih.copy(_n):(this._cq||(this._cq=new K)).copy(_n)}}burnMats(){let t=new Map;for(let e of this.meshes){let i=t.get(e.material);if(!i){let s=e.material;i=s.clone(),i.userData={dark:s.userData.dark,stone:s.userData.stone,nat:s.userData.nat,cap:s.userData.cap,blk:s.userData.blk},fi(i),t.set(s,i)}e.material=i}this.burnSet=[...t.values()]}setBurn(t){this.burnSet||this.burnMats();for(let e of this.burnSet)e.userData.burn.value=t;if(t>.55)for(let e of this.meshes)e.castShadow=!1}},sh=new D,Mn=class{constructor(t,e){let i=zt.steed;this.m=i,this.model="horse",this.side=t,this.root=new Gt,this.bones=Array.from({length:i.nb},()=>{let o=new nn;return o.matrixAutoUpdate=!1,this.root.add(o),o}),this.skel=new yn(this.bones,this.bones.map(()=>sh.clone())),i.marble||={};let s=e?e.coat:i.marble[t]||=(()=>{let o=new Ae({roughness:1,metalness:0,map:i.mat.map,normalMap:i.mat.normalMap,side:Ie});return o.normalScale.set(.8,-.8),o.userData.dark=t==="b",o.userData.stone=!0,o.userData.blk=new at(0,0,0,2),fi(o)})(),r=new gn(i.parts[0].geo,s);r.geometry.setIndex(i.parts[0].lods[0]),r.bind(this.skel,new D),r.castShadow=r.receiveShadow=!0,r.boundingSphere=new Pt(de(0,1,0),2.6),this.root.add(r),this.meshes=[r],this.seat=new Gt,this.seat.position.set(0,i.seat,-.06),this.bones[i.sb].add(this.seat),this.cur=this.prev=null,this.mix=1,this.mixT=.25,this.vel=de(),this.now=new Float32Array(i.nb*12),this.was=new Float32Array(i.nb*12)}play(t,{fade:e=.25,speed:i=1,at:s=0}={}){let r=this.m.clips[t];if(!r)throw new Error("clip "+t);return this.cur&&e>0?(this.was.set(this.now),this.prev=!0,this.mix=0,this.mixT=e):(this.prev=null,this.mix=1),this.cur={c:r,t:s*r.d,speed:i,name:t},r.d/i}get left(){let t=this.cur;return t?(t.c.d-t.t)/t.speed:0}update(t){let e=this.cur;if(!e)return;let i=e.c,s=this.now,r=s.length;e.t+=t*e.speed,e.t=i.loop?e.t%i.d:Math.min(e.t,i.d);let o=i.loop?e.t/i.d*i.n:e.t/i.d*(i.n-1),a=Math.min(i.n-1,Math.floor(o)),l=i.loop?(a+1)%i.n:Math.min(a+1,i.n-1),u=o-a,h=a*r,c=l*r,f=1;this.prev&&(this.mix=Math.min(1,this.mix+t/this.mixT),f=this.mix*this.mix*(3-2*this.mix),this.mix>=1&&(this.prev=null));for(let x=0;x<r;x++){let y=i.M[h+x]*(1-u)+i.M[c+x]*u;s[x]=f<1?this.was[x]*(1-f)+y*f:y}let d=this.pose&&this.pose()||0,p=this.m.clips.h_kick.M;this.bones.forEach((x,y)=>{let m=y*12,v=w=>d?s[m+w]*(1-d)+p[m+w]*d:s[m+w];x.matrix.set(v(0),v(1),v(2),v(3),v(4),v(5),v(6),v(7),v(8),v(9),v(10),v(11),0,0,0,1),x.matrixWorldNeedsUpdate=!0})}};Mn.prototype.burnMats=Le.prototype.burnMats;Mn.prototype.setBurn=Le.prototype.setBurn;var di={ma:["Morocco","Saadian army","1578","#d8d2c6","#7a1420","#c98a5a","#e8dcc4"],es:["Spain","The Tercios","1580","#3a2114","#a3171d","#cdb07a","#e6cf96"],pt:["Portugal","Discoveries","1510","#5a3218","#1d5c33","#d8cdb4","#efe6d2"],fr:["France","The Musketeers","1628","#8d8880","#16308c","#d6cbb2","#efe8d8"],en:["England","Cr\xE9cy","1346","#5a3218","#e6e0d2","#a8a294","#c9c3b4"],sc:["Scotland","The Clans","1600","#2a1a12","#21406e","#7f7c76","#a19c92"],no:["Norway","The Vikings","870","#8a6440","#6b2a1c","#6f553c","#93704c"],ru:["Russia","The Tsardom","1550","#2a1a12","#8d1a24","#a8402e","#efe6d2"],it:["Italy","The Legions","AD 50","#e2dccf","#8c1518","#d9c6a4","#b85c3c"],gr:["Greece","The Hoplites","480 BC","#e2dccf","#1f4e8c","#e6dcc4","#c9a25a"],tr:["T\xFCrkiye","The Janissaries","1526","#8d8880","#1f6b3f","#b8a888","#4a7a86"],eg:["Egypt","The Mamluks","1260","#d8d2c6","#d6a02a","#d2b27c","#b0603c"],ir:["Iran","The Immortals","480 BC","#4a2a16","#a3306b","#c9a878","#2f8c9c"],in:["India","The Mughals","1576","#e2dccf","#e0701e","#b0543c","#efe2cc"],mn:["Mongolia","The Horde","1220","#7a5230","#8c2f2a","#8f6f4c","#d9cba8"],cn:["China","The Ming","1600","#3a2114","#a81a1c","#8f8a80","#a83a24"],de:["Germany","The Landsknechts","1525","#3a2114","#b8431a","#b9b2a2","#8f877a"],ml:["Mali","The Songhai","1591","#8a6440","#b8862a","#c08a55","#8a5a32"],jp:["Japan","The Samurai","1600","#2a1a12","#a81a1c","#e9e4d8","#3a3a40"],mx:["Mexico","The Aztecs","1500","#7a4a2a","#1f8a7a","#c9b08a","#a8402e"]};di.mx.foot=!0;var Or=2.5,oh=3/Or;var Xu=14.2/oh;var bt=(n=0,t=0,e=0)=>new _(n,t,e),Hr=()=>new K;var lh=n=>n*n*(3-2*n),rn=(n,t,e)=>n+(t-n)*e,O=(n,t,e={})=>({p:n,d:t,u:e.u||[0,1,0],r:e.r??0,l:e.l??null,tw:e.tw||0,lean:e.lean||0,w:e.w??1});function Vr(n,t,e){let i=(s,r)=>s.map((o,a)=>rn(o,r[a],e));return{p:i(n.p,t.p),d:i(n.d,t.d),u:i(n.u,t.u),r:n.r===null||t.r===null?e<.5?n.r:t.r:rn(n.r,t.r,e),l:n.l===null||t.l===null?e<.5?n.l:t.l:rn(n.l,t.l,e),tw:rn(n.tw,t.tw,e),lean:rn(n.lean,t.lean,e),w:rn(n.w,t.w,e)}}var Wt=n=>t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0])return Vr(n[e-1][1],n[e][1],lh((t-n[e-1][0])/(n[e][0]-n[e-1][0])));return n[n.length-1][1]},ch=Math.sin,kt=n=>()=>n,Z=(n,t=.01,e=2)=>i=>({...n,p:[n.p[0],n.p[1]+ch(i*e)*t,n.p[2]]}),Bt={slope:O([.19,1.13,.13],[-.1,.86,-.5],{r:null,l:.3,u:[0,.5,.86]}),port:O([-.13,1.03,.27],[.62,.78,.05],{r:.02,l:-.4,u:[0,0,1]}),aim:O([-.115,1.425,.3],[.05,.01,1],{r:.03,l:-.42,tw:-.55,lean:.04}),ready:O([-.17,1.16,.2],[.12,.22,1],{r:.03,l:-.4,tw:-.4}),load:O([.05,.5,.36],[-.03,1,-.16],{r:null,l:-.42,u:[0,.1,1],lean:.1}),kick:O([-.13,1.455,.22],[.05,.15,1],{r:.03,l:-.42,tw:-.62,lean:-.05})},xt={rest:O([-.31,1.22,.17],[0,1,.015],{u:[0,0,1],r:-.05}),walk:O([-.27,1.12,.2],[.05,1,-.1],{u:[0,0,1],r:-.12,l:.28}),run:O([-.24,1.08,.06],[.1,.42,1],{r:.1,l:-.42,tw:-.35}),low:O([-.2,1.17,-.1],[.07,.03,1],{r:.18,l:-.42,tw:-.62,lean:.1}),back:O([-.21,1.21,-.36],[.06,.02,1],{r:.18,l:-.55,tw:-.75,lean:.03}),out:O([-.12,1.22,.46],[.04,.02,1],{r:.22,l:-.26,tw:-.1,lean:.24}),slant:O([-.22,1.24,.02],[.05,.85,1],{r:.16,l:-.4,tw:-.45})},ut={rest:O([-.31,1.16,.17],[0,1,.02],{u:[0,0,1],r:-.05}),walk:O([-.21,1.06,.2],[.18,1,-.08],{u:[0,0,1],r:-.04,l:-.4}),run:O([-.16,1.02,.2],[.4,.8,.55],{r:.1,l:-.4,tw:-.3}),low:O([-.22,1.1,.06],[.1,.42,1],{r:.22,l:-.36,tw:-.55,lean:.08}),up:O([-.17,1.62,-.02],[.1,.72,-.7],{r:.26,l:-.22,tw:-.5,lean:-.1}),hit:O([-.04,1.18,.42],[.02,-.1,1],{r:.28,l:-.26,tw:.05,lean:.3}),thr:O([-.12,1.2,.4],[.04,.08,1],{r:.26,l:-.3,tw:-.1,lean:.22})},yt={rest:O([-.33,1.14,.16],[0,1,.02],{u:[0,0,1]}),walk:O([-.3,1.08,.18],[0,1,.16],{u:[0,0,1]}),run:O([-.34,1.1,.02],[.03,.4,1],{tw:-.2}),low:O([-.32,1.24,-.04],[.08,.04,1],{tw:-.35,lean:.05}),back:O([-.36,1.5,-.22],[.12,-.02,1],{tw:-.6}),out:O([-.16,1.46,.52],[.02,-.1,1],{tw:.25,lean:.2})},wn={back:O([-.4,1.62,-.34],[.1,.24,1],{tw:-.85,lean:-.12}),out:O([-.17,1.66,.5],[.02,.06,1],{tw:.35,lean:.26}),gone:O([-.1,1.2,.42],[0,-.4,1],{tw:.45,lean:.3,w:0}),draw:O([-.33,1.1,.12],[0,1,.1],{w:0})},Lt={rest:O([-.35,1.18,.2],[0,1,.05],{u:[0,0,1]}),run:O([-.33,1.14,.16],[.04,.75,.62],{}),couch:O([-.27,1.2,.02],[.07,-.09,1],{r:.06,lean:.22,tw:-.12}),thr:O([-.24,1.32,.3],[.05,-.32,1],{r:.06,lean:.3,tw:.1})},pe={rest:O([.3,1.06,.26],[.75,0,.66],{r:null,l:0}),hold:O([.4,1.46,.44],[.55,.1,.84],{r:.3,l:0,tw:.1}),drawn:O([.42,1.5,.46],[.55,.12,.84],{r:.52,l:0,tw:-.3}),sent:O([.43,1.5,.47],[.55,.12,.84],{r:.72,l:0,tw:-.42})},Br=Wt([[0,pe.rest],[.45,pe.hold],[1.15,pe.drawn],[1.45,pe.drawn],[1.56,pe.sent],[2.2,pe.rest]]),V="hand",X="hip",pi="back",I="no",ke=(n,t)=>({impact:["impact",0,0,n,0,t],death:["death",0,0,"drop",0,t],death2:["death2",0,0,"drop",0,t],death3:["death3",0,0,"drop",0,t]});var mi={gun:{idle:["nidle",6,1,Z(Bt.slope),.8,X],walk:["walk",0,1,Z(Bt.slope,.012,11.6),.8,X],run:["run",0,1,Z(Bt.port,.02,15),.6,X],ready:["nidle",6,1,Z(Bt.ready,.006),.85,X],aim:["nidle",1.1,0,Wt([[0,Bt.ready],[.6,Bt.aim]]),.9,X],fire:["nidle",1,0,Wt([[0,Bt.aim],[.07,Bt.kick],[.45,Bt.aim],[1,Bt.ready]]),.9,X],load:["nidle",3.48,1,kt(Bt.load),.8,X],slash:["slash",0,0,pi,0,V],attack2:["attack2",0,0,pi,0,V],cheer:["cheer",0,1,pi,0,V],...ke(pi,X)},pike:{idle:["nidle",6,1,kt(xt.rest),.8,I],walk:["walk",0,1,Z(xt.walk,.012,11.6),.75,I],run:["run",0,1,Z(xt.run,.02,15),.5,I],level:["nidle",6,1,Z(xt.low,.008,2.4),.8,I],slant:["nidle",6,1,Z(xt.slant,.008,2),.8,I],lwalk:["walk",0,1,Z(xt.low,.014,11.6),.7,I],swalk:["walk",0,1,Z(xt.slant,.014,11.6),.7,I],thrust:["nidle",1.15,0,Wt([[0,xt.low],[.32,xt.back],[.55,xt.out],[.72,xt.out],[1.15,xt.low]]),.8,I],cheer:["cheer",0,1,kt(xt.rest),.4,I],...ke(kt(xt.low),I)},pole:{idle:["nidle",6,1,kt(ut.rest),.8,I],walk:["walk",0,1,Z(ut.walk,.012,11.6),.75,I],run:["run",0,1,Z(ut.run,.02,15),.5,I],level:["nidle",6,1,Z(ut.low,.01,2.4),.8,I],lwalk:["walk",0,1,Z(ut.low,.014,11.6),.7,I],chop:["nidle",1.25,0,Wt([[0,ut.low],[.42,ut.up],[.62,ut.hit],[.82,ut.hit],[1.25,ut.low]]),.7,I],thrust:["nidle",1.05,0,Wt([[0,ut.low],[.28,xt.back],[.5,ut.thr],[.65,ut.thr],[1.05,ut.low]]),.8,I],cheer:["cheer",0,1,kt(ut.rest),.4,I],...ke(kt(ut.low),I)},spear:{idle:["nidle",6,1,kt(yt.rest),.8,I],walk:["walk",0,1,Z(yt.walk,.012,11.6),.6,I],run:["run",0,1,Z(yt.run,.02,15),.5,I],level:["idle",0,1,Z(yt.low,.008,2.4),.4,I],lwalk:["walk",0,1,Z(yt.low,.014,11.6),.6,I],thrust:["idle",1.05,0,Wt([[0,yt.low],[.32,yt.back],[.52,yt.out],[.68,yt.out],[1.05,yt.low]]),.5,I],cheer:["cheer",0,1,V,0,I],...ke(kt(yt.low),I)},jav:{idle:["nidle",6,1,kt(yt.rest),.8,X],walk:["walk",0,1,Z(yt.walk,.012,11.6),.6,X],run:["run",0,1,Z(yt.run,.02,15),.5,X],throw:["idle",1.5,0,Wt([[0,yt.rest],[.5,wn.back],[.74,wn.out],[.76,{...wn.out,w:0}],[1,wn.gone],[1.5,wn.draw]]),.5,X],slash:["slash",0,0,I,0,V],attack2:["attack2",0,0,I,0,V],level:["idle",0,1,I,0,V],cheer:["cheer",0,1,I,0,V],...ke(I,V)},sword:{idle:["idle",0,1,I,.3,V],walk:["walk",0,1,I,0,V],run:["run",0,1,I,0,V],slash:["slash",0,0,I,0,V],attack2:["attack2",0,0,I,0,V],cheer:["cheer",0,1,I,0,V],...ke(I,V)},bow:{idle:["nidle",6,1,"lhand",.6,X],walk:["walk",0,1,"lhand",.4,X],run:["run",0,1,"lhand",0,X],draw:["draw",0,0,"lhand",0,X],aim:["aim",0,1,"lhand",0,X],slash:["slash",0,0,"lhand",0,V],cheer:["cheer",0,1,"lhand",0,V],...ke("lhand",X)},king:{idle:["gsidle",0,1,I,0,V],walk:["gswalk",0,1,I,0,V],run:["run",0,1,I,0,V],slash:["gsattack",0,0,I,0,V],impact:["impact",0,0,I,0,V],death:["gsdeath",0,0,I,0,V],cheer:["cheer",0,1,I,0,V]}};mi.longbow=mi.bow;var xs=(n,t,e,i,s=[])=>[["idle","h_idle","idle",0,1,n,.5,X],["run","h_gallop","idle",0,1,t,.5,X],["walk","h_gallop","idle",0,1,t,.5,X],["slash","h_idle","slash",1.5,0,I,0,V],["charge","h_gallop","idle",1.2,0,e,.7,X],["rear","h_rear","slash",1.7,0,I,0,V],["death","h_fall","death3",1.7,0,I,0,X],["cheer","h_rear","cheer",1.8,0,I,0,V],...s],hh=xs(I,I,I).map(n=>(n=n.slice(),n[7]=V,n[0]==="charge"&&(n[2]="slash",n[3]=1.5,n[6]=0),n)),Gr={sabre:hh,lance:xs(kt(Lt.rest),Z(Lt.run,.02,10),Wt([[0,Lt.couch],[.35,Lt.couch],[.6,Lt.thr],[1.2,Lt.couch]]),0,[["couch","h_gallop","idle",0,1,Z(Lt.couch,.015,10),.7,X],["thrust","h_idle","idle",1.1,0,Wt([[0,Lt.run],[.35,{...Lt.couch,p:[-.32,1.36,-.12]}],[.55,Lt.thr],[.7,Lt.thr],[1.1,Lt.run]]),.6,X]]),harch:xs(kt(pe.rest),Z(pe.rest,.015,10),I,0,[["shoot","h_idle","idle",2.2,0,Br,.8,X],["rshoot","h_gallop","idle",2.4,0,Br,.8,X]]).map(n=>(n[0]==="charge"&&(n[2]="slash",n[3]=1.5,n[7]=V,n[6]=0),n))},$u=bt(),Zu=bt(),ju=bt(),Ju=bt(),Ku=bt(),Qu=bt(),tf=Hr(),ef=Hr(),nf=new D,sf=new D,rf=new D,of=new Tt;var uh={level:bt(0,1.2,.4),lwalk:bt(0,1.19,.39),thrust:bt(.1,1.2,.36),throw:bt(.12,1.18,.4),run:bt(.1,1.12,.3)},fh={Left:bt(.27,.86,.06),Right:bt(-.27,.86,.06)},dh=bt(0,-.2,1);var De=(n=0,t=0,e=0)=>new _(n,t,e);var bf=new D,wf=new D,Sf=new D,Ef=new D,Tf=new D().makeScale(0,0,0);var Af=(n=>{let t=new D,e=De(.1,-.62,-.78).normalize(),i=De(1,.1,0),s=De().crossVectors(e,i).normalize();return i.crossVectors(s,e),t.makeBasis(i,s,e).setPosition(n),t})(De(.205,1.01,.1)),Rf=(()=>{let n=De(-.52,.84,.05).normalize(),t=De(0,0,-1),e=De().crossVectors(t,n).normalize();return t.crossVectors(n,e),new D().makeBasis(e,t,n).setPosition(.1,1.13,-.19)})();var Yr=()=>new D,Uf=Yr(),Ff=Yr();var gi=(n,t,e,i="XYZ")=>new K().setFromEuler(new Tt(n,t,e,i)),Qf={a:gi(0,0,1.18).premultiply(gi(-.22,0,0)),f:gi(0,1.42,0),h:gi(0,0,0)};var td=new _;var ed=new Mt;var jr=n=>(t,e,i=.45)=>{for(let s of n){let r=t-s.x,o=e-s.z;if(r*r+o*o>(s.r+i)*(s.r+i))continue;let a=r*s.c-o*s.n,l=r*s.n+o*s.c,u=s.hw+i-Math.abs(a),h=s.hd+i-Math.abs(l);if(u<=0||h<=0)continue;let c=u<h?Math.sign(a||1)*(s.hw+i):a,f=u<h?l:Math.sign(l||1)*(s.hd+i);return{x:s.x+c*s.c+f*s.n,z:s.z-c*s.n+f*s.c,o:s,side:u<h?1:0,u:a,w:l}}return null},vt=92,ft=100;var bh={value:new at(0,0,0,0)};var _i=(n=0,t=0,e=0)=>new _(n,t,e),Y=n=>document.getElementById(n),E=(n,t)=>n+Math.random()*(t-n),H=(n,t,e)=>Math.min(e,Math.max(t,n)),At=n=>Math.atan2(Math.sin(n),Math.cos(n)),S=Math.hypot;var wh=n=>n.nm,Jr=n=>n.p===6?"King":n.nm.toLowerCase(),nt;var k,yi={},P=[],In=[],qt=[],Es=[],J="off",Sh=[],pt=1,M=0;var Eh,Th,Ah=1,Kr=!1,Fe={},Ts,Xt=[];var Pn={w:0,b:0},N="w",W=null,uo=null;var $t=[],ys=0,Rh={},fo=n=>n==="w"?"b":"w",Qr=n=>n.side===N||!(n.hidden||W&&J==="plan"&&!Ds);var Ch={x:0,z:50,z0:0,yaw:0,tp:.3,tw:0},Ue={...Ch},to=340,Ih=8.5;var Ph=()=>innerWidth<innerHeight,vs=n=>to*Math.pow(Ih/to,n)*(Ph()?1:.8);var vi=0;var Dd=new hi;var po=n=>n.pow?5.4:8.4;function zs(n,t=n.men.length){if(n.siege){let d=[],p=n.gunN||1;for(let x=0;x<t;x++){let y=x%p,m=x/p|0;d.push([(y-(p-1)/2)*po(n)+[-1.25,1.25,-1.1,1.1,0][m%5]*(n.pow?1:1.75),[.1,.1,-1.6,-1.6,-2.4][m%5]*(n.pow?1:1.7)-(m>4?1.4:0),m>1?1:0])}return d}let e=n.T.gap,i=n.form,s=t>1&&n.men[0]?.lead?1:0,r=t>3?1:0,o=t-s-r,a=[],l=i==="loose"?1.9:1,u=[];if(i==="square"){let d=Math.ceil(Math.sqrt(o));for(let p=o;p>0;p-=d)u.push(Math.min(d,p))}else if(i==="wedge"){let d=o,p=s?2:1;for(;d>0;)u.push(Math.min(p,d)),d-=p,p+=n.type==="horse"?2:1}else{let d=n.type==="horse"?3:n.type==="bow"?o>26?3:2:n.type==="guard"?3:o>40?5:o>22?4:3,p=Math.ceil(o/d);for(let x=o;x>0;x-=p)u.push(Math.min(p,x))}let h=e*(i==="square"?1.05:i==="wedge"?1.1:l),c=e*(i==="wedge"?.95:i==="square"?1.05:1.1*l),f=(u.length-1)/2*c;return s&&a.push([0,f+Math.max(1.15,c)]),u.forEach((d,p)=>{for(let x=0;x<d;x++)a.push([(x-(d-1)/2)*h,f-p*c,p])}),r&&a.push([0,-f-Math.max(1.05,c*.9)]),a}function zh(n,t,e,i){n.x=n.gx=t,n.z=n.gz=e,i!==void 0&&(n.yaw=n.gyaw=i);let s=zs(n),r=Math.cos(n.yaw),o=Math.sin(n.yaw);n.men.forEach((a,l)=>{a.x=t+s[l][0]*r+s[l][1]*o,a.z=e-s[l][0]*o+s[l][1]*r,a.y=k.y(a.x,a.z),a.yaw=n.yaw})}function Q(n,t,e,i,s){n.way=null,n.order="move",n.foe=null,n.feint=0;{let r=k.clear(H(t,-vt,vt),H(e,-ft,ft),3);n.gx=H(r?r.x:t,-vt,vt),n.gz=H(r?r.z:e,-ft,ft)}n.melee=!1,n.main=n.dash=null,n.run=!!i,n.gyaw=s??(S(t-n.x,e-n.z)>4?Math.atan2(t-n.x,e-n.z):n.yaw)}function et(n,t,e,i){n.way=null,n.siege&&(i=1,e=!1),n.main=n.dash=null,n.melee=i===2,n.only=i===1,n.order="attack",n.foe=t,n.feint=0,n.run=!!e}var _s=8;function mo(n,t){if(!ye(n))return;let e=t.foe!==void 0?P[t.foe]:null,i=n.main,s=i&&(i.foe?G(i.foe):!0);if(!(n.order!=="hold"&&n.order!=="attack"&&n.order!=="move")){{let r=e||t,o=S(r.x-n.x,r.z-n.z);if(o>n.T.range+2){if(e)et(n,e,!0,1);else{let a=(n.T.range-5)/o;Q(n,t.x+(n.x-t.x)*a,t.z+(n.z-t.z)*a,!0,Math.atan2(t.x-n.x,t.z-n.z)),n.then={x:t.x,z:t.z}}return}}n.order="hold",n.foe=null,n.melee=n.only=!1,n.gx=n.x,n.gz=n.z,e&&s&&i.foe!==e&&!t.stay?n.dash={foe:e,n:n.siege?1:2}:(n.main=e?{foe:e}:{x:t.x,z:t.z},n.dash=null),n.volley=Math.min(n.volley??-9,M-n.T.every*.75),n.gt&&(n.gt=n.gt.map((r,o)=>Math.min(r,M+1+o)))}}function As(n){let t=i=>i&&G(i)&&!i.hidden&&S(i.x-n.x,i.z-n.z)<n.T.range+4;if(n.dash){if(n.dash.n>0&&t(n.dash.foe))return n.dash.foe;n.dash=null}let e=n.main;if(!e)return n.order==="attack"?n.foe:null;if(e.foe)return G(e.foe)?t(e.foe)?e.foe:null:(n.main=null,null);if(S(e.x-n.x,e.z-n.z)>n.T.range+4)return null;if(!e.t||M>e.t){e.t=M+.4;let i=[];if(Ne(e.x,e.z,_s,s=>{s.r.side!==n.side&&!s.dead&&S(s.x-e.x,s.z-e.z)<_s&&i.push(s)}),!i.length)for(let s=0;s<6;s++){let r=E(0,6.28),o=Math.sqrt(Math.random())*_s*.8;i.push({x:e.x+Math.sin(r)*o,z:e.z+Math.cos(r)*o,vx:0,vz:0,bare:1})}e.men=i}return{x:e.x,z:e.z,men:e.men,morale:0,form:"line",place:1}}var Rs=n=>{n.dash&&n.dash.n--},Cs=n=>n.T.every*(n.rapid?.55:1);var ye=n=>n.ammo>0&&(n.type==="bow"||n.C==="harch");function Yt(n){n.way=null,n.main=n.dash=null,n.melee=!1,n.order="hold",n.foe=null,n.feint=0,n.gx=n.x,n.gz=n.z,n.gyaw=n.yaw}function Lh(n){let t=null,e=1e9;for(let i of[...k.woods,...n.mt?[]:k.tall]){let s=S(i.x-n.x,i.z-n.z);s<e&&Math.abs(i.x)<vt&&Math.abs(i.z)<ft&&(e=s,t=i)}if(t){let i=P.filter(s=>s!==n&&s.side===n.side&&S(s.gx-t.x,s.gz-t.z)<t.r*.7).length;Q(n,t.x+(i?i%2?6:-6:0),t.z+(i?3:0),e<40,lt(n)?Math.atan2(lt(n).x-t.x,lt(n).z-t.z):n.yaw),n.order="hide"}return t}function kh(n){let t=lt(n),e=t?Math.atan2(n.x-t.x,n.z-t.z):n.yaw+Math.PI;n.order="feint",n.feint=M,n.run=!0,n.foe=null,n.gx=H(n.x+Math.sin(e)*40,-vt,vt),n.gz=H(n.z+Math.cos(e)*40,-ft,ft),n.gyaw=e+Math.PI;for(let i of n.men)i.foe=null}var G=n=>n.men.length>0&&n.order!=="rout"&&!n.gone,lt=(n,t)=>{let e=null,i=1e9;for(let s of P)if(s.side!==n.side&&G(s)&&(t||!s.hidden)){let r=S(s.x-n.x,s.z-n.z);r<i&&(i=r,e=s)}return e},go=(n,t,e)=>{let i=n.side==="w"?1:-1,s=t?Math.atan2(n.x-t.x,n.z-t.z):i>0?0:Math.PI,r=Math.sin(s),o=Math.cos(s)+i*.45,a=S(r,o)||1;return[H(n.x+r/a*e,-vt+4,vt-4),H(n.z+o/a*e,-ft+4,ft-4)]},Dh=n=>{let t=lt(n);return t?S(t.x-n.x,t.z-n.z):1e9};function Uh(n,t){let e=P.filter(i=>i!==n&&i.side===n.side&&i.type==="foot"&&i.st==="attack"&&G(i)&&!i.busy&&i.order!=="rout").map(Dh).filter(i=>i<1e8).sort((i,s)=>i-s);return e.length<2?!1:(n.togT===void 0&&(n.togT=M),M-n.togT<40&&e[e.length>>1]-t>(n.mt?-4:9))}var xo=n=>Ls(n)&&n.order==="hold"&&n.st&&n.st!=="attack"&&n.post&&S(n.post.x-n.x,n.post.z-n.z)<8,Fh=n=>{if(n.wn!==n.men.length){n.wn=n.men.length,n.wr=0;for(let t of zs(n))n.wr=Math.max(n.wr,S(t[0],t[1]))}return n.wr},Ls=n=>n.side==="w"||!!W;function Nh(n){if(n.order==="hide"&&n.spd<.3&&S(n.gx-n.x,n.gz-n.z)<3&&(n.order="hold",n.sneak=1,n.post={x:n.x,z:n.z,yaw:n.yaw}),n.order!=="hold"||n.busy||M<(n.stT||0))return;n.stT=M+.35;let t=lt(n),e=t?S(t.x-n.x,t.z-n.z):1e9,i=ye(n),s=n.post||={x:n.x,z:n.z,yaw:n.gyaw};if(n.st==="attack"){if(n.siege&&!i)return;if(t&&e>36&&(!i||n.mt)&&n.type!=="guard"&&Uh(n,e)){n.stT=M+.6;return}if(t)if(i&&!n.mt)e>n.T.range-1&&et(n,t,!0,1);else{let c=t;if(n.mt){let f=P.filter(d=>d.side!==n.side&&G(d)&&Qr(d)).map(d=>[S(d.x-n.x,d.z-n.z)+(d.siege?-44:d.type==="bow"?-30:d.busy?-20:0)+(d.T.hz&&!d.busy?25:0),d]).sort((d,p)=>d[0]-p[0])[0];f&&e>9&&(c=f[1])}else if(e>14){let f=P.filter(d=>d.side!==n.side&&G(d)&&Qr(d)).sort((d,p)=>Math.abs(d.x-n.x)*1.3+Math.abs(d.z-n.z)-Math.abs(p.x-n.x)*1.3-Math.abs(p.z-n.z))[0];f&&(c=f)}et(n,c,e<26,i?0:2)}else{let c=lt(n,!0);c&&!n.siege&&Q(n,c.x+E(-14,14),c.z+E(-14,14),!1)}return}if(Ls(n)){S(s.x-n.x,s.z-n.z)>(n.busy?8:3.5)&&(n.post={x:n.x,z:n.z,yaw:n.yaw});return}if(n.st==="skirm"&&i){if(n.C==="harch"){e<95&&et(n,t,!0,0);return}if(t&&e<(t.mt?32:20)){let[c,f]=go(n,t,25);S(c-n.x,f-n.z)>9&&(Q(n,c,f,!0,Math.atan2(t.x-c,t.z-f)),n.post=null);return}if(t&&e>n.T.range-2){let c=n.T.range*.85/e;Q(n,t.x+(n.x-t.x)*c,t.z+(n.z-t.z)*c,!1,Math.atan2(t.x-n.x,t.z-n.z)),n.post=null}return}let r=n.hidden&&n.sneak,o=n.rules.some(c=>c.when==="signal"&&!c.off),a=null;if(!r&&!o){let c=n.mt?40:n.type==="guard"?16:30;for(let f of P)if(f.side===n.side&&f!==n&&f.busy&&G(f)){let d=S(f.x-n.x,f.z-n.z);d<c&&(c=d,a=f)}}let l=()=>{let c=null,f=24;for(let d of P)if(d.side!==n.side&&G(d)&&d.busy&&!d.hidden){let p=S(d.x-a.x,d.z-a.z);p<f&&(f=p,c=d)}return c};if(i&&!n.mt){!n.siege&&!n.keep&&a&&t&&e>n.T.range-1&&e<n.T.range+40&&(et(n,t,!0,1),n.leash=1);return}if(n.siege||n.keep&&n.shoots)return;if(a&&!n.keep){let c=l();if(c&&S(c.x-s.x,c.z-s.z)<(n.mt?72:54)){et(n,c,!0,i?0:2),n.leash=n.mt?2.2:1.7;return}}let u=lt(n,!0);(u?S(u.x-n.x,u.z-n.z):1e9)<(n.keep?11:r||o?14:n.type==="guard"?13:n.mt?34:25)?(et(n,u,!0,i?0:2),n.leash=n.keep?.35:1):S(s.x-n.x,s.z-n.z)>3.5&&(Q(n,s.x,s.z,!1,s.yaw),n.post=s)}var Oh={start:1,half:1,empty:1,signal:1};var Tn={w:-99,b:-99};function Bh(n,t){let e=lt(n),i=e?S(e.x-n.x,e.z-n.z):1e9;if(t==="start")return M<4;if(t==="signal")return M-Tn[n.side]<1.2;if(t==="near")return i<(n.shoots?32:26)&&e;if(t==="half")return n.men.length<n.n0*.5;if(t==="empty")return n.shoots&&n.ammo<=0;if(t==="flank")return M-(n.flanked??-99)<1.5&&(e||!0);if(t==="shot")return M-(n.hitT??-99)<1.5&&(n.hitBy&&G(n.hitBy)&&!n.hitBy.hidden?n.hitBy:e||!0);if(t==="charge"){let s=null,r=1e9;for(let o of P){if(o.side===n.side||!G(o)||o.hidden)continue;let a=S(o.x-n.x,o.z-n.z);a>(o.mt?66:44)||a>=r||(o.order==="attack"&&o.foe===n&&!(o.shoots&&o.ammo>0&&!o.mt)||o.spd>o.T.walk*1.25&&Math.abs(At(Math.atan2(n.x-o.x,n.z-o.z)-o.yaw))<.4)&&(s=o,r=a)}return s}if(t==="run"){let s=null,r=60;for(let o of P)if(o.side!==n.side&&o.order==="rout"&&!o.gone&&o.men.length){let a=S(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}return s}if(t==="king"){let s=P.find(r=>r.side===n.side&&r.type==="guard");return s&&G(s)&&(s.busy||M-(s.hitT??-99)<1.5)&&(lt(s)||!0)}return null}function Hh(n,t){n.sneak=0,n.form==="square"&&(n.form="line");let e=t.p.map(s=>({x:s[0],z:s[1]})),i=t.foe!==void 0?P[t.foe]:null;if(n.st="hold",n.flee=t.flee?1:0,n.hit=t.hit?1:0,n.goFoe=i&&G(i)?i:null,n.goRun=t.run,!e.length){n.goFoe&&et(n,n.goFoe,!0,ye(n)&&!n.mt?1:2);return}yo(n,e)}function yo(n,t){let e=t[0],i=t[1]||n.goFoe&&{x:n.goFoe.x,z:n.goFoe.z},s=n.goFoe,r=!i,o=lt(n),a=r&&o&&S(o.x-e.x,o.z-e.z)<70&&n.shoots||r&&n.flee&&o?Math.atan2(o.x-e.x,o.z-e.z):i?Math.atan2(i.x-e.x,i.z-e.z):void 0;Q(n,e.x,e.z,n.goRun||n.mt,a),n.way=t,n.goFoe=s,n.post=r?{x:n.gx,z:n.gz,yaw:n.gyaw}:null}function Vh(n){let t=n.goFoe&&G(n.goFoe)?n.goFoe:null,e=S(n.gx-n.x,n.gz-n.z);if(t&&!t.hidden&&S(t.x-n.x,t.z-n.z)<(ye(n)&&!n.mt?n.T.range-4:n.way.length>1?15:30)){et(n,t,!0,ye(n)&&!n.mt?1:2);return}n.way.length>1?e<(n.mt?7:4.5)&&yo(n,n.way.slice(1)):e<(t?5:1)&&(n.way=null,n.flee=0,t?et(n,t,!0,ye(n)&&!n.mt?1:2):n.hit&&(n.hit=0,n.order="hold",n.st="attack",n.stT=0))}function Gh(n){if(n.side==="w"&&n.rules.length&&(ks=M),!n.rules?.length||M<(n.rT||0))return;n.rT=M+.2;let t=M-(n.cmdT??-99)<3;for(let e of n.rules){let i=Bh(n,e.when);if(e.off){if(Oh[e.when])continue;i?e.clr=0:e.clr?M-e.clr>5&&M-e.t>9&&(e.off=0):e.clr=M;continue}if(i&&(!t||e.when==="signal")){Wh(n,e,i===!0?null:i);return}}}function Wh(n,t,e){n.sneak=t.do==="hide"?1:0,t.off=1,t.t=M,t.clr=0,n.then=null,n.cap=99,n.leash=0;let i=e||lt(n),s="";if(t.do==="way")t.when==="near"&&(n.fled_=M),Hh(n,t),s=t.when==="start"?"":t.foe!==void 0?"Going in":"On the move";else if(t.do==="go")t.when==="near"&&(n.fled_=M),Q(n,t.x,t.z,!0,i?Math.atan2(i.x-t.x,i.z-t.z):n.yaw),n.st="hold",n.post={x:n.gx,z:n.gz,yaw:n.gyaw},s="Taking position";else if(t.do==="attack"){let r=t.foe!==void 0&&P[t.foe]&&G(P[t.foe])?P[t.foe]:i;n.form==="square"&&(n.form="line"),n.st="attack",n.post=null,r&&r.order!=="rout"?et(n,r,!0,ye(n)?n.mt?0:1:2):r&&Q(n,r.x,r.z,!0),s="Attacking"}else if(t.do==="shoot")Yt(n),n.st="hold",n.post=null,i&&ye(n)&&S(i.x-n.x,i.z-n.z)<n.T.range&&mo(n,{foe:i.id}),s="Shooting";else if(t.do==="back"){let[r,o]=go(n,i,32);Q(n,r,o,!0,i?Math.atan2(i.x-r,i.z-o):n.yaw),n.st==="attack"&&(n.st="hold"),n.post={x:n.gx,z:n.gz,yaw:n.gyaw},s="Falling back"}else if(t.do==="square")Yt(n),n.T.forms.includes("square")&&(n.form="square"),n.st="hold",n.post=null,s="Square";else if(t.do==="hide")Lh(n),n.st="hold",n.post=null,s="Into cover";else if(t.do==="feint")kh(n),s="Fake retreat";else if(t.do==="king"){let r=P.find(o=>o.side===n.side&&o.type==="guard");if(r&&G(r)){let o=n.id%2?1:-1,a=r.x+Math.cos(r.yaw)*12*o,l=r.z-Math.sin(r.yaw)*12*o;Q(n,a,l,!0,i?Math.atan2(i.x-a,i.z-l):r.yaw),n.st="hold",n.post={x:n.gx,z:n.gz,yaw:n.gyaw}}s="To the King"}n.side===N?(s&&Ht(s,n),j("mail",n,.5,1)):W&&$t.push(["r",n.id,n.rules.indexOf(t),s,n.st])}var Mi=!1,ve=1,Xh=n=>{n.gx=n.x,n.gz=n.z,n.gyaw=n.yaw,n.order="hold",n.trig=null,n.post=null,n.cmdT=-99,n.stT=0;for(let t of n.rules)t.off=0},qh=n=>n.siege||ve===1?n.n0:Math.max(3,Math.round(n.n0/ve));function vo(n,t){Mi=!0,ve=n.few||1,Eh=n.nat,pt=n.lvl,uo=n.set?{land:{}}:null,N="w",W=null,nt||={fx:{emit(){},dust(){},sparks(){}},play(){},camera:{position:{x:0,y:900,z:0}}};let e=(h,c)=>Math.min(t.H_-1,Math.max(0,c+ft+14|0))*t.W_+Math.min(t.W_-1,Math.max(0,h+vt+14|0)),i=h=>(c,f)=>(t.b[e(c,f)]&h)>0;k={y:(h,c)=>t.y[e(h,c)],wood:i(1),grass:i(2),wet:i(4),cover:i(8),dirt:i(16),clear:jr(t.walls),walls:t.walls,woods:t.woods,tall:t.tall,big:t.big,town:t.town,hill:t.hill,river:t.river,bridge:t.bridge,rd:()=>99},yi={w:{kinds:{}},b:{kinds:{}}};for(let h of["w","b"])for(let c in n.clips[h])yi[h].kinds[c]={c:n.clips[h][c]};P=[],In=[],qt=[],Es=[],Cn.length=0,Rn.clear(),M=0,ne=null,ks=-99,Pn={w:0,b:0},J="fight",Tn.w=Tn.b=-99,Mo=0,Is=1e9;for(let h of n.R){let c={...h,T:{...h.T},rules:h.rules.map(x=>({...x})),men:[],order:"hold",foe:null,run:!1,hidden:!1,seen:0,shot:-99,eng:-99,disorder:0,ambush:0,feint:0,spd:0,vn:0,post:null,first:null,gx:h.x,gz:h.z,gyaw:h.yaw},f=qh(c),d=h.mk.filter(x=>x[3]),p=h.mk.find(x=>!x[3])||h.mk[0];c.n0=f;for(let x=0;x<f;x++){let[y,m,v,w]=x<d.length?d[x]:p,b={r:c,k:x,kind:y,key:m,C:v,lead:w,x:0,y:0,z:0,yaw:c.yaw,vx:0,vz:0,hp:w?420:100*E(.85,1.15),clip:"idle",t:E(0,4),prev:null,pt:0,mix:1,sp:E(.92,1.08),sc:1,tint:1,cd:E(0,1.5),foe:null,look:E(0,.4),dead:0,busy:0,w:1};c.men.push(b),In.push(b)}P.push(c),c.id=P.length-1,zh(c,c.x,c.z,c.yaw),c.hidden=k.wood(c.x,c.z),c.cx=c.x,c.cz=c.z,Xh(c)}Fe={w:xe("w"),b:xe("b")},Ts=mu();let s=0,r=0,o=P.some(h=>h.side==="w"&&h.rules.some(c=>c.when==="signal")),a=E(-2.5,5);for(let h=0;h<2600&&J==="fight";h++){if(Kh(.1),Es.length=0,o&&!s&&h%5===0){let c=P.filter(y=>y.side==="b"&&G(y)&&!y.siege&&y.type!=="guard"),f=n.trap,d=0,p=0;for(let y of c)p+=y.men.length,(f?S(y.x-f.x,y.z-f.z)<f.r:P.some(m=>m.side==="w"&&G(m)&&S(m.x-y.x,m.z-y.z)<22))&&(d+=y.men.length);let x=P.some(y=>y.side==="w"&&y.busy&&!y.shoots&&G(y));x&&!r&&(r=M),x||(r=0),(d>p*.3||M>100||r&&M-r>6)&&(s=M+Math.max(.1,a))}if(s&&s>0&&M>s&&(Tn.w=M,s=1e9),h===900)for(let c of P)c.side==="w"&&G(c)&&!c.keep&&c.type!=="guard"&&!c.siege&&(c.st="attack")}let l=xe("w")/Fe.w,u=xe("b")/Fe.b;return{win:J==="over"?ne==="w"?1:0:l>u?1:0,a:l,b:u,T:M}}var eo={};function Ht(n,t,e){if(Mi||J==="fight"&&(Xt.some(r=>r.e.textContent===n)||Xt.length>1&&!/King/.test(n)))return;W&&N==="w"&&J==="fight"&&$t.push(["s",n,t.id,e?1:0]);let i=/break|King|Rall/.test(n)?n+t.id:n+e;if(performance.now()-(eo[i]||-1e5)<7e3||Xt.some(r=>r.r===t&&r.t<1.2&&!/King|break/.test(n)))return;eo[i]=performance.now();for(let r=Xt.length-1;r>=0;r--)Xt[r].r===t&&(Xt[r].e.remove(),Xt.splice(r,1));let s=document.createElement("div");s.className="say"+(e?" bad":""),s.textContent=n,Y("says").append(s),Xt.push({e:s,r:t,t:0,w:s.offsetWidth/2+10}),Xt.length>3&&Xt.shift().e.remove()}var Ud=_i();var no={};function j(n,t,e,i,s=.12){if(Mi)return;W&&N==="w"&&t&&$t.length<40&&J!=="plan"&&$t.push(["n",n,+t.x.toFixed(1),+t.z.toFixed(1),e,+(i||1).toFixed(2)]);let r=performance.now()/1e3;(no[n]||0)>r||(no[n]=r+s,nt.play(n,t&&_i(t.x,t.y??k.y(t.x,t.z),t.z),e,i))}function dt(n,t,e=.16,i=0){n.clip!==t&&(n.prev=n.clip,n.pt=n.t,n.clip=t,n.t=i,n.mix=e?0:1,n.fade=e)}var an={king:["idle","walk"],queen:["uidle","walk"],bishop:["uidle","swalk"]},Ms={king:["slash"],queen:["slash"],bishop:["slash"],sword:["slash","slash","attack2"],gun:["slash","attack2"],jav:["slash","attack2"],bow:["slash"],longbow:["slash"],pike:["thrust"],spear:["thrust"],pole:["chop","chop","thrust"],lance:["thrust","thrust","slash"],sabre:["slash","rear"],harch:["slash"]},_o={pike:1,spear:1,pole:1},Yh=(n,t)=>{let e=yi[n.r.side].kinds[n.key].c;return(e[t]||e.slash)?.d||1};function $h(n,t){return J==="over"&&ne===t.side?"cheer":an[n.kind]?an[n.kind][0]:_o[n.C]?t.rdy?n.C==="pike"&&(t.sl?.[n.i]?.[2]||0)>0&&!n.foe?"slant":"level":"idle":n.C==="gun"?t.aim&&!n.near&&!n.foe?M-(n.shotT??-99)<t.T.every*2-1.5?"load":"ready":"idle":n.C==="jav"&&t.rdy&&!t.jv&&t.type!=="bow"?"level":"idle"}function Zh(n,t){return an[n.kind]?an[n.kind][1]:_o[n.C]&&t.rdy?n.C==="pike"&&(t.sl?.[n.i]?.[2]||0)>0?"swalk":"lwalk":"walk"}function ln(n,t,e,i){if(n.dead)return;n.hp-=t;let s=n.r;if(e&&e.r.shoots&&S(e.x-n.x,e.z-n.z)>6&&(s.hitT=M,s.hitBy=e.r),e&&e!==n&&S(e.x-n.x,e.z-n.z)<5&&(s.strT=M),n.hp>0){n.kind!=="mounted"&&n.busy<=0&&Math.random()<.5&&(dt(n,"impact",.08),n.busy=.45);return}jh(n,i),e&&(e.r.morale=Math.min(e.r.T.mor,e.r.morale+.8),e.r.kills=(e.r.kills||0)+1)}function jh(n,t){let e=n.r;if(n.dead=M,n.foe=null,dt(n,n.kind==="mounted"||n.kind==="king"?"death":Math.random()<.4?"death2":Math.random()<.5?"death3":"death",.12),yi[e.side].kinds[n.key].c[n.clip]||(n.clip="death"),e.men.splice(e.men.indexOf(n),1),Es.push(n),Pn[e.side]++,j("hurt",n,.4,E(.7,1.1),.25),Math.random()<.5&&j("mail",n,.5,E(.8,1.1),.3),nt.fx.dust({x:n.x,y:n.y,z:n.z},2,.6),t&&n.kind!=="mounted"){let i=Math.atan2(n.x-t.x,n.z-t.z),s=n.shove||0;n.vx=Math.sin(i)*(2.2+s*.8),n.vz=Math.cos(i)*(2.2+s*.8),s>2&&(n.vy=1.8+s*.62,n.h=.05)}if(e.morale-=50/e.n0*(M-e.flanked<4?1.5:1),n.kind==="king"){Ht("The King has fallen",e,e.side===N);for(let i of P)i.side===e.side&&(i.morale-=45)}e.men.length||(e.gone=!0)}var An=3,Rn=new Map,Jh=(n,t)=>(n/An+200|0)*1e3+(t/An+200|0);function Ne(n,t,e,i){let s=Math.ceil(e/An),r=n/An+200|0,o=t/An+200|0;for(let a=r-s;a<=r+s;a++)for(let l=o-s;l<=o+s;l++){let u=Rn.get(a*1e3+l);if(u)for(let h of u)i(h)}}function Kh(n){if(M+=n,W&&N==="b")return Iu(n);Rn.clear();for(let t of P)for(let e of t.men){let i=Jh(e.x,e.z),s=Rn.get(i);s?s.push(e):Rn.set(i,[e])}if(J==="fight"){for(let t of P)t.gone||tu(t,n);Ts&&Ts(n)}for(let t of P)if(!t.gone){let e=0,i=0;for(let s of t.men)ou(s,t,n),e+=s.x,i+=s.z}J==="fight"&&Qh(n),bo(n),J==="fight"&&fu(),W&&(ys-=n,ys<=0&&(ys=.11,$t.length&&(W.send({t:"ev",l:$t}),$t=[]),W.snap(Cu())))}var io=n=>n.men.length*n.T.atk*Math.sqrt(n.T.arm)*(.45+.55*H(n.morale/n.T.mor,0,1))*(n.disorder>0?.7:1)*(n.form==="square"?1.15:n.form==="loose"?.75:1);function Qh(n){for(let t of P){if(t.side!=="w"||!t.busy||t.order==="rout"||t.gone)continue;let e=null,i=13;for(let c of P)if(c.side==="b"&&c.busy&&c.order!=="rout"&&!c.gone){let f=S(c.cx-t.cx,c.cz-t.cz);f<i&&(i=f,e=c)}if(!e)continue;let s=e.cx-t.cx,r=e.cz-t.cz,o=S(s,r)||1,a=(k.y(t.cx,t.cz)-k.y(e.cx,e.cz))*.12,l=H(Math.log(io(t)/Math.max(.1,io(e)))*.55+a,-.6,.6)*(.7+.5*Math.sin(M*1.3+t.id)),u=s/o*l*n,h=r/o*l*n;for(let c of[t,e]){for(let f of c.men)f.x+=u,f.z+=h;c.x+=u,c.z+=h,c.order==="hold"&&(c.gx+=u,c.gz+=h)}if(Math.abs(l)>.22&&Math.random()<n*2){let c=l>0?e:t;c.morale-=.35}if(t.dT=(t.dT||0)-n,t.dT<0){t.dT=E(.25,.5);let c=t.men[Math.random()*t.men.length|0];c&&nt.fx.dust({x:(c.x+e.cx)/2,y:c.y,z:(c.z+e.cz)/2},2,1.5)}}}function tu(n,t){let e=n.men.length;if(!e)return;let i=0,s=0,r=0;for(let m of n.men)i+=m.x,s+=m.z,m.foe&&m.near&&r++;let o=i/e,a=s/e;n.cx=o,n.cz=a,r>e*.12&&(n.eng=M);let l=M-n.eng<1.2;n.busy=l,n.disorder=Math.max(0,n.disorder-t);let u=k.wood(o,a)||!n.mt&&k.grass(o,a),h=1e9;for(let m of P)m.side!==n.side&&m.men.length&&(h=Math.min(h,S((m.cx??m.x)-o,(m.cz??m.z)-a)));n.rdy=h<(n.rdy?34:28)&&!n.hidden||l||n.form==="square";let c=n.hidden;if(n.cover=u,n.hidden=u&&n.order!=="rout"&&!l&&M-n.shot>7&&h>13&&!(n.run&&n.spd>2.5&&h<40),c&&!n.hidden&&n.order==="attack"&&(n.ambush=M),c&&!n.hidden&&n.side!==N&&h<40&&J==="fight"&&Ht("Ambush",n,!0),n.trig&&n.order==="hold"&&h<46){let m=n.trig;carry(n,m),n.run=!0,n.side===N&&Ht("Now",n),j("yell"+(1+Math.random()*4|0),n,.8,1)}l||(n.morale=Math.min(n.T.mor*(.55+.45*e/n.n0)+12,n.morale+t*1.6));let f=P.find(m=>m.side===n.side&&m.type==="guard");if(f&&f.men[0]?.kind==="king"&&S(f.x-n.x,f.z-n.z)<22&&(n.morale+=t*.9),n.order==="rout"){let m=n.side==="w"?1:-1;if(n.gx=n.x,n.gz=m*(ft+20),n.x=o,n.z=a,n.morale>48&&h>26&&e>n.n0*.25&&(n.order="hold",n.x=o,n.z=a,Yt(n),n.disorder=6,Ht("Rallied",n,n.side!==N)),Math.abs(a)>ft+8){n.gone=!0,n.fled=e;for(let v of n.men)v.out=!0}return}if(n.morale<18&&M>3){n.order="rout",n.run=!0,n.foe=null,n.feint=0;for(let m of n.men)m.foe=null,m.near=!1;Ht(n.side===N?"Your men break":"They break",n,n.side===N),j("yell"+(1+Math.random()*4|0),n,.8,.9);for(let m of P)m.side===n.side&&m!==n&&S(m.x-n.x,m.z-n.z)<26&&(m.morale-=9);return}n.way&&n.order==="move"&&Vh(n);let d=n.gx,p=n.gz,x=n.gyaw,y=!0;if(n.leash&&n.order==="attack"&&!l&&n.post&&S(n.x-n.post.x,n.z-n.post.z)>36*n.leash&&Yt(n),n.order==="attack"){let m=n.foe;if(!m||!G(m)||m.hidden&&M-m.seen>4){let w=lt(n);w&&S(w.x-n.x,w.z-n.z)<34&&(!Ls(n)||n.st==="attack")?n.foe=w:(n.side===N&&n.st!=="attack"&&J==="fight"&&Ht("Waiting for orders",n),Yt(n),n.x=o,n.z=a,n.gx=o,n.gz=a);return}m.hidden||(m.seen=M);let v=S(m.x-n.x,m.z-n.z);if(x=Math.atan2(m.x-n.x,m.z-n.z),n.only&&n.ammo<=0){Yt(n),Ht(n.siege||n.C==="gun"?"Out of powder":"Out of arrows",n,n.side===N),n.dry=1;return}if(n.C==="harch"&&n.ammo>0&&!l&&!n.melee){let w=Math.atan2(n.x-m.x,n.z-m.z),b=v<21?.35:.62,g=27;d=H(m.x+Math.sin(w+b)*g,-vt,vt),p=H(m.z+Math.cos(w+b)*g,-ft,ft),n.run=!0}else n.type==="bow"&&n.ammo>0&&!n.melee&&v<n.T.range-5&&!l?(n.gx=n.x,n.gz=n.z,y=!1,n.gyaw=x):(d=m.x,p=m.z,n.C==="jav"&&M<(n.hold||0)&&(y=!1),v<(n.mt?34:n.C==="pike"||n.C==="jav"&&n.jv?0:17)&&(n.run||j("yell"+(1+Math.random()*4|0),n,.9,E(.85,1)),n.run=!0),(v<2.5||l)&&(y=!1));M-m.feint<9&&m.order==="feint"&&(n.disorder=8)}if(n.order==="feint"&&(S(n.gx-n.x,n.gz-n.z)<1.5||M-n.feint>11)){let v=lt(n);n.feint=0,v&&S(v.x-n.x,v.z-n.z)<45?(et(n,v,!0),n.turned=M,Ht("About turn",n,n.side!==N),j("yell1",n,1,1)):Yt(n)}if(y&&!(l&&n.order!=="feint"&&n.order!=="move")){let m=d-n.x,v=p-n.z,w=S(m,v);if(w>.4){let b=Math.atan2(m,v),g=At(b-n.yaw),T=n.order!=="feint"&&w<6&&Math.abs(g)>1.8,C=(n.mt?1.5:1.1)*t;T||(n.yaw+=H(g,-C,C));let R=(k.y(n.x+m/w*2,n.z+v/w*2)-k.y(n.x,n.z))/2,L=n.lag||0,z=(n.run?n.T.run:Math.min(n.T.walk,n.cap||99))*(1-H(R*1.4,-.12,.4))*(k.wood(n.x,n.z)?n.mt?.45:.8:k.wet(n.x,n.z)?n.mt?.5:.55:1)*(Math.abs(g)>.9&&!T?.25:1)*(L>4?.3:L>2.2?.65:1);n.spd+=(Math.min(z,w*1.6+.3)-n.spd)*Math.min(1,t*2),n.x+=m/w*n.spd*t,n.z+=v/w*n.spd*t}else{n.spd=0;let b=At(x-n.yaw);n.yaw+=H(b,-t*1.1,t*1.1),n.order==="move"&&Math.abs(b)<.1&&(n.order="hold")}}else{n.spd*=.9;let m=At(x-n.yaw);if(n.order==="attack"&&(n.yaw+=H(m,-t*.9,t*.9)),l){let v=o,w=a;if(xo(n)){let b=o-n.post.x,g=a-n.post.z,T=S(b,g);T>3&&(v=n.post.x+b/T*3,w=n.post.z+g/T*3)}n.x+=(v-n.x)*t*.8,n.z+=(w-n.z)*t*.8,n.order==="hold"&&(n.gx=n.x,n.gz=n.z)}}if(n.st){if(n.then&&n.order==="hold"){let m=n.then;n.then=null,mo(n,m)}Gh(n),Nh(n)}else if(n.order==="hold"&&!l&&n.type!=="bow"&&n.C!=="harch"){let m=lt(n,!0);m&&S(m.x-n.x,m.z-n.z)<(n.hidden?9:13)&&et(n,m,!0)}if(n.C==="jav"&&n.type!=="bow"&&n.jv>0&&!l&&n.order!=="feint"&&n.order!=="hide"&&M-(n.jT||-9)>2.5){let m=n.order==="attack"?n.foe:lt(n,!0),v=m?S(m.x-n.x,m.z-n.z):99;if(v<n.T.range&&v>5){n.jv--,n.jT=M,n.hold=M+1.7,n.aim=m,n.gyaw=Math.atan2(m.x-n.x,m.z-n.z);for(let w of n.men)w.draw=M+E(0,.45);j("yell"+(1+Math.random()*4|0),n,.8,.9)}}if(n.C==="harch"&&(n.aim=null,n.ammo>0&&!l&&n.order!=="hide")){let m=null,v=n.T.range;for(let b of P)if(b.side!==n.side&&!b.hidden&&b.men.length&&b.order!=="rout"){let g=S(b.x-n.x,b.z-n.z);g<v&&(v=g,m=b)}let w=As(n);if(w&&(n.main||n.dash)&&(m=w),n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&h>26&&!n.main||(n.aim=m),n.aim&&M-(n.volley||-9)>Cs(n)){n.volley=M,n.ammo--,Rs(n);for(let b of n.men)b.draw||(b.draw=M+E(0,1.6))}}if(n.siege)nu(n,l);else if(n.type==="bow"&&n.ammo>0&&!l&&!n.melee&&n.spd<.4&&n.order!=="feint"&&n.order!=="hide"){let m=As(n);if(!m||S(m.x-n.x,m.z-n.z)>n.T.range+6){m=null;let v=n.T.range+H((k.y(n.x,n.z)-2)*1.5,0,10);for(let w of P)if(w.side!==n.side&&!w.hidden&&w.men.length&&w.order!=="rout"){let b=S(w.x-n.x,w.z-n.z);b<v&&!(w.busy&&b>24&&n.side===N&&!1)&&(v=b,m=w)}}if(n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&h>30&&!n.main&&!n.dash&&(m=null),n.aim=m,m){n.gyaw=Math.atan2(m.x-n.x,m.z-n.z);let v=At(n.gyaw-n.yaw);if(n.yaw+=H(v,-t*.8,t*.8),M-(n.volley||-9)>Cs(n)){n.volley=M,n.ammo--,n.vn++,Rs(n);let w=n.C==="gun";for(let b of n.men)(!w||an[b.kind]||((n.sl?.[b.i]?.[2]||0)&1)!==(n.vn&1)||(n.sl?.[b.i]?.[2]||0)===1)&&(b.draw=M+(w?.05+.6*H(.5+(n.sl?.[b.i]?.[0]||0)*(n.vn&1?1:-1)/14,0,1)+E(0,.07):E(0,.5)))}}}else n.C!=="harch"&&!(n.C==="jav"&&M<(n.hold||0))&&(n.aim=null)}var eu=(n,t)=>{let e=(t-((n.gunN||1)-1)/2)*po(n),i=Math.cos(n.yaw),s=Math.sin(n.yaw);return[n.x+e*i,n.z-e*s]};function nu(n,t){if(n.aim=null,t||n.ammo<=0||n.spd>.3||n.order==="rout")return;let e=As(n),i=e?S(e.x-n.x,e.z-n.z):1e9;if(!e||i>n.T.range+4||i<13){e=null;let r=1e9;for(let o of P)if(o.side!==n.side&&!o.hidden&&o.men.length&&o.order!=="rout"){i=S(o.x-n.x,o.z-n.z);let a=i-o.men.length*1.2+(o.busy?40:0);i<n.T.range&&i>13&&a<r&&(r=a,e=o)}}if(!e||n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&!n.main)return;n.aim=e,n.gyaw=Math.atan2(e.x-n.x,e.z-n.z);let s=At(n.gyaw-n.yaw);if(n.yaw+=H(s,-.012,.012),!(Math.abs(s)>.12))for(let r=0;r<n.gunN;r++)n.gt||=Array.from({length:n.gunN},(o,a)=>M+E(.6,1.4)+a*1.3),!(M<n.gt[r]||n.men.length/ve<r*3/ve+1)&&(n.gt[r]=M+Cs(n)*E(.9,1.15),n.ammo--,r===n.gunN-1&&Rs(n),iu(n,r,e))}function iu(n,t,e){let i=e.men;if(!i.length)return;let s=i[Math.random()*i.length|0],[r,o]=eu(n,t),a=Math.atan2(s.x-r,s.z-o),l=S(s.x-r,s.z-o),u=(l*.035+.4)*(n.rapid?1.6:1),h=n.pow?l/62+.12:H(l/22,1.4,4.2),c=s.x+s.vx*h+E(-u,u),f=s.z+s.vz*h+E(-u,u),d=k.y(r,o)+(n.pow?1:4.6),p=k.y(c,f)+.3,x=r+Math.sin(a)*(n.pow?1.6:0),y=o+Math.cos(a)*(n.pow?1.6:0),m={x,y:d,z:y,vx:(c-x)/h,vz:(f-y)/h,vy:(p-d)/h+4.9*h,t:0,tt:h,side:n.side,by:null,k:n.pow?3:4,big:n.T.great};qt.push(m),n.shot=M,n.kick||=Array(n.gunN).fill(0),n.kick[t]=1,W&&N==="w"&&$t.push(["a",...[x,d,y,m.vx,m.vy,m.vz,h].map(v=>+v.toFixed(2)),m.k,n.id,t]),su(m,a)}function su(n,t){if(n.k===3){let e=Math.sin(t),i=Math.cos(t),s=nt.fx;for(let r=0;r<5;r++)s.emit(1,{x:n.x+e*r*.4,y:n.y,z:n.z+i*r*.4,vx:e*7,vz:i*7,dr:4,life:E(.09,.17),s0:.7-r*.1,s1:1.4-r*.2,a:1.1,c:[5,2.7,1]});for(let r=0;r<9;r++)s.emit(0,{x:n.x+e*r*.45,y:n.y+E(-.1,.2),z:n.z+i*r*.45,vx:e*E(2,8)+.3,vy:E(.2,.8),vz:i*E(2,8)-.2,dr:2,life:E(4.5,9),s0:1.1,s1:E(6,11),a:E(.45,.68),c:[.8,.78,.74],w:E(-.2,.2)});j("boom",{x:n.x,z:n.z},1,E(.85,1.05),.08)}else j("swing1",{x:n.x,z:n.z},.9,.45,.1),j("slam",{x:n.x,z:n.z},.6,.7,.1)}function ru(n){{let r=nt.fx,o=k.y(n.x,n.z),a=S(n.vx,n.vz)||1,l=n.vx/a,u=n.vz/a;for(let c=0;c<16;c++){let f=E(.3,1);r.emit(0,{x:n.x,y:o+.2,z:n.z,vx:l*E(0,5)+E(-2.4,2.4),vy:E(4,11)*f,vz:u*E(0,5)+E(-2.4,2.4),g:11,dr:.5,life:E(.8,1.5),s0:E(.35,.7),s1:E(1,2.2),a:E(.6,.9),c:c%3?[.27,.19,.11]:[.42,.32,.2]})}for(let c=0;c<9;c++)r.emit(0,{x:n.x+E(-.8,.8),y:o+.4,z:n.z+E(-.8,.8),vx:l*E(0,2)+E(-1.6,1.6),vy:E(.6,2.2),vz:u*E(0,2)+E(-1.6,1.6),dr:1.4,life:E(2.2,4.2),s0:1,s1:E(4,7),a:E(.25,.42),c:gu});let h=S(n.x-nt.camera.position.x,n.z-nt.camera.position.z);h<70&&(vi=Math.max(vi,.28*(1-h/70)))}if(j("slam",n,.9,n.k===3?1.1:.75,.05),W&&N==="b")return;let t=(n.k===3?1.9:2.9)*(n.big?1.45:1),e=S(n.vx,n.vz)||1,i=new Set,s=(r,o,a)=>Ne(r,o,t,l=>{if(l.dead||l.r.side===n.side||i.has(l))return;let u=S(l.x-r,l.z-o);if(!(u>t)&&(i.add(l),!(ve>1&&Math.random()>1.08/ve))){if(l.r.mt||(l.shove=n.k===3?6:5),ln(l,(n.k===3?170:200)*a*(1-u/t*.55)*(k.cover(l.x,l.z)?.6:1)*(n.side==="b"&&!W?[.7,.9,1.05,1.15][pt]:1),null,{x:n.x-n.vx,z:n.z-n.vz}),l.dead){let h=P.find(c=>c.siege&&c.side===n.side);h&&(h.kills=(h.kills||0)+1)}l.r.morale-=1.6,l.r.hitT=M,l.r.hitBy=P.find(h=>h.siege&&h.side===n.side&&G(h))}});if(s(n.x,n.z,1),n.k===3)for(let r=1;r<4;r++)s(n.x+n.vx/e*r*2,n.z+n.vz/e*r*2,1-r*.2);for(let r of P)r.side!==n.side&&!r.gone&&S(r.x-n.x,r.z-n.z)<8&&(r.morale-=2.2)}function ou(n,t,e){n.t+=e*n.w,n.mix<1&&(n.mix=Math.min(1,n.mix+e/n.fade)),n.busy-=e,n.cd-=e,n.pt+=e;let i=t.T,s=t.order==="rout";if((!t.sl||t.slf!==t.form||t.sln!==t.men.length)&&(t.sl=zs(t),t.slf=t.form,t.sln=t.men.length,t.men.forEach((y,m)=>y.i=m),t.reform=M),n.look-=e,J==="fight"&&!s&&n.look<=0){n.look=E(.25,.5),n.foe&&(n.foe.dead||n.foe.r.gone)&&(n.foe=null);let y=t.order==="feint"||t.order==="move"&&!t.busy?M-(t.strT??-9)<1.5&&!t.flee?4.5:0:t.order==="attack"?t.C==="harch"&&t.ammo>0&&!t.busy?3:t.mt?12:9:t.busy?7:4.5,m=null,v=y,w=xo(t)?Fh(t)+4.5:0;y&&!(t.type==="bow"&&t.ammo>0&&!t.busy&&t.order!=="attack"&&y>4.5)&&Ne(n.x,n.z,y,b=>{if(b.r.side===t.side||b.dead||w&&S(b.x-t.post.x,b.z-t.post.z)>w)return;let g=S(b.x-n.x,b.z-n.z)+(b.n||0)*.9;b===n.foe&&(g-=.8),g<v&&(v=g,m=b)}),n.foe&&(n.foe.n=Math.max(0,(n.foe.n||0)-1)),n.foe=m,m&&(m.n=(m.n||0)+1)}let r=0,o=0,a=t.yaw,l=n.foe;n.near=!1;let u=t.sl[n.i]||[0,0],h=Math.cos(t.yaw),c=Math.sin(t.yaw),f=(t.run||t.busy||s?i.run:i.walk*1.35)*n.sp;if(s){let y=t.side==="w"?1:-1;r=Math.sin(n.k*7.3)*.5*f,o=y*f,a=Math.atan2(r,o)}else if(l){let y=l.x-n.x,m=l.z-n.z,v=S(y,m)||.01,w=an[n.kind]?1.3:l.r.mt?Math.max(i.reach,1.7):i.reach;if(a=Math.atan2(y,m),v>w){let b=Math.min(i.run*n.sp,v>5?99:1.2+(v-w)*2.2+(t.mt?3:0));r=y/v*b,o=m/v*b}!t.mt&&v>w+.4&&v<4.2&&M-(l.aT||-9)<.7&&M-(l.bT||-9)<.7&&l.a_!==n&&l.b_!==n&&(r=o=0,n.near=!0),v<w+.5&&(n.near=!0,l.a_===n||M-(l.aT||-9)>.7?(l.a_=n,l.aT=M):(l.b_===n||M-(l.bT||-9)>.7)&&(l.b_=n,l.bT=M),n.cd<=0&&n.busy<=0&&au(n,l))}else{let y=t.x+u[0]*h+u[1]*c,m=t.z-u[0]*c+u[1]*h,v=k.clear(y,m,.55),w=(v?v.x:y)-n.x,b=(v?v.z:m)-n.z,g=S(w,b);if(n.off_=g,n.i===0&&(t.lag=0),t.lag=Math.max(t.lag||0,g),g>.12&&!(n.busy>0&&n.kind!=="mounted")){let T=Math.min(f*(g>2?1.25:1),g*2.4+t.spd*.9);r=w/g*T,o=b/g*T,S(r,o)>.9&&(g>.7||t.spd>.8)&&(a=Math.atan2(r,o))}else t.form==="square"&&(a=Math.atan2(y-t.x,m-t.z))}if(n.wp){let y=n.wp.x-n.x,m=n.wp.z-n.z,v=S(y,m),w=Math.max(S(r,o),1.4);v<.7||M>n.wp.t||l&&n.near||S(r,o)<.3?n.wp=null:(r=y/v*w,o=m/v*w,n.near||(a=Math.atan2(r,o)))}if(n.thru>M){let y=(n.thru-M)/1.25,m=Math.max(3.4,i.run*(.45+.55*y));r=Math.sin(n.td)*m,o=Math.cos(n.td)*m,a=n.td,Ne(n.x+Math.sin(n.td)*1.1,n.z+Math.cos(n.td)*1.1,1.5,v=>{if(v.dead||v.r.side===t.side||n.tn<1||n.ts.has(v)||S(v.x-n.x-Math.sin(n.td)*1.1,v.z-n.z-Math.cos(n.td)*1.1)>1.5)return;if(n.ts.add(v),v.r.form==="square"||v.r.mt||v.r.T.hz&&Math.abs(At(n.td+Math.PI-v.yaw))<1){n.thru=0;return}n.tn--;let w=Math.sin(n.td),b=Math.cos(n.td),g=Math.sign((v.x-n.x)*b-(v.z-n.z)*w)||1;v.vx+=w*5+b*g*3.5,v.vz+=b*5-w*g*3.5,v.shove=6.5,v.r.morale-=.5,!v.lead&&Math.random()<.42&&ln(v,60,n,n),!v.dead&&v.busy<=0&&(dt(v,"impact",.06),v.busy=.6),nt.fx.dust(v,3,1)})}let d=t.mt?t.busy?1.95:1.35:t.busy?.98:.62;Ne(n.x,n.z,d+.5,y=>{if(y===n||y.dead)return;let m=n.x-y.x,v=n.z-y.z,w=S(m,v)||.01,b=y.r.mt&&!t.mt?1:d;if(w<b){let g=(b-w)*(y.r.mt&&!t.mt?5:3);r+=m/w*g,o+=v/w*g}}),n.busy>0&&n.kind!=="mounted"&&(r*=.15,o*=.15);let p=Math.min(1,e*(t.mt?3:7));n.vx+=(r-n.vx)*p,n.vz+=(o-n.vz)*p;{let y=k.wet(n.x,n.z)?.62:1;n.x+=n.vx*e*y,n.z+=n.vz*e*y}{let y=k.clear(n.x,n.z,.4);if(y){n.x=y.x,n.z=y.z;let m=S(r,o);if(!n.wp&&m>.7){let v=y.o,w=t.mt?1.5:.95,b=n.x+r/m*26,g=n.z+o/m*26,T=1e9;for(let[C,R]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let L=C*(v.hw+w),z=R*(v.hd+w),B=v.x+L*v.c+z*v.n,it=v.z-L*v.n+z*v.c,st=S(B-n.x,it-n.z),Vt=y.side?Math.sign(y.u)===C:0,Oe=y.side?0:Math.sign(y.w)===R;if(st<1.1||!(Vt||Oe))continue;let _e=st+S(B-b,it-g);_e<T&&(T=_e,n.wp={x:B,z:it,t:M+7})}}}}n.y=k.y(n.x,n.z),n.yaw+=At(a-n.yaw)*Math.min(1,e*(t.mt?4:8)),!l&&!s&&t.spd<.25&&n.off_<.55&&S(n.vx,n.vz)<1.1&&(n.vx=n.vz=0);let x=S(n.vx,n.vz);if(n.v=x,n.go=n.go?x>.28:x>.62,n.draw&&M>n.draw){let y=t.aim&&!l&&!t.busy,m=M-n.draw,v=n.kind==="queen"?"bow":n.C||"none";v==="gun"&&y&&x<.6?(n.ds!==n.draw&&(n.ds=n.draw,dt(n,"aim",.2),n.busy=2,n.w=1),m>.92&&!n.sent&&(n.sent=1,dt(n,"fire",.03),uu(n,t.aim),n.shotT=M),m>1.8&&(n.draw=0,n.sent=0)):v==="jav"&&y?(n.ds!==n.draw&&(n.ds=n.draw,dt(n,"throw",.15),n.busy=1.45,n.w=1),m>.74&&!n.sent&&(n.sent=1,bs(n,t.aim,n.r.wpn==="dart"?2:1)),m>1.45&&(n.draw=0,n.sent=0)):v==="harch"&&y?(n.ds!==n.draw&&(n.ds=n.draw,dt(n,x>1.5?"rshoot":"shoot",.2,0),n.busy=2.15,n.w=1),m>1.5&&!n.sent&&(n.sent=1,bs(n,t.aim)),m>2.15&&(n.draw=0,n.sent=0)):(v==="bow"||v==="longbow")&&y&&x<.6?(n.ds!==n.draw&&(n.ds=n.draw,dt(n,"draw",.2),n.busy=2.5),m>.95&&n.clip==="draw"&&dt(n,"aim",.2),m>1.7&&!n.sent&&(n.sent=1,bs(n,t.aim)),m>2.5&&(n.draw=0,n.sent=0)):(n.ds===n.draw&&(n.busy=Math.min(n.busy,0)),n.draw=0,n.sent=0)}(n.busy<=0||n.kind==="mounted"&&!n.near&&n.busy<=0)&&(n.w=1,n.kind==="mounted"?(n.go&&x>.9?(dt(n,n.C==="lance"&&t.run&&t.order==="attack"&&t.rdy?"couch":"run",.2),n.w=H(x/8,.55,1.15)):dt(n,"idle",.3),x>4&&(n.st=(n.st||E(0,.4))-e,n.st<0&&(n.st=.45,nt.fx.dust(n,x>7?2:1,x>7?1.15:.7),j("gallop",n,.5,1.05,1.3)))):n.go&&x>(n.clip==="run"?2.2:2.8)?(dt(n,"run",.16),n.w=H(x/3.4,.62,1.5)):n.go?(dt(n,Zh(n,t),.2),n.w=H(x/1.45,.22,1.6)):dt(n,$h(n,t),.3))}var ne=null;function au(n,t){let e=Ms[n.kind]||Ms[n.C]||Ms.gun,i=n.r,s=n.v||0,r=(i.mt?H((s-4)/5,0,1)*1.8*(i.T.ch||1):s>2.8?.45:0)*(M-(i.turned||-99)<9?1.35:1),o=i.mt&&s>4?"charge":e[Math.random()*e.length|0],a=Math.min(1.5,Yh(n,o));dt(n,o,.1),n.busy=a*.92,n.w=1,n.cd=a+E(.4,1.5),o==="charge"&&M-(n.thru||-9)>5&&(n.thru=M+1.25,n.td=n.yaw,n.tn=ve>1?1:3,n.ts=new Set),Cn.push([M+(n.kind==="king"?.55:o==="chop"?.62:.5),n,t,r]),Math.random()<.5&&j("swing"+(1+Math.random()*2|0),n,.35,E(.8,1.2),.1)}var ks=-99,so=()=>M-ks<50,Cn=[],Is=-99,Mo=0;function lu(n,t,e){if(n.dead||t.dead||S(n.x-t.x,n.z-t.z)>Math.max(3,n.r.T.reach+1.1))return;let i=n.r,s=t.r,r=Math.abs(At(Math.atan2(n.x-t.x,n.z-t.z)-s.yaw)),o=s.form==="square",a=i.T.atk/s.T.arm*(n.lead?1.7:1)*(k.wet(n.x,n.z)?.62:1)*(k.wet(t.x,t.z)?1.25:1),l=1;if(!o&&r>2.2?l=1.9:!o&&r>1.25&&(l=1.45),a*=l,s.mt&&(a*=i.T.hz||1),i.C==="pike"&&S(n.x-t.x,n.z-t.z)<1.5&&(a*=.6),i.type==="horse"&&s.T.hz&&r<1.1&&s.order!=="rout"&&(a*=1/s.T.hz,e/=s.T.hz),l>1.3&&(M-(s.flanked??-99)>12&&Ht(l>1.6?"Struck from behind":"Flanked",s,s.side===N),s.flanked=M,s.morale-=.9*(l-.6)),i.type==="horse"&&(o?a*=.45:(s.type==="bow"||s.form==="loose")&&(a*=1.6),k.cover(t.x,t.z)&&(e*=.4),e>.5&&!o)){let u=Math.sin(n.yaw),h=Math.cos(n.yaw),c=s.T.hz&&r<1.1?.4:1;s.morale-=2.2,t.vx+=u*7*c,t.vz+=h*7*c,t.shove=5.5*c*Math.min(1.4,e);let f=0;Ne(t.x,t.z,2.1,d=>{if(d===t||d.r.side===i.side||d.dead||f>3)return;f++;let p=d.x-n.x,x=d.z-n.z,y=S(p,x)||1;d.vx+=(u*3+p/y*3)*c,d.vz+=(h*3+x/y*3)*c,d.shove=3*c,d.busy<=0&&(dt(d,"impact",.06),d.busy=.5),!d.lead&&Math.random()<.22*c&&ln(d,34*e,n,n)}),j("slam",t,.9,E(.85,1.1),.12),nt.fx.dust(t,9,1.5),S(t.x-Ue.x,t.z-Ue.z)<26&&vs(Ue.z0)<85&&(vi=Math.max(vi,.14),!W&&M-Is>22&&(Is=M,Mo=1.5)),vs(Ue.z0)<60&&nt.fx.sparks({x:t.x,y:t.y+1.2,z:t.z},8,.8)}s.type==="horse"&&i.form==="square"&&(a*=1.6),i.form==="wedge"&&e>.3&&(a*=1.2),M-i.ambush<12&&(a*=1.35,s.shock!==i.ambush&&(s.shock=i.ambush,s.morale-=18,s.disorder=6,Ht(i.side===N?"Ambush":"They were waiting",s,s.side===N))),s.disorder>0&&(a*=1.4),a*=1+H((n.y-t.y)*.1,-.15,.22),a*=1+e,s.order==="rout"&&(a*=1.7),i.side==="b"&&!W&&(a*=[.72,.9,1.04,1.4][pt]*(s.st==="attack"||s.order==="attack"&&s.st!=="hold"?so()?.7:.8:so()?.74:1.5)),Math.random()<.62?(ln(t,15*a*E(.7,1.3),n,n),j("hit",t,.5,E(.8,1.1),.1)):(j("clash"+[1,3,5,7][Math.random()*4|0],t,.5,E(.85,1.15),.09),vs(Ue.z0)<34&&nt.fx.sparks({x:(n.x+t.x)/2,y:t.y+1.3,z:(n.z+t.z)/2},5,.55)),e>.7&&nt.fx.dust(t,2,.7)}var ro=[27,19,22],cu=[34,78,52];function bs(n,t,e=0){let i=t.men;if(!i.length)return;let s=i[Math.random()*i.length|0],r=S(s.x-n.x,s.z-n.z),o=r*(e===1?.05:.035)+(e?.25:.5)+(n.r.rapid?r*.03:0),a=r/ro[e]+.1,l=s.x+s.vx*a+E(-o,o),u=s.z+s.vz*a+E(-o,o),h=n.y+(n.r.mt?2.6:e?1.7:1.5),c=k.y(l,u)+.3,f=H(r/(ro[e]-3),.35,2.8);qt.length>260&&qt.shift(),W&&N==="w"&&$t.push(["a",...[n.x,h,n.z,(l-n.x)/f,(c-h)/f+4.9*f,(u-n.z)/f,f].map(d=>+d.toFixed(2)),e]),qt.push({x:n.x,y:h,z:n.z,vx:(l-n.x)/f,vz:(u-n.z)/f,vy:(c-h)/f+4.9*f,t:0,tt:f,side:n.r.side,by:n,k:e}),n.r.shot=M,j(e?"swing"+(1+Math.random()*2|0):"bow",n,.5,e?E(.6,.8):E(.9,1.15),.07)}function hu(n,t,e,i){let s=Math.sin(i),r=Math.cos(i),o=n+s*1.35,a=e+r*1.35,l=t+1.42,u=nt.fx,h=S(n-nt.camera.position.x,e-nt.camera.position.z)<45;for(let c=0;c<3;c++)u.emit(1,{x:o+s*c*.22,y:l,z:a+r*c*.22,vx:s*5,vz:r*5,dr:4,life:E(.07,.13),s0:.3-c*.06,s1:.62-c*.12,a:1.1,c:[5,2.7,1]});u.emit(1,{x:n+s*.35,y:l+.06,z:e+r*.35,vy:.6,life:.12,s0:.14,s1:.26,a:.9,c:[4,2.2,.9]}),h&&u.sparks({x:o,y:l,z:a},5,.5);for(let c=0;c<3;c++)u.emit(0,{x:o+s*c*.35,y:l,z:a+r*c*.35,vx:s*E(1.6,4.2)+.25,vy:E(.1,.45),vz:r*E(1.6,4.2)-.15,dr:2.2,life:E(3.8,7),s0:.5+c*.15,s1:E(3.2,5.6),a:E(.42,.62),c:[.8,.78,.74],w:E(-.25,.25)});j("musket"+(1+Math.random()*3|0),{x:n,z:e},1,E(.86,1.14),.045)}function uu(n,t){if(!t.men.length)return;let e=null,i=1e9;for(let o=0;o<5;o++){let a=t.men[Math.random()*t.men.length|0],l=S(a.x-n.x,a.z-n.z);l<i&&(i=l,e=a)}let s=Math.atan2(e.x-n.x,e.z-n.z);if(hu(n.x,n.y,n.z,s),W&&N==="w"&&$t.push(["g",+n.x.toFixed(1),+n.y.toFixed(1),+n.z.toFixed(1),+s.toFixed(2)]),n.r.shot=M,e.bare){nt.fx.dust({x:e.x,y:k.y(e.x,e.z),z:e.z},1,.4);return}let r=H(.56-i*.0098,.05,.5)*(n.r.rapid?.68:1)*(t.form==="loose"?.7:t.form==="square"?1.15:1)*(k.wood(e.x,e.z)?.5:k.cover(e.x,e.z)?.6:1)*(n.r.side==="b"&&!W?[.7,.92,1.05,1.15][pt]:1);t.morale-=.35,Math.random()<r?(ln(e,92/Math.sqrt(e.r.T.arm)*E(.75,1.25),n,n),t.morale-=.8,j("hit",e,.4,E(.8,1),.1),e.kind==="mounted"&&nt.fx.dust(e,2,.7)):Math.random()<.5&&nt.fx.dust({x:e.x+E(-1.5,1.5),y:e.y,z:e.z+E(-1.5,1.5)},1,.35)}function bo(n){for(let t=Cn.length-1;t>=0;t--)if(Cn[t][0]<=M){let e=Cn.splice(t,1)[0];lu(e[1],e[2],e[3])}for(let t=qt.length-1;t>=0;t--){let e=qt[t];if(e.t+=n,e.stuck){e.t>e.stuck&&qt.splice(t,1);continue}if(e.x+=e.vx*n,e.z+=e.vz*n,e.vy-=9.8*n,e.y+=e.vy*n,e.t>=e.tt||e.y<k.y(e.x,e.z)){if(e.k>2){ru(e),qt.splice(t,1);continue}if(W&&N==="b"){e.stuck=e.t+16,e.y=k.y(e.x,e.z)+.16;continue}let i=null,s=1.05;if(Ne(e.x,e.z,1.4,r=>{if(r.r.side===e.side||r.dead)return;let o=S(r.x-e.x,r.z-e.z);o<s&&(s=o,i=r)}),i){let r=k.wood(i.x,i.z)?.45:k.cover(i.x,i.z)?.55:1;Math.random()<r&&(ln(i,cu[e.k||0]/i.r.T.arm*E(.6,1.3)*(e.side==="b"&&!W?[.75,.95,1.05,1.15][pt]:1),e.by,null),i.r.morale-=e.k?.9:.35,j("hit",i,e.k?.6:.35,e.k?.9:1.2,.12)),qt.splice(t,1)}else e.stuck=e.t+9,e.y=k.y(e.x,e.z)+.16,j("arrow",e,.3,E(.9,1.2),.15)}}}function xe(n){let t=0;for(let e of P)e.side===n&&!e.gone&&e.order!=="rout"&&(t+=e.men.length);return t}var on=n=>uo&&!In.some(t=>t.r.side===n&&t.kind==="king"&&!t.dead);function fu(){let n=xe("w"),t=xe("b"),e=on("w"),i=on("b");if(!(!e&&!i&&n>Fe.w*.12&&t>Fe.b*.12&&n&&t)){ne=e!==i?i?"w":"b":t<n?"w":"b",J="over";for(let s of P)if(s.side!==ne&&!s.gone&&s.men.length)s.order="rout",s.run=!0;else if(s.side===ne){s.order="hold",s.foe=null;for(let r of s.men)r.foe=null}Ah=1,j("yell2",{x:Ue.x,y:2,z:Ue.z},1,1),W&&N==="w"&&W.send({t:"end",won:ne,lost:Pn}),pu()}}var oo=n=>n.p===6?"King":wh(n).toLowerCase();function du(n){if(W&&N==="b")return"";let t=r=>P.filter(o=>o.side===r&&o.kills).sort((o,a)=>a.kills-o.kills)[0],e=t(N),i=t(n),s=[];return on(N)&&!on(n)?s.push("Your King fell, and the army lost heart."):on(n)&&!on(N)?s.push("Their King fell, and his army ran."):s.push(ne===N?"They lost too many men to go on.":"You lost too many men to go on."),e&&s.push(`Your ${oo(e)} did the most: ${e.kills} of theirs.`),i&&s.push(`Their ${oo(i)} hurt you the most: ${i.kills} of yours.`),s.join(" ")}function pu(){if(Mi)return;Su(!0);let n=fo(N),t=k;setTimeout(()=>{J==="over"&&k===t&&Th(ne===N,[Pn[N],Fe[N],Pn[n],Fe[n],du(n)])},4200)}function mu(){let n=()=>P.filter(c=>c.side==="b"&&G(c)),t=()=>P.filter(c=>c.side==="w"&&G(c)&&!c.hidden),e=[3.2,2,1.2,.8][pt],i=0,s=0,r=0,o=0,a=0,l=0,u=Math.random(),h=Math.random()<.5?-1:1;return c=>{if(i-=c,i>0)return;i=e;let f=n(),d=t();if(d.length&&(r=M),!f.length)return;let p=d.length?d.reduce((g,T)=>g+T.x,0)/d.length:0,x=d.length?d.reduce((g,T)=>g+T.z,0)/d.length:40,y=f.some(g=>g.type!=="bow"&&g.morale<g.T.mor*.85),m=f.some(g=>g.busy);!s&&(M>5-pt||m||y||d.length&&Math.min(...d.map(g=>Math.min(...f.map(T=>S(T.x-g.x,T.z-g.z)))))<34)&&(s=M);let v=f.filter(g=>g.type==="foot"&&!g.wait),w=d.length?Math.min(...d.map(g=>g.z)):40;s&&!o&&pt>0&&d.length&&(o=M,l=H(w-36,-ft+8,20));let b=v.filter(g=>g.z>l-7).length;o&&!a&&(b>=v.length*.8||M-o>13||v.some(g=>g.busy)||w-Math.max(...v.map(g=>g.z),-99)<24)&&(a=M);for(let g of f){if(g.busy&&g.type!=="horse")continue;let T=lt(g),C=T?S(T.x-g.x,T.z-g.z):99;if(g.hidden&&g.wait&&!(M-r>24)){(C<24||m&&(pt>0||C<46)||M-s>26&&s)&&(g.wait=!1,T&&et(g,T,!0));continue}if(T&&T.fled_&&M-T.fled_<5&&g.type==="foot"&&g.wary!==T.fled_&&(g.wary=T.fled_,Math.random()<[.05,.2,.35,.35][pt]&&(Yt(g),g.waitT=M+E(5,11))),!(M<(g.waitT||0)&&!g.busy&&C>9)){if(T&&T.order==="feint"&&g.order==="attack"&&g.foe===T&&Math.random()<[.05,.15,.3,.35][pt]){Yt(g);continue}if(g.C==="harch"&&g.ammo>0&&(s||M>10)){T&&!(g.order==="attack"&&g.foe&&G(g.foe))&&et(g,T,!0);continue}if(g.type==="bow"){C<14&&pt>0&&!g.siege?Q(g,g.x,g.z-18,!0,0):g.siege&&g.ammo<=0||(g.ammo<=0&&s?T&&et(g,T,!1):T&&C>g.T.range-7&&Q(g,g.x*.9+T.x*.1,Math.min(g.z+12,T.z-g.T.range+10),!1,0));continue}if(g.type==="horse"){if(g.order==="attack"&&g.foe&&G(g.foe)&&!(pt>1&&g.busy&&M-(g.chT||0)>9))continue;if(pt>1&&g.busy&&M-(g.chT||0)>9){g.chT=M+6,Q(g,g.x+(g.j%2?1:-1)*20,g.z-22,!0,0);continue}if(!s&&M<6)continue;if(pt>0&&o&&M-a<(a?5:1e9)&&!g.busy&&C>26){let z=g.j%2?1:-1,B=z*40,it=l-4;g.order!=="move"&&S(B-g.x,it-g.z)>6&&Q(g,B,it,!1,0);continue}if(g.order==="move"&&S(g.gx-g.x,g.gz-g.z)>6)continue;let R=g.j%2?1:-1;if(!g.went){g.went=1,Q(g,p+R*36,x-12,!1);continue}let L=d.filter(z=>z.form!=="square").sort((z,B)=>(z.siege?-44:z.type==="bow"?-30:z.busy?-20:0)+S(z.x-g.x,z.z-g.z)-((B.siege?-44:B.type==="bow"?-30:B.busy?-20:0)+S(B.x-g.x,B.z-g.z)))[0];L&&(g.chT=M,et(g,L,!0));continue}if(!d.length&&g.type!=="foot"){if(g.order==="hold"&&!g.hidden+1&&s&&(g.type==="horse"||M-r>14)){let R=[...k.woods,...k.tall].filter(z=>Math.abs(z.x)<vt-6),L=R[Math.random()*R.length|0];Q(g,L.x,L.z,!1)}continue}if(g.type==="guard"){if(m&&M-s>16&&T&&C<40)et(g,T,!1);else if(s&&C>32){let R=f.filter(L=>L.type==="foot");if(R.length){let L=R.reduce((B,it)=>B+it.z,0)/R.length,z=R.reduce((B,it)=>B+it.x,0)/R.length;S(z-g.x,L-16-g.z)>6&&Q(g,z,L-16,!1,0)}}continue}if(s){if(pt>0&&g.form==="line"&&d.some(R=>R.type==="horse"&&S(R.x-g.x,R.z-g.z)<24&&R.spd>5)){g.form="square",Yt(g),g.sqT=M;continue}if(g.form==="square")if(M-g.sqT>7)g.form="line";else continue;if(o&&!a&&C>22){g.order!=="move"&&g.z<l-5&&Q(g,g.x,l,!1,0);continue}if(o&&a&&T){if(g.order!=="attack"||!g.foe||!G(g.foe)){let R=d.slice().sort((L,z)=>Math.abs(L.x-g.x)*1.3+Math.abs(L.z-g.z)-Math.abs(z.x-g.x)*1.3-Math.abs(z.z-g.z))[0];et(g,R,!1)}continue}if(T&&C<30)g.order!=="attack"&&et(g,T,!1);else if(T){let R=d.slice().sort((L,z)=>Math.abs(L.x-g.x)*.8+Math.abs(L.z-g.z)-Math.abs(z.x-g.x)*.8-Math.abs(z.z-g.z))[0]||T;Q(g,g.x+(R.x-g.x)*.35,g.z+13,!1,0)}else if(g.order==="hold"){let R=[...k.woods,...k.tall].filter(z=>z.z>-20&&Math.abs(z.x)<vt-6),L=R[(g.i+(g.srch=(g.srch||0)+1))%R.length];Q(g,L.x,L.z,!1)}}}}}}var Fd=new Mt,Nd=_i();var Od=new li,Bd=new D,Hd=new Pt(_i(),2.2);var Vd=new D;var gu=[.66,.57,.42];var ge={};var Ps=n=>n&&n.n>=4?Math.round((n.w+1)/(n.n+2)*20)*5:null;var xu=()=>P.filter(n=>n.side===N&&G(n));var me=null;var Sn=!1;var ee=null;var ao=0;var ws=()=>J==="fight"&&Tn[N]<0&&xu().some(n=>n.rules.some(t=>t.when==="signal"&&!t.off));var wo={lure:["Lure them in","Our middle waits out in front, then runs. When they chase it onto the marked ground, give the signal. Both sides close on them."],hill:["Hold the high ground","Guns on top, foot in front. Let them climb and tire. On your signal, everyone goes down at them."],horns:["Hit both sides","The middle holds them. The horse goes wide round both ends and strikes from the side. On your signal, the middle goes in too."],hidden:["Hide in the trees","The horse waits in the woods where they cannot see it. On your signal, it comes out behind them and the middle goes in."],river:["Stop them at the river","They are slow in the water. We stand on the bank and shoot them there. On your signal, everyone goes in."],feint:["Pretend to run","The horse rides up, turns and runs. If they chase it, they end up in front of our guns."],hammer:["One heavy side","Almost everyone on the right. We break their left, then roll up the rest."],smash:["Straight through","Everyone at their middle, now. Quick and bloody. It suits the stronger army."]};var Ds=null,En=null;var yu=()=>{let n=Object.keys(wo).filter(t=>ge[t]);return n.length&&n.every(t=>Ps(ge[t])!==null)?n.sort((t,e)=>ge[e].w/ge[e].n-ge[t].w/ge[t].n)[0]:null};function vu(){if(J!=="plan"||Ds)return;let n=W?null:yu();for(let e of Y("bplans").children){let i=e.dataset.k,s=W||i==="own"&&!ee?null:Ps(ge[i==="own"?"own":i]),r=i===ee&&i!=="own"?Ps(ge.own):null;e.setAttribute("aria-pressed",ee===i),e.lastChild.textContent=W||i==="own"&&ee!=="own"?"":(r??s)===null?"...":(r??s)+"%",e.classList.toggle("top",i===n)}let t=W?"Pick a plan, or draw your own. We cannot see how they will stand, so I cannot give you odds.":ee&&ee!=="own"?wo[ee][1]:ee==="own"?"Your own plan, then. Put your finger on any of our men and draw where they go.":n?`I would ${_u[n]}. But you decide.`:"I am weighing up the plans. Pick one, or draw your own.";Y("bline").textContent!==t&&(Y("bline").textContent=t)}var _u={lure:"lure them in",hill:"hold the high ground",horns:"hit them on both sides",hidden:"hide the horse in the trees",river:"stop them at the river",feint:"pretend to run",hammer:"put everything on one side",smash:"go straight through them"},Mu={charge:"Charge",hold:"Hold",shoot:"Shoot",back:"Fall back",square:"Square",feint:"Fake retreat",hide:"Hide"},bu=n=>{let t=n.length===1?n[0]:null,e=n.every(s=>s.shoots&&!s.mt),i=[];return e&&i.push("shoot"),n.every(s=>s.siege)||i.push("charge"),e||i.push("hold"),t&&t.mt&&i.push("feint"),t&&t.T.forms.includes("square")&&t.type==="foot"&&i.push("square"),i.push("back"),i.slice(0,4)};var lo=n=>n.order==="rout"?"running away":n.busy?n.morale<40?"close to breaking":"in the fight":n.order==="attack"?"going in":n.way||n.order==="move"?"on the move":n.order==="feint"?"pretending to run":n.aim?"shooting":n.hidden?"hidden":n.form==="square"?"in a square":n.rules.some(t=>t.when==="signal"&&!t.off)&&J==="fight"?"waiting for your signal":n.shoots&&n.ammo<=0?"out of shots":"standing",co=n=>n.siege?"Reaches far. Helpless up close.":n.mt?"Fast. Ride round their side. Keep away from pikes.":n.type==="bow"?"Best from a distance.":n.type==="guard"?"If the King falls, the army loses heart.":(n.T.hz||1)>1.4?"Stops horse.":"Strong up close. Weak against horse.",wu=[["start","At once"],["near","When they come near"],["signal","On my signal"]],ho="",Ss=null;function Su(n){!Ss&&window.ResizeObserver&&(Ss=new ResizeObserver(()=>Y("fhud").style.setProperty("--fb",Y("bdock").offsetHeight+"px")),Ss.observe(Y("bdock")));let t=Y("bdock");if(!t)return;let e=J==="plan",i=Sh.filter(G),s=Rh[N]&&e?"wait":e?Ds?"talk":i.length?"unit":"plan":J==="fight"?i.length?"unit":"fight":"none",r=xe(N),o=xe(fo(N)),a=En&&performance.now()-En.t<4500&&G(En.r)?En:En=null,l=[s,e,r,o,i.map(f=>f.id+lo(f)+f.men.length+f.form+JSON.stringify(f.rules.map(d=>d.when))).join(),a&&a.r.id,ws(),Sn,Kr,me&&[!!me.foe,me.ord].join(),ee,ao>0,Eu(),M<22].join("|");if(!n&&l===ho)return;ho=l;let u=Y("fhud");if(u.dataset.phase=J,u.dataset.duel=W?1:0,u.dataset.pen=me?1:0,u.dataset.m=s,t.dataset.m=s,Y("bal").style.setProperty("--w",(r/Math.max(1,r+o)*100).toFixed(1)+"%"),Y("nw").textContent=r,Y("nb").textContent=o,Y("fpause").dataset.on=Kr?1:0,Y("asig").hidden=!ws(),s==="unit"){let f=i.length===1?i[0]:null;Y("bun").innerHTML=f?`<b>${f.nm}</b><span>${f.type==="foot"&&f.T.name!=="Foot"?f.T.name+", ":""}${f.men.length} men${e?"":", "+lo(f)}</span>`:`<b>${i.length} bodies of men</b><span>${i.reduce((p,x)=>p+x.men.length,0)} men together</span>`;let d=Y("bverbs");if(e){let p=f?f.rules[0]:i[0].rules[0];d.innerHTML=p&&p.do==="way"||p&&p.do==="attack"?wu.map(([x,y])=>`<button data-w="${x}" aria-pressed="${p.when===x}">${y}</button>`).join("")+'<button data-w="">No order</button>':`<p>${co(i[0])} Drag past the line to give an order.</p>`}else d.innerHTML=bu(i).map(p=>`<button data-v="${p}"${p==="square"&&f&&f.form==="square"?' aria-pressed="true"':""}>${p==="square"&&f&&f.form==="square"?"Break up":Mu[p]}</button>`).join("")}s==="plan"&&(vu(),Y("fgo").textContent="Begin"),s==="wait"&&(Y("bline").textContent="Waiting for your friend");let h=Y("btip"),c=a?`<b>Their ${Jr(a.r)}</b> ${a.r.type==="foot"?a.r.T.name+", ":""}${a.r.men.length} men. ${co(a.r)}`:me?me.foe?`Attack their ${Jr(me.foe)}`:(me.ord,""):J==="fight"&&s==="fight"&&ao<1&&!Sn&&M<22&&!ws()?"Put your finger on your men and draw where they go":"";h.innerHTML=c,h.hidden=!c,Y("ball").hidden=s!=="fight",Y("lead").setAttribute("aria-pressed",Sn),Y("lead").hidden=!!W,Y("lead").textContent=Sn?"He is leading. Take over":"General leads",Y("allat").hidden=Y("allho").hidden=Sn}var Eu=()=>document.body.dataset.gen!=="0";var Tu=["idle","walk","run","slash","attack2","impact","death","death2","death3","cheer","taunt","kneel","draw","aim","uidle","swalk","gsidle","gswalk","gsspin","gsattack","gsdeath","charge","rear","level","lwalk","thrust","chop","slant","ready","fire","load","throw","couch","shoot","rshoot"],Au=["hold","move","attack","feint","hide","rout"],Ru=["line","loose","square","wedge"],xi=n=>H(Math.round(n*280),-32767,32767);function Cu(){let n=new ArrayBuffer(4+P.length*12+In.length*8),t=new DataView(n);t.setFloat32(0,M);let e=4;for(let i of P)t.setInt16(e,xi(i.x)),t.setInt16(e+2,xi(i.z)),t.setInt16(e+4,Math.round(At(i.yaw)*1e4)),t.setUint8(e+6,Ru.indexOf(i.form)),t.setUint8(e+7,Au.indexOf(i.order)),t.setUint8(e+8,H(i.morale,0,255)),t.setUint8(e+9,(i.hidden?1:0)|(i.busy?2:0)|(i.cover?4:0)|(i.gone?8:0)),t.setUint8(e+10,H(i.spd*20,0,255)),e+=12;for(let i of In)t.setInt16(e,xi(i.x)),t.setInt16(e+2,xi(i.z)),t.setInt8(e+4,Math.round(At(i.yaw)/Math.PI*127)),t.setUint8(e+5,(s=>s&31|(s&32?128:0))(Math.max(0,Tu.indexOf(i.clip)))|(i.dead?32:0)|(i.out?64:0)),t.setUint8(e+6,Math.round(i.t*30)&255),t.setUint8(e+7,H(Math.round(i.w*100),0,255)),e+=8;return n}function Iu(n){let t=Math.min(1,n*9);for(let e of P)if(e.nx!==void 0){e.x+=(e.nx-e.x)*t,e.z+=(e.nz-e.z)*t,e.yaw+=At(e.nyaw-e.yaw)*t;for(let i of e.men)i.x+=(i.nx-i.x)*t,i.z+=(i.nz-i.z)*t,i.yaw+=At(i.nyaw-i.yaw)*t,i.y=k.y(i.x,i.z),i.t+=n*i.w,i.pt+=n,i.mix<1&&(i.mix=Math.min(1,i.mix+n/i.fade))}bo(n)}var So=null;onmessage=n=>{let t=n.data;if(t.g&&(So=t.g),!!t.d)try{let e=performance.now(),i=vo(t.d,So);postMessage({k:t.k,v:t.v,win:i.win,a:i.a,b:i.b,T:i.T,ms:performance.now()-e})}catch(e){postMessage({k:t.k,v:t.v,bad:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
