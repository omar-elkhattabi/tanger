(()=>{globalThis.document||={getElementById:()=>null,createElement:()=>({getContext:()=>null,style:{}}),createElementNS:()=>({style:{}}),querySelectorAll:()=>[],body:{dataset:{}},addEventListener(){},baseURI:""};globalThis.Image||=class{decode(){return Promise.resolve()}};globalThis.innerWidth||=400;globalThis.innerHeight||=800;globalThis.window||=globalThis;globalThis.localStorage||={getItem:()=>null,setItem(){}};var $i=0,Ao=1,en=2;var Vs=1;var Gs=100;var Ws=204,Xs=205;var qs=0,Ys=1,$s=2,ni=3,Zs=4,js=5,Js=6,Ks=7,Ro=0;var Qs="attached",Co="detached",Lr=300;var Zi=1e3,Un=1001,er=1002,ji=1003;var Io=1006;var Po=1008;var zo=1009;var ms=1015;var gs=1023;var ii=2300,Ji=2301,Ei=2302,tr=2400,nr=2401,ir=2402;var ko=0;var Dr="",Ee="srgb",Ur="srgb-linear",Fr="linear",Ki="srgb";var Lt=7680;var sr=519;var rr=35044;var Yt=2e3,Qi=2001,Zt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],or=1234567,Nr=Math.PI/180,Or=180/Math.PI;function Tt(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(le[n&255]+le[n>>8&255]+le[n>>16&255]+le[n>>24&255]+"-"+le[e&255]+le[e>>8&255]+"-"+le[e>>16&15|64]+le[e>>24&255]+"-"+le[t&63|128]+le[t>>8&255]+"-"+le[t>>16&255]+le[t>>24&255]+le[i&255]+le[i>>8&255]+le[i>>16&255]+le[i>>24&255]).toLowerCase()}function ge(n,e,t){return Math.max(e,Math.min(t,n))}function xs(n,e){return(n%e+e)%e}function Lo(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Do(n,e,t){return n!==e?(t-n)/(e-n):0}function pn(n,e,t){return(1-t)*n+t*e}function Uo(n,e,t,i){return pn(n,e,1-Math.exp(-t*i))}function Fo(n,e=1){return e-Math.abs(xs(n,e*2)-e)}function No(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Oo(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bo(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ho(n,e){return n+Math.random()*(e-n)}function Vo(n){return n*(.5-Math.random())}function Go(n){n!==void 0&&(or=n);let e=or+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wo(n){return n*Nr}function Xo(n){return n*Or}function qo(n){return(n&n-1)===0&&n!==0}function Yo(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zo(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+i)/2),c=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:Nr,RAD2DEG:Or,generateUUID:Tt,clamp:ge,euclideanModulo:xs,mapLinear:Lo,inverseLerp:Do,lerp:pn,damp:Uo,pingpong:Fo,smoothstep:No,smootherstep:Oo,randInt:Bo,randFloat:Ho,randFloatSpread:Vo,seededRandom:Go,degToRad:Wo,radToDeg:Xo,isPowerOfTwo:qo,ceilPowerOfTwo:Yo,floorPowerOfTwo:$o,setQuaternionFromProperEuler:Zo,normalize:me,denormalize:qt},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},O=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],y=s[3],m=s[6],v=s[1],M=s[4],w=s[7],g=s[2],T=s[5],C=s[8];return r[0]=o*x+a*v+l*g,r[3]=o*y+a*M+l*T,r[6]=o*m+a*w+l*C,r[1]=h*x+c*v+u*g,r[4]=h*y+c*M+u*T,r[7]=h*m+c*w+u*C,r[2]=d*x+f*v+p*g,r[5]=d*y+f*M+p*T,r[8]=d*m+f*w+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*h-c*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ti.makeScale(e,t)),this}rotate(e){return this.premultiply(Ti.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ti=new O;function jo(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var Ie={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ki&&(n.r=tt(n.r),n.g=tt(n.g),n.b=tt(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ki&&(n.r=$t(n.r),n.g=$t(n.g),n.b=$t(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dr?Fr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function tt(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $t(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr=[.64,.33,.3,.6,.15,.06],cr=[.2126,.7152,.0722],hr=[.3127,.329],ur=new O().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fr=new O().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie.define({[Ur]:{primaries:lr,whitePoint:hr,transfer:Fr,toXYZ:ur,fromXYZ:fr,luminanceCoefficients:cr,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:lr,whitePoint:hr,transfer:Ki,toXYZ:ur,fromXYZ:fr,luminanceCoefficients:cr,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var Dt,es=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dt===void 0&&(Dt=ar("canvas")),Dt.width=e.width,Dt.height=e.height;let i=Dt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Dt}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=tt(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tt(t[i]/255)*255):t[i]=tt(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jo=0,ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jo++}),this.uuid=Tt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ai(s[o].image)):r.push(Ai(s[o]))}else r=Ai(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ai(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?es.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ko=0,ut=class n extends Zt{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Un,s=Un,r=Io,o=Po,a=gs,l=zo,h=n.DEFAULT_ANISOTROPY,c=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ko++}),this.uuid=Tt(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new O,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ut.DEFAULT_IMAGE=null;ut.DEFAULT_MAPPING=Lr;ut.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],y=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+y)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,w=(f+1)/2,g=(m+1)/2,T=(c+d)/4,C=(u+x)/4,R=(p+y)/4;return M>w&&M>g?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=C/i):w>g?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=R/s):g<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(g),i=C/r,s=R/r),this.set(i,s,r,t),this}let v=Math.sqrt((y-p)*(y-p)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(u-x)/v,this.z=(d-c)/v,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var K=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==d||h!==f||c!==p){let y=1-a,m=l*d+h*f+c*p+u*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let g=Math.sqrt(M),T=Math.atan2(g,m*v);y=Math.sin(y*T)/g,a=Math.sin(a*T)/g}let w=a*v;if(l=l*y+d*w,h=h*y+f*w,c=c*y+p*w,u=u*y+x*w,y===1-a){let g=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=g,h*=g,c*=g,u*=g}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+c*u+l*f-h*d,e[t+1]=l*p+c*d+h*u-a*f,e[t+2]=h*p+c*f+a*d-l*u,e[t+3]=c*p-a*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ri.copy(this).projectOnVector(e),this.sub(Ri)}reflect(e){return this.sub(Ri.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ri=new _,dr=new K,ft=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ue.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ue.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ue.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ue):Ue.fromBufferAttribute(r,o),Ue.applyMatrix4(e.matrixWorld),this.expandByPoint(Ue);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fn.copy(i.boundingBox)),Fn.applyMatrix4(e.matrixWorld),this.union(Fn)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ue),Ue.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hn),Nn.subVectors(this.max,hn),Ut.subVectors(e.a,hn),Ft.subVectors(e.b,hn),Nt.subVectors(e.c,hn),rt.subVectors(Ft,Ut),ot.subVectors(Nt,Ft),xt.subVectors(Ut,Nt);let t=[0,-rt.z,rt.y,0,-ot.z,ot.y,0,-xt.z,xt.y,rt.z,0,-rt.x,ot.z,0,-ot.x,xt.z,0,-xt.x,-rt.y,rt.x,0,-ot.y,ot.x,0,-xt.y,xt.x,0];return!Ci(t,Ut,Ft,Nt,Nn)||(t=[1,0,0,0,1,0,0,0,1],!Ci(t,Ut,Ft,Nt,Nn))?!1:(On.crossVectors(rt,ot),t=[On.x,On.y,On.z],Ci(t,Ut,Ft,Nt,Nn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ue).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ue).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(je),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},je=[new _,new _,new _,new _,new _,new _,new _,new _],Ue=new _,Fn=new ft,Ut=new _,Ft=new _,Nt=new _,rt=new _,ot=new _,xt=new _,hn=new _,Nn=new _,On=new _,yt=new _;function Ci(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yt.fromArray(n,r);let a=s.x*Math.abs(yt.x)+s.y*Math.abs(yt.y)+s.z*Math.abs(yt.z),l=e.dot(yt),h=t.dot(yt),c=i.dot(yt);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Qo=new ft,un=new _,Ii=new _,Pe=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qo.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;un.subVectors(e,this.center);let t=un.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(un,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ii.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(un.copy(e.center).add(Ii)),this.expandByPoint(un.copy(e.center).sub(Ii))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Je=new _,Pi=new _,Bn=new _,at=new _,zi=new _,Hn=new _,ki=new _,mn=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Je)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Je.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Je.copy(this.origin).addScaledVector(this.direction,t),Je.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pi.copy(e).add(t).multiplyScalar(.5),Bn.copy(t).sub(e).normalize(),at.copy(this.origin).sub(Pi);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bn),a=at.dot(this.direction),l=-at.dot(Bn),h=at.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pi).addScaledVector(Bn,d),f}intersectSphere(e,t){Je.subVectors(e.center,this.origin);let i=Je.dot(this.direction),s=Je.dot(Je)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Je)!==null}intersectTriangle(e,t,i,s,r){zi.subVectors(t,e),Hn.subVectors(i,e),ki.crossVectors(zi,Hn);let o=this.direction.dot(ki),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;at.subVectors(this.origin,e);let l=a*this.direction.dot(Hn.crossVectors(at,Hn));if(l<0)return null;let h=a*this.direction.dot(zi.cross(at));if(h<0||l+h>o)return null;let c=-a*at.dot(ki);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},U=class n{constructor(e,t,i,s,r,o,a,l,h,c,u,d,f,p,x,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,u,d,f,p,x,y)}set(e,t,i,s,r,o,a,l,h,c,u,d,f,p,x,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ot.setFromMatrixColumn(e,0).length(),r=1/Ot.setFromMatrixColumn(e,1).length(),o=1/Ot.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*c,f=o*u,p=a*c,x=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+p*h,t[5]=d-x*h,t[9]=-a*l,t[2]=x-d*h,t[6]=p+f*h,t[10]=o*l}else if(e.order==="YXZ"){let d=l*c,f=l*u,p=h*c,x=h*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*c,f=l*u,p=h*c,x=h*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*c,t[9]=x-d*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*c,f=o*u,p=a*c,x=a*u;t[0]=l*c,t[4]=p*h-f,t[8]=d*h+x,t[1]=l*u,t[5]=x*h+d,t[9]=f*h-p,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*h,p=a*l,x=a*h;t[0]=l*c,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*h,p=a*l,x=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+x,t[5]=o*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ea,e,ta)}lookAt(e,t,i){let s=this.elements;return we.subVectors(e,t),we.lengthSq()===0&&(we.z=1),we.normalize(),lt.crossVectors(i,we),lt.lengthSq()===0&&(Math.abs(i.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),lt.crossVectors(i,we)),lt.normalize(),Vn.crossVectors(we,lt),s[0]=lt.x,s[4]=Vn.x,s[8]=we.x,s[1]=lt.y,s[5]=Vn.y,s[9]=we.y,s[2]=lt.z,s[6]=Vn.z,s[10]=we.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],y=i[10],m=i[14],v=i[3],M=i[7],w=i[11],g=i[15],T=s[0],C=s[4],R=s[8],D=s[12],k=s[1],G=s[5],ie=s[9],se=s[13],Ve=s[2],kt=s[6],gt=s[10],Pn=s[14],zn=s[3],kn=s[7],Ln=s[11],Dn=s[15];return r[0]=o*T+a*k+l*Ve+h*zn,r[4]=o*C+a*G+l*kt+h*kn,r[8]=o*R+a*ie+l*gt+h*Ln,r[12]=o*D+a*se+l*Pn+h*Dn,r[1]=c*T+u*k+d*Ve+f*zn,r[5]=c*C+u*G+d*kt+f*kn,r[9]=c*R+u*ie+d*gt+f*Ln,r[13]=c*D+u*se+d*Pn+f*Dn,r[2]=p*T+x*k+y*Ve+m*zn,r[6]=p*C+x*G+y*kt+m*kn,r[10]=p*R+x*ie+y*gt+m*Ln,r[14]=p*D+x*se+y*Pn+m*Dn,r[3]=v*T+M*k+w*Ve+g*zn,r[7]=v*C+M*G+w*kt+g*kn,r[11]=v*R+M*ie+w*gt+g*Ln,r[15]=v*D+M*se+w*Pn+g*Dn,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],y=e[11],m=e[15];return p*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+x*(+t*l*f-t*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+y*(+t*h*u-t*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+m*(-s*a*c-t*l*u+t*a*d+s*o*u-i*o*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],y=e[14],m=e[15],v=u*y*h-x*d*h+x*l*f-a*y*f-u*l*m+a*d*m,M=p*d*h-c*y*h-p*l*f+o*y*f+c*l*m-o*d*m,w=c*x*h-p*u*h+p*a*f-o*x*f-c*a*m+o*u*m,g=p*u*l-c*x*l-p*a*d+o*x*d+c*a*y-o*u*y,T=t*v+i*M+s*w+r*g;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=v*C,e[1]=(x*d*r-u*y*r-x*s*f+i*y*f+u*s*m-i*d*m)*C,e[2]=(a*y*r-x*l*r+x*s*h-i*y*h-a*s*m+i*l*m)*C,e[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*C,e[4]=M*C,e[5]=(c*y*r-p*d*r+p*s*f-t*y*f-c*s*m+t*d*m)*C,e[6]=(p*l*r-o*y*r-p*s*h+t*y*h+o*s*m-t*l*m)*C,e[7]=(o*d*r-c*l*r+c*s*h-t*d*h-o*s*f+t*l*f)*C,e[8]=w*C,e[9]=(p*u*r-c*x*r-p*i*f+t*x*f+c*i*m-t*u*m)*C,e[10]=(o*x*r-p*a*r+p*i*h-t*x*h-o*i*m+t*a*m)*C,e[11]=(c*a*r-o*u*r-c*i*h+t*u*h+o*i*f-t*a*f)*C,e[12]=g*C,e[13]=(c*x*s-p*u*s+p*i*d-t*x*d-c*i*y+t*u*y)*C,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*y-t*a*y)*C,e[15]=(o*u*s-c*a*s+c*i*l-t*u*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,x=o*c,y=o*u,m=a*u,v=l*h,M=l*c,w=l*u,g=i.x,T=i.y,C=i.z;return s[0]=(1-(x+m))*g,s[1]=(f+w)*g,s[2]=(p-M)*g,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(d+m))*T,s[6]=(y+v)*T,s[7]=0,s[8]=(p+M)*C,s[9]=(y-v)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ot.set(s[0],s[1],s[2]).length(),o=Ot.set(s[4],s[5],s[6]).length(),a=Ot.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fe.copy(this);let h=1/r,c=1/o,u=1/a;return Fe.elements[0]*=h,Fe.elements[1]*=h,Fe.elements[2]*=h,Fe.elements[4]*=c,Fe.elements[5]*=c,Fe.elements[6]*=c,Fe.elements[8]*=u,Fe.elements[9]*=u,Fe.elements[10]*=u,t.setFromRotationMatrix(Fe),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Yt){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,p;if(a===Yt)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Qi)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Yt){let l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(o-r),d=(t+e)*h,f=(i+s)*c,p,x;if(a===Yt)p=(o+r)*u,x=-2*u;else if(a===Qi)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ot=new _,Fe=new U,ea=new _(0,0,0),ta=new _(1,1,1),lt=new _,Vn=new _,we=new _,pr=new U,mr=new K,Te=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Te.DEFAULT_ORDER="XYZ";var si=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},na=0,gr=new _,Bt=new K,Ke=new U,Gn=new _,fn=new _,ia=new _,sa=new K,xr=new _(1,0,0),yr=new _(0,1,0),vr=new _(0,0,1),_r={type:"added"},ra={type:"removed"},Ht={type:"childadded",child:null},Li={type:"childremoved",child:null},Ae=class n extends Zt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=Tt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new _,t=new Te,i=new K,s=new _(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new U},normalMatrix:{value:new O}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bt.setFromAxisAngle(e,t),this.quaternion.multiply(Bt),this}rotateOnWorldAxis(e,t){return Bt.setFromAxisAngle(e,t),this.quaternion.premultiply(Bt),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(yr,e)}rotateZ(e){return this.rotateOnAxis(vr,e)}translateOnAxis(e,t){return gr.copy(e).applyQuaternion(this.quaternion),this.position.add(gr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(yr,e)}translateZ(e){return this.translateOnAxis(vr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ke.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gn.copy(e):Gn.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ke.lookAt(fn,Gn,this.up):Ke.lookAt(Gn,fn,this.up),this.quaternion.setFromRotationMatrix(Ke),s&&(Ke.extractRotation(s.matrixWorld),Bt.setFromRotationMatrix(Ke),this.quaternion.premultiply(Bt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_r),Ht.child=e,this.dispatchEvent(Ht),Ht.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ra),Li.child=e,this.dispatchEvent(Li),Li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ke.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ke.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ke),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_r),Ht.child=e,this.dispatchEvent(Ht),Ht.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,e,ia),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,sa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new _(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=new _,Qe=new _,Di=new _,et=new _,Vt=new _,Gt=new _,Mr=new _,Ui=new _,Fi=new _,Ni=new _,Oi=new xe,Bi=new xe,Hi=new xe,bt=class n{constructor(e=new _,t=new _,i=new _){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ne.subVectors(e,t),s.cross(Ne);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ne.subVectors(s,t),Qe.subVectors(i,t),Di.subVectors(e,t);let o=Ne.dot(Ne),a=Ne.dot(Qe),l=Ne.dot(Di),h=Qe.dot(Qe),c=Qe.dot(Di),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,et)===null?!1:et.x>=0&&et.y>=0&&et.x+et.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,et)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,et.x),l.addScaledVector(o,et.y),l.addScaledVector(a,et.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Oi.setScalar(0),Bi.setScalar(0),Hi.setScalar(0),Oi.fromBufferAttribute(e,t),Bi.fromBufferAttribute(e,i),Hi.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oi,r.x),o.addScaledVector(Bi,r.y),o.addScaledVector(Hi,r.z),o}static isFrontFacing(e,t,i,s){return Ne.subVectors(i,t),Qe.subVectors(e,t),Ne.cross(Qe).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ne.subVectors(this.c,this.b),Qe.subVectors(this.a,this.b),Ne.cross(Qe).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vt.subVectors(s,i),Gt.subVectors(r,i),Ui.subVectors(e,i);let l=Vt.dot(Ui),h=Gt.dot(Ui);if(l<=0&&h<=0)return t.copy(i);Fi.subVectors(e,s);let c=Vt.dot(Fi),u=Gt.dot(Fi);if(c>=0&&u<=c)return t.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(Vt,o);Ni.subVectors(e,r);let f=Vt.dot(Ni),p=Gt.dot(Ni);if(p>=0&&f<=p)return t.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(i).addScaledVector(Gt,a);let y=c*p-f*u;if(y<=0&&u-c>=0&&f-p>=0)return Mr.subVectors(r,s),a=(u-c)/(u-c+(f-p)),t.copy(s).addScaledVector(Mr,a);let m=1/(y+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(Vt,o).addScaledVector(Gt,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Br={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ct={h:0,s:0,l:0},Wn={h:0,s:0,l:0};function Vi(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Y=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ee){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ie.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ie.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ie.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ie.workingColorSpace){if(e=xs(e,1),t=ge(t,0,1),i=ge(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vi(o,r,e+1/3),this.g=Vi(o,r,e),this.b=Vi(o,r,e-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(e,t=Ee){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ee){let i=Br[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tt(e.r),this.g=tt(e.g),this.b=tt(e.b),this}copyLinearToSRGB(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ee){return Ie.fromWorkingColorSpace(ce.copy(this),e),Math.round(ge(ce.r*255,0,255))*65536+Math.round(ge(ce.g*255,0,255))*256+Math.round(ge(ce.b*255,0,255))}getHexString(e=Ee){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ie.workingColorSpace){Ie.fromWorkingColorSpace(ce.copy(this),t);let i=ce.r,s=ce.g,r=ce.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(ce.copy(this),t),e.r=ce.r,e.g=ce.g,e.b=ce.b,e}getStyle(e=Ee){Ie.fromWorkingColorSpace(ce.copy(this),e);let t=ce.r,i=ce.g,s=ce.b;return e!==Ee?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ct),this.setHSL(ct.h+e,ct.s+t,ct.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ct),e.getHSL(Wn);let i=pn(ct.h,Wn.h,t),s=pn(ct.s,Wn.s,t),r=pn(ct.l,Wn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ce=new Y;Y.NAMES=Br;var oa=0,ri=class extends Zt{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=Tt(),this.name="",this.blending=Vs,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ws,this.blendDst=Xs,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lt,this.stencilZFail=Lt,this.stencilZPass=Lt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ws&&(i.blendSrc=this.blendSrc),this.blendDst!==Xs&&(i.blendDst=this.blendDst),this.blendEquation!==Gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ni&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lt&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lt&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lt&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends ri{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var te=new _,Xn=new oe,Ge=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rr,this.updateRanges=[],this.gpuType=ms,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)te.fromBufferAttribute(this,t),te.applyMatrix3(e),this.setXYZ(t,te.x,te.y,te.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)te.fromBufferAttribute(this,t),te.applyMatrix4(e),this.setXYZ(t,te.x,te.y,te.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)te.fromBufferAttribute(this,t),te.applyNormalMatrix(e),this.setXYZ(t,te.x,te.y,te.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)te.fromBufferAttribute(this,t),te.transformDirection(e),this.setXYZ(t,te.x,te.y,te.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=me(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=me(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=me(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=me(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=me(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=me(t,this.array),i=me(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=me(t,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=me(t,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rr&&(e.usage=this.usage),e}};var ns=class extends Ge{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var is=class extends Ge{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var oi=class extends Ge{constructor(e,t,i){super(new Float32Array(e),t,i)}},aa=0,Ce=new U,Gi=new Ae,Wt=new _,Se=new ft,dn=new ft,re=new _,jt=class n extends Zt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=Tt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jo(e)?is:ns)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new O().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ce.makeRotationFromQuaternion(e),this.applyMatrix4(Ce),this}rotateX(e){return Ce.makeRotationX(e),this.applyMatrix4(Ce),this}rotateY(e){return Ce.makeRotationY(e),this.applyMatrix4(Ce),this}rotateZ(e){return Ce.makeRotationZ(e),this.applyMatrix4(Ce),this}translate(e,t,i){return Ce.makeTranslation(e,t,i),this.applyMatrix4(Ce),this}scale(e,t,i){return Ce.makeScale(e,t,i),this.applyMatrix4(Ce),this}lookAt(e){return Gi.lookAt(e),Gi.updateMatrix(),this.applyMatrix4(Gi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wt).negate(),this.translate(Wt.x,Wt.y,Wt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oi(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Se.setFromBufferAttribute(r),this.morphTargetsRelative?(re.addVectors(this.boundingBox.min,Se.min),this.boundingBox.expandByPoint(re),re.addVectors(this.boundingBox.max,Se.max),this.boundingBox.expandByPoint(re)):(this.boundingBox.expandByPoint(Se.min),this.boundingBox.expandByPoint(Se.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let i=this.boundingSphere.center;if(Se.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(re.addVectors(Se.min,dn.min),Se.expandByPoint(re),re.addVectors(Se.max,dn.max),Se.expandByPoint(re)):(Se.expandByPoint(dn.min),Se.expandByPoint(dn.max))}Se.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)re.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(re));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)re.fromBufferAttribute(a,h),l&&(Wt.fromBufferAttribute(e,h),re.add(Wt)),s=Math.max(s,i.distanceToSquared(re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new _,l[R]=new _;let h=new _,c=new _,u=new _,d=new oe,f=new oe,p=new oe,x=new _,y=new _;function m(R,D,k){h.fromBufferAttribute(i,R),c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,k),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,k),c.sub(h),u.sub(h),f.sub(d),p.sub(d);let G=1/(f.x*p.y-p.x*f.y);isFinite(G)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(G),y.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(G),a[R].add(x),a[D].add(x),a[k].add(x),l[R].add(y),l[D].add(y),l[k].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,D=v.length;R<D;++R){let k=v[R],G=k.start,ie=k.count;for(let se=G,Ve=G+ie;se<Ve;se+=3)m(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let M=new _,w=new _,g=new _,T=new _;function C(R){g.fromBufferAttribute(s,R),T.copy(g);let D=a[R];M.copy(D),M.sub(g.multiplyScalar(g.dot(D))).normalize(),w.crossVectors(T,D);let G=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,G)}for(let R=0,D=v.length;R<D;++R){let k=v[R],G=k.start,ie=k.count;for(let se=G,Ve=G+ie;se<Ve;se+=3)C(e.getX(se+0)),C(e.getX(se+1)),C(e.getX(se+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new _,r=new _,o=new _,a=new _,l=new _,h=new _,c=new _,u=new _;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,y),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)re.fromBufferAttribute(e,t),re.normalize(),e.setXYZ(t,re.x,re.y,re.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let m=0;m<c;m++)d[p++]=h[f++]}return new Ge(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=new U,vt=new mn,qn=new Pe,wr=new _,Yn=new _,$n=new _,Zn=new _,Wi=new _,jn=new _,Sr=new _,Jn=new _,wt=class extends Ae{constructor(e=new jt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jn.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Wi.fromBufferAttribute(u,e),o?jn.addScaledVector(Wi,c):jn.addScaledVector(Wi.sub(t),c))}t.add(jn)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qn.copy(i.boundingSphere),qn.applyMatrix4(r),vt.copy(e.ray).recast(e.near),!(qn.containsPoint(vt.origin)===!1&&(vt.intersectSphere(qn,wr)===null||vt.origin.distanceToSquared(wr)>(e.far-e.near)**2))&&(br.copy(r).invert(),vt.copy(e.ray).applyMatrix4(br),!(i.boundingBox!==null&&vt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vt)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let y=d[p],m=o[y.materialIndex],v=Math.max(y.start,f.start),M=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let w=v,g=M;w<g;w+=3){let T=a.getX(w),C=a.getX(w+1),R=a.getX(w+2);s=Kn(this,m,e,i,h,c,u,T,C,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let y=p,m=x;y<m;y+=3){let v=a.getX(y),M=a.getX(y+1),w=a.getX(y+2);s=Kn(this,o,e,i,h,c,u,v,M,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let y=d[p],m=o[y.materialIndex],v=Math.max(y.start,f.start),M=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let w=v,g=M;w<g;w+=3){let T=w,C=w+1,R=w+2;s=Kn(this,m,e,i,h,c,u,T,C,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let y=p,m=x;y<m;y+=3){let v=y,M=y+1,w=y+2;s=Kn(this,o,e,i,h,c,u,v,M,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function la(n,e,t,i,s,r,o,a){let l;if(e.side===Ao?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===$i,a),l===null)return null;Jn.copy(a),Jn.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Jn);return h<t.near||h>t.far?null:{distance:h,point:Jn.clone(),object:n}}function Kn(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,Yn),n.getVertexPosition(l,$n),n.getVertexPosition(h,Zn);let c=la(n,e,t,i,Yn,$n,Zn,Sr);if(c){let u=new _;bt.getBarycoord(Sr,Yn,$n,Zn,u),s&&(c.uv=bt.getInterpolatedAttribute(s,a,l,h,u,new oe)),r&&(c.uv1=bt.getInterpolatedAttribute(r,a,l,h,u,new oe)),o&&(c.normal=bt.getInterpolatedAttribute(o,a,l,h,u,new _),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new _,materialIndex:0};bt.getNormal(Yn,$n,Zn,d.normal),c.face=d,c.barycoord=u}return c}function ca(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Me(n){let e={};for(let t=0;t<n.length;t++){let i=ca(n[t]);for(let s in i)e[s]=i[s]}return e}var Xi=new _,ha=new _,ua=new O,ht=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xi.subVectors(i,t).cross(ha.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xi),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ua.getNormalMatrix(e),s=this.coplanarPoint(Xi).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_t=new Pe,Qn=new _,ai=class{constructor(e=new ht,t=new ht,i=new ht,s=new ht,r=new ht,o=new ht){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yt){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],y=s[11],m=s[12],v=s[13],M=s[14],w=s[15];if(i[0].setComponents(l-r,d-h,y-f,w-m).normalize(),i[1].setComponents(l+r,d+h,y+f,w+m).normalize(),i[2].setComponents(l+o,d+c,y+p,w+v).normalize(),i[3].setComponents(l-o,d-c,y-p,w-v).normalize(),i[4].setComponents(l-a,d-u,y-x,w-M).normalize(),t===Yt)i[5].setComponents(l+a,d+u,y+x,w+M).normalize();else if(t===Qi)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_t.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_t.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_t)}intersectsSprite(e){return _t.center.set(0,0,0),_t.radius=.7071067811865476,_t.applyMatrix4(e.matrixWorld),this.intersectsSphere(_t)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qn.x=s.normal.x>0?e.max.x:e.min.x,Qn.y=s.normal.y>0?e.max.y:e.min.y,Qn.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,da=`#ifdef USE_ALPHAHASH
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
#endif`,pa=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ma=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ga=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ya=`#ifdef USE_AOMAP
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
#endif`,va=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_a=`#ifdef USE_BATCHING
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
#endif`,Ma=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ba=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sa=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ea=`#ifdef USE_IRIDESCENCE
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
#endif`,Ta=`#ifdef USE_BUMPMAP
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
#endif`,Aa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ra=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ca=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ia=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pa=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,za=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ka=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,La=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Da=`#define PI 3.141592653589793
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
} // validated`,Ua=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fa=`vec3 transformedNormal = objectNormal;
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
#endif`,Na=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oa=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ba=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ha=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Va="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ga=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wa=`#ifdef USE_ENVMAP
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
#endif`,Xa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qa=`#ifdef USE_ENVMAP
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
#endif`,Ya=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$a=`#ifdef USE_ENVMAP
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
#endif`,Za=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ja=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ja=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ka=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qa=`#ifdef USE_GRADIENTMAP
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
}`,el=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,il=`uniform bool receiveShadow;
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
#endif`,sl=`#ifdef USE_ENVMAP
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
#endif`,rl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,al=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cl=`PhysicalMaterial material;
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
#endif`,hl=`struct PhysicalMaterial {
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
}`,ul=`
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
#endif`,fl=`#if defined( RE_IndirectDiffuse )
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
#endif`,dl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ml=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_l=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ml=`#if defined( USE_POINTS_UV )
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
#endif`,bl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,El=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Al=`#ifdef USE_MORPHTARGETS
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
#endif`,Rl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Il=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ll=`#ifdef USE_NORMALMAP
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
#endif`,Dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ul=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ol=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ql=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jl=`float getShadowMask() {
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
}`,Jl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kl=`#ifdef USE_SKINNING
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
#endif`,Ql=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ec=`#ifdef USE_SKINNING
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
#endif`,tc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ic=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rc=`#ifdef USE_TRANSMISSION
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
#endif`,oc=`#ifdef USE_TRANSMISSION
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
#endif`,ac=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fc=`uniform sampler2D t2D;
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
}`,dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xc=`#include <common>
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
}`,yc=`#if DEPTH_PACKING == 3200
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
}`,vc=`#define DISTANCE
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
}`,_c=`#define DISTANCE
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
}`,Mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wc=`uniform float scale;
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
}`,Sc=`uniform vec3 diffuse;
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
}`,Ec=`#include <common>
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
}`,Tc=`uniform vec3 diffuse;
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
}`,Ac=`#define LAMBERT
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
}`,Rc=`#define LAMBERT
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
}`,Cc=`#define MATCAP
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
}`,Ic=`#define MATCAP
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
}`,Pc=`#define NORMAL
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
}`,zc=`#define NORMAL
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
}`,kc=`#define PHONG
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
}`,Lc=`#define PHONG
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
}`,Dc=`#define STANDARD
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
}`,Uc=`#define STANDARD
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
}`,Fc=`#define TOON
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
}`,Nc=`#define TOON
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
}`,Oc=`uniform float size;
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
}`,Bc=`uniform vec3 diffuse;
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
}`,Hc=`#include <common>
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
}`,Vc=`uniform vec3 color;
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
}`,Gc=`uniform float rotation;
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
}`,Wc=`uniform vec3 diffuse;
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
}`,N={alphahash_fragment:fa,alphahash_pars_fragment:da,alphamap_fragment:pa,alphamap_pars_fragment:ma,alphatest_fragment:ga,alphatest_pars_fragment:xa,aomap_fragment:ya,aomap_pars_fragment:va,batching_pars_vertex:_a,batching_vertex:Ma,begin_vertex:ba,beginnormal_vertex:wa,bsdfs:Sa,iridescence_fragment:Ea,bumpmap_pars_fragment:Ta,clipping_planes_fragment:Aa,clipping_planes_pars_fragment:Ra,clipping_planes_pars_vertex:Ca,clipping_planes_vertex:Ia,color_fragment:Pa,color_pars_fragment:za,color_pars_vertex:ka,color_vertex:La,common:Da,cube_uv_reflection_fragment:Ua,defaultnormal_vertex:Fa,displacementmap_pars_vertex:Na,displacementmap_vertex:Oa,emissivemap_fragment:Ba,emissivemap_pars_fragment:Ha,colorspace_fragment:Va,colorspace_pars_fragment:Ga,envmap_fragment:Wa,envmap_common_pars_fragment:Xa,envmap_pars_fragment:qa,envmap_pars_vertex:Ya,envmap_physical_pars_fragment:sl,envmap_vertex:$a,fog_vertex:Za,fog_pars_vertex:ja,fog_fragment:Ja,fog_pars_fragment:Ka,gradientmap_pars_fragment:Qa,lightmap_pars_fragment:el,lights_lambert_fragment:tl,lights_lambert_pars_fragment:nl,lights_pars_begin:il,lights_toon_fragment:rl,lights_toon_pars_fragment:ol,lights_phong_fragment:al,lights_phong_pars_fragment:ll,lights_physical_fragment:cl,lights_physical_pars_fragment:hl,lights_fragment_begin:ul,lights_fragment_maps:fl,lights_fragment_end:dl,logdepthbuf_fragment:pl,logdepthbuf_pars_fragment:ml,logdepthbuf_pars_vertex:gl,logdepthbuf_vertex:xl,map_fragment:yl,map_pars_fragment:vl,map_particle_fragment:_l,map_particle_pars_fragment:Ml,metalnessmap_fragment:bl,metalnessmap_pars_fragment:wl,morphinstance_vertex:Sl,morphcolor_vertex:El,morphnormal_vertex:Tl,morphtarget_pars_vertex:Al,morphtarget_vertex:Rl,normal_fragment_begin:Cl,normal_fragment_maps:Il,normal_pars_fragment:Pl,normal_pars_vertex:zl,normal_vertex:kl,normalmap_pars_fragment:Ll,clearcoat_normal_fragment_begin:Dl,clearcoat_normal_fragment_maps:Ul,clearcoat_pars_fragment:Fl,iridescence_pars_fragment:Nl,opaque_fragment:Ol,packing:Bl,premultiplied_alpha_fragment:Hl,project_vertex:Vl,dithering_fragment:Gl,dithering_pars_fragment:Wl,roughnessmap_fragment:Xl,roughnessmap_pars_fragment:ql,shadowmap_pars_fragment:Yl,shadowmap_pars_vertex:$l,shadowmap_vertex:Zl,shadowmask_pars_fragment:jl,skinbase_vertex:Jl,skinning_pars_vertex:Kl,skinning_vertex:Ql,skinnormal_vertex:ec,specularmap_fragment:tc,specularmap_pars_fragment:nc,tonemapping_fragment:ic,tonemapping_pars_fragment:sc,transmission_fragment:rc,transmission_pars_fragment:oc,uv_pars_fragment:ac,uv_pars_vertex:lc,uv_vertex:cc,worldpos_vertex:hc,background_vert:uc,background_frag:fc,backgroundCube_vert:dc,backgroundCube_frag:pc,cube_vert:mc,cube_frag:gc,depth_vert:xc,depth_frag:yc,distanceRGBA_vert:vc,distanceRGBA_frag:_c,equirect_vert:Mc,equirect_frag:bc,linedashed_vert:wc,linedashed_frag:Sc,meshbasic_vert:Ec,meshbasic_frag:Tc,meshlambert_vert:Ac,meshlambert_frag:Rc,meshmatcap_vert:Cc,meshmatcap_frag:Ic,meshnormal_vert:Pc,meshnormal_frag:zc,meshphong_vert:kc,meshphong_frag:Lc,meshphysical_vert:Dc,meshphysical_frag:Uc,meshtoon_vert:Fc,meshtoon_frag:Nc,points_vert:Oc,points_frag:Bc,shadow_vert:Hc,shadow_frag:Vc,sprite_vert:Gc,sprite_frag:Wc},A={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new O}},envmap:{envMap:{value:null},envMapRotation:{value:new O},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new O}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new O}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new O},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new O},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new O},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new O}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new O}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new O}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0},uvTransform:{value:new O}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}}},Er={basic:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.fog]),vertexShader:N.meshbasic_vert,fragmentShader:N.meshbasic_frag},lambert:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new Y(0)}}]),vertexShader:N.meshlambert_vert,fragmentShader:N.meshlambert_frag},phong:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30}}]),vertexShader:N.meshphong_vert,fragmentShader:N.meshphong_frag},standard:{uniforms:Me([A.common,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.roughnessmap,A.metalnessmap,A.fog,A.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:N.meshphysical_vert,fragmentShader:N.meshphysical_frag},toon:{uniforms:Me([A.common,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.gradientmap,A.fog,A.lights,{emissive:{value:new Y(0)}}]),vertexShader:N.meshtoon_vert,fragmentShader:N.meshtoon_frag},matcap:{uniforms:Me([A.common,A.bumpmap,A.normalmap,A.displacementmap,A.fog,{matcap:{value:null}}]),vertexShader:N.meshmatcap_vert,fragmentShader:N.meshmatcap_frag},points:{uniforms:Me([A.points,A.fog]),vertexShader:N.points_vert,fragmentShader:N.points_frag},dashed:{uniforms:Me([A.common,A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:N.linedashed_vert,fragmentShader:N.linedashed_frag},depth:{uniforms:Me([A.common,A.displacementmap]),vertexShader:N.depth_vert,fragmentShader:N.depth_frag},normal:{uniforms:Me([A.common,A.bumpmap,A.normalmap,A.displacementmap,{opacity:{value:1}}]),vertexShader:N.meshnormal_vert,fragmentShader:N.meshnormal_frag},sprite:{uniforms:Me([A.sprite,A.fog]),vertexShader:N.sprite_vert,fragmentShader:N.sprite_frag},background:{uniforms:{uvTransform:{value:new O},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:N.background_vert,fragmentShader:N.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new O}},vertexShader:N.backgroundCube_vert,fragmentShader:N.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:N.cube_vert,fragmentShader:N.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:N.equirect_vert,fragmentShader:N.equirect_frag},distanceRGBA:{uniforms:Me([A.common,A.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:N.distanceRGBA_vert,fragmentShader:N.distanceRGBA_frag},shadow:{uniforms:Me([A.lights,A.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:N.shadow_vert,fragmentShader:N.shadow_frag}};Er.physical={uniforms:Me([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new O},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new O},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new O},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new O},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new O},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new O},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new O},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new O},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new O},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new O},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new O},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new O}}]),vertexShader:N.meshphysical_vert,fragmentShader:N.meshphysical_frag};var Mt=(1+Math.sqrt(5))/2,Xt=1/Mt,Ou=[new _(-Mt,Xt,0),new _(Mt,Xt,0),new _(-Xt,0,Mt),new _(Xt,0,Mt),new _(0,Mt,-Xt),new _(0,Mt,Xt),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];var Bu=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);var Gu={[qs]:Ys,[$s]:Js,[Zs]:Ks,[ni]:js,[Ys]:qs,[Js]:$s,[Ks]:Zs,[js]:ni};var nt=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Tr=new _,Ar=new xe,Rr=new xe,Xc=new _,Cr=new U,ei=new _,qi=new Pe,Ir=new U,Yi=new mn,xn=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qs,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ei),this.boundingBox.expandByPoint(ei)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pe),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ei),this.boundingSphere.expandByPoint(ei)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(s),e.ray.intersectsSphere(qi)!==!1&&(Ir.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Ir),!(this.boundingBox!==null&&Yi.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xe,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Co?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ar.fromBufferAttribute(s.attributes.skinIndex,e),Rr.fromBufferAttribute(s.attributes.skinWeight,e),Tr.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Rr.getComponent(r);if(o!==0){let a=Ar.getComponent(r);Cr.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Xc.copy(Tr).applyMatrix4(Cr),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Jt=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},li=class extends ut{constructor(e=null,t=1,i=1,s,r,o,a,l,h=ji,c=ji,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pr=new U,qc=new U,yn=class n{constructor(e=[],t=[]){this.uuid=Tt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new U;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qc;Pr.multiplyMatrices(a,t[r]),Pr.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new li(t,e,e,gs,ms);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jt),this.bones.push(o),this.boneInverses.push(new U().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var Kt=class extends ri{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ti(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yc(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qt=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ss=class extends Qt{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-i;break;case ir:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*i-t;break;case ir:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,y=x*p,m=-d*y+2*d*x-d*p,v=(1+d)*y+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*y+(1.5+f)*x+.5*p,w=f*y-f*x;for(let g=0;g!==a;++g)r[g]=m*o[c+g]+v*o[h+g]+M*o[l+g]+w*o[u+g];return r}},rs=class extends Qt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},os=class extends Qt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oe=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ti(t,this.TimeBufferType),this.values=ti(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ti(e.times,Array),values:ti(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ss(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ii:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case Ei:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ii;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return Ei}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Yc(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ei,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Oe.prototype.TimeBufferType=Float32Array;Oe.prototype.ValueBufferType=Float32Array;Oe.prototype.DefaultInterpolation=Ji;var St=class extends Oe{constructor(e,t,i){super(e,t,i)}};St.prototype.ValueTypeName="bool";St.prototype.ValueBufferType=Array;St.prototype.DefaultInterpolation=ii;St.prototype.InterpolantFactoryMethodLinear=void 0;St.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Oe{};as.prototype.ValueTypeName="color";var ls=class extends Oe{};ls.prototype.ValueTypeName="number";var cs=class extends Qt{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)K.slerpFlat(r,0,o,h-a,o,h,l);return r}},ci=class extends Oe{InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Et=class extends Oe{constructor(e,t,i){super(e,t,i)}};Et.prototype.ValueTypeName="string";Et.prototype.ValueBufferType=Array;Et.prototype.DefaultInterpolation=ii;Et.prototype.InterpolantFactoryMethodLinear=void 0;Et.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Oe{};hs.prototype.ValueTypeName="vector";var us=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},$c=new us,fs=class{constructor(e){this.manager=e!==void 0?e:$c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys="\\[\\]\\.:\\/",Zc=new RegExp("["+ys+"]","g"),vs="[^"+ys+"]",jc="[^"+ys.replace("\\.","")+"]",Jc=/((?:WC+[\/:])*)/.source.replace("WC",vs),Kc=/(WCOD+)?/.source.replace("WCOD",jc),Qc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vs),eh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vs),th=new RegExp("^"+Jc+Kc+Qc+eh+"$"),nh=["material","materials","bones","map"],ds=class{constructor(e,t,i){let s=i||Z.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Z=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zc,"")}static parseTrackName(e){let t=th.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nh.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Z.Composite=ds;Z.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Z.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Z.prototype.GetterByBindingType=[Z.prototype._getValue_direct,Z.prototype._getValue_array,Z.prototype._getValue_arrayElement,Z.prototype._getValue_toArray];Z.prototype.SetterByBindingTypeAndVersioning=[[Z.prototype._setValue_direct,Z.prototype._setValue_direct_setNeedsUpdate,Z.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_array,Z.prototype._setValue_array_setNeedsUpdate,Z.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_arrayElement,Z.prototype._setValue_arrayElement_setNeedsUpdate,Z.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_fromArray,Z.prototype._setValue_fromArray_setNeedsUpdate,Z.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wu=new Float32Array(1);var zr=new U,hi=class{constructor(e,t,i=0,s=1/0){this.ray=new mn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new si,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zr.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zr),this}intersectObject(e,t=!0,i=[]){return ps(e,this,i,t),i.sort(kr),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ps(e[s],this,i,t);return i.sort(kr),i}};function kr(n,e){return n.distance-e.distance}function ps(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ps(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ze={models:null,scen:null,clips:null,tex:{},mats:{},nat:{}},dt=(n=0,e=0,t=0)=>new _(n,e,t),bn={time:{value:0},wind:{value:new _(.8,0,.5)}};var _s="vec3 fogTone(vec3 d){vec3 n=normalize(d);float s=max(dot(n,normalize(vec3(.30,.10,-.95))),0.);return mix(vec3(.40,.41,.41),vec3(.86,.72,.52),pow(s,2.)*.8)+vec3(.02,.03,.04)*smoothstep(-.1,.3,n.y);}";N.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;N.fog_vertex=`#ifdef USE_FOG
{vec4 fp=vec4(transformed,1.);
#ifdef USE_INSTANCING
fp=instanceMatrix*fp;
#endif
vFogP=(modelMatrix*fp).xyz;}
#endif`;N.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;`+_s+`
#endif`;N.fog_fragment=`#ifdef USE_FOG
{vec3 fd=vFogP-cameraPosition;float fl=length(fd),fh=exp(-max(vFogP.y,0.)*.16);float fa=1.-exp(-fogDensity*fogDensity*fl*fl);float gm=smoothstep(40.,210.,length(vFogP.xz))*fh*.62*clamp(fogDensity/.0036,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTone(fd),clamp(max(fa,gm),0.,1.));}
#endif`;var rh=[0,`{vec3 t=diffuseColor.rgb,k=vColor.rgb*vColor.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,mix(.60,1.,vColor.a))*mix(.86,1.,vColor.a);float au=smoothstep(.28,.46,t.r-t.b)*smoothstep(.10,.20,t.g),me=vColor.a,w=bn(vRest*5.)*.6+bn(vRest*19.)*.4,l=dot(k,vec3(.3,.59,.11));vec3 c=t*k*1.12;c=mix(c,c*vec3(.62,.60,.66)+vec3(.004),uDark);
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
vec2 b=vec2(abs(vRest.z+.09)-.36,.92-vRest.y);float e=max(b.x,b.y);if(e<0.&&abs(vRest.x)>.02){float bd=step(-.05,e)*step(e,-.02),wv=bn(vRest*vec3(90.,90.,90.));vec3 k=uBlk.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,.7)*(.45+.6*wv);float sd=step(abs(vRest.z+.07),.25)*step(1.16,vRest.y);k=mix(k,vec3(.075,.040,.022)*(.6+.8*bn(vRest*22.)),sd);c=mix(k,vec3(.24,.16,.06),bd*(1.-sd));sR=.85-.3*sd;}else c*=mix(.5,1.,smoothstep(0.,.05,e));diffuseColor.rgb=c;}`];function ui(n){n.userData.burn=n.userData.burn&&n.userData.fresh?n.userData.burn:{value:0};let e=n.userData.dark,t=n.userData.stone,i=n.userData.nat||0;return n.onBeforeCompile=s=>{s.uniforms.uBurn=n.userData.burn,s.uniforms.uVein={value:e?ze.tex.m2_d:ze.tex.m1_d},s.uniforms.uDark={value:e?1:0},s.uniforms.uBlk={value:n.userData.blk||new xe},s.uniforms.uTeam={value:n.userData.team||new xe(0,0,0,0)},s.uniforms.uCap={value:n.userData.cap||new Y(1,1,1)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform float uBurn,uDark; uniform vec3 uCap; uniform vec4 uBlk,uTeam; uniform sampler2D uVein; float sM,sR,sA;
float bh(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float bE=0.;if(uBurn>0.){float q=bn(vRest*7.)*.6+bn(vRest*21.)*.4;float k=uBurn*1.25-q;if(k>.12)discard;bE=smoothstep(-.10,.12,k);}`).replace("#include <color_fragment>",i?rh[i]:t?`{vec3 t=diffuseColor.rgb;float au=smoothstep(.09,.24,t.r-t.b),st=smoothstep(.05,.13,t.b-t.r);float cv=clamp(dot(t,vec3(.333)),0.,1.);vec2 uv=vRest.xy*.62+vRest.zx*vec2(.37,.29);vec3 vn=texture2D(uVein,uv).rgb;
vec3 ms=uDark>.5?(vn*vec3(1.0,.90,.82)*1.1+vec3(.019,.018,.020)):(pow(vn,vec3(2.0))*vec3(1.28,1.20,1.06));ms*=uDark>.5?vec3(mix(.35,1.,smoothstep(.16,.72,cv))):mix(vec3(.50,.44,.38),vec3(1.),smoothstep(.12,.66,cv));
vec3 gd=mix(vec3(.86,.60,.30),vec3(.70,.46,.22),uDark)*(.45+.65*cv),sl=mix(vec3(.62,.62,.62),vec3(.20,.20,.21),uDark)*(.35+.9*cv);
diffuseColor.rgb=mix(mix(ms,gd,au),sl,st);sM=max(au,st);sR=mix(mix(.40,.20,uDark)+.22*(bn(vRest*9.)-.4),.27+.16*bn(vRest*30.),sM);if(uBlk.a>1.5){float ey=smoothstep(.035,.15,cv);diffuseColor.rgb*=mix(.07,1.,ey);sR=mix(.10,sR,ey);}}`:`sM=0.;sR=roughness;
#include <color_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(sR,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(sM,metalness);").replace("#include <aomap_fragment>",i===5?"{float k=sA*sA*(3.-2.*sA);reflectedLight.indirectDiffuse*=mix(.34,1.15,k);reflectedLight.indirectSpecular*=mix(.10,1.,k);reflectedLight.directDiffuse*=mix(.45,1.,k);reflectedLight.directSpecular*=mix(.15,1.,k);float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6)*k;reflectedLight.indirectDiffuse+=(diffuseColor.rgb*1.2+vec3(.10,.085,.06))*rm*.9;}":"#include <aomap_fragment>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(bE>0.){diffuseColor.rgb*=1.-bE*.95;totalEmissiveRadiance+=vec3(4.,1.45,.34)*smoothstep(.45,1.,bE);}`)},n.customProgramCacheKey=()=>"carved"+i+(t?1:0)+(n.vertexColors?1:0),n}var _n=new K,Hr=new K,oh=new K,ah=new K,Vr=new Te,Be={};{let n=(e,t,i)=>new K().setFromEuler(new Te(e,t,i,"ZYX"));Be.LeftUpLeg=n(-1.02,.1,.52),Be.RightUpLeg=n(-1.02,-.1,-.52),Be.LeftLeg=n(1.12,0,-.32),Be.RightLeg=n(1.12,0,.32),Be.LeftFoot=n(-.28,.15,0),Be.RightFoot=n(-.28,-.15,0),Be.LeftToeBase=n(0,0,0),Be.RightToeBase=n(0,0,0),Be.Hips=n(-.04,0,0)}var At=class{constructor(e,t,i){let s=i&&i.m[e]||ze.models[e],r=i?i.mats:ze.mats[t];this.m=s,this.model=e,this.side=t,this.root=new nt,this.root.scale.setScalar(s.scale),this.bones=s.bones.map(l=>{let h=new Jt;return h.name=l,h}),this.ix={},s.bones.forEach((l,h)=>this.ix[l]=h);let o=[];s.bones.forEach((l,h)=>{let c=s.par[h],u=s.j[h],d=this.bones[h];if(c<0)d.position.set(...u),this.root.add(d);else{let f=s.j[c];d.position.set(u[0]-f[0],u[1]-f[1],u[2]-f[2]),this.bones[c].add(d)}o.push(new U().makeTranslation(-u[0],-u[1],-u[2]))}),this.skel=new yn(this.bones,o),this.meshes=[];let a=e==="horse";for(let l of s.parts){let h=new xn(l.geo,r[l.mat]||r.nc);h.bind(this.skel,new U),h.castShadow=!0,h.receiveShadow=!0,h.boundingSphere=new Pe(dt(0,1,0),a?2.6:2.4),this.root.add(h),this.meshes.push(h)}this.base=dt(...s.j[0]),this.cur=null,this.prev=null,this.mix=1,this.mixT=.25,this.speed=1,this.ride=!1,this.capes=a?null:[0,1,2].map(()=>({p:.1,r:0,vp:0,vr:0})),this.vel=dt(),this.seed=Math.random()*100,this.nb=a?this.bones.length:22,this.tmp=Array.from({length:this.nb},()=>new K)}play(e,{fade:t=.25,speed:i=1,at:s=0,loop:r,hold:o=!0}={}){let a=ze.clips[e];if(!a)throw new Error("clip "+e);return this.cur&&t>0?(this.prev=this.cur,this.mix=0,this.mixT=t):(this.prev=null,this.mix=1),this.cur={c:a,t:s*a.dur,speed:i,loop:r??a.loop,name:e},a.dur/i}get left(){let e=this.cur;return e?(e.c.dur-e.t)/e.speed:0}sample(e,t,i){let s=e.c,r=Math.min(e.t/s.dur,1)*(s.n-1),o=Math.min(r|0,s.n-2),a=r-o,l=s.Q,h=s.b*4;for(let d=0;d<s.b&&d<t.length;d++){let f=o*h+d*4,p=f+h;t[d].set(l[f]+(l[p]-l[f])*a,l[f+1]+(l[p+1]-l[f+1])*a,l[f+2]+(l[p+2]-l[f+2])*a,l[f+3]+(l[p+3]-l[f+3])*a).normalize()}let c=s.P,u=o*3;i.set(c[u]+(c[u+3]-c[u])*a,c[u+1]+(c[u+4]-c[u+1])*a,c[u+2]+(c[u+5]-c[u+2])*a)}update(e){let t=this.cur;if(!t)return;let i=l=>{l.t+=e*l.speed,l.loop?l.t=(l.t%l.c.dur+l.c.dur)%l.c.dur:l.t=Math.min(l.t,l.c.dur)};i(t);let s=this._p||(this._p=dt()),r=this._pp||(this._pp=dt());this.sample(t,this.tmp,s);let o=this.bones;if(this.prev){i(this.prev),this.mix=Math.min(1,this.mix+e/this.mixT);let l=this.mix*this.mix*(3-2*this.mix),h=this._o||(this._o=Array.from({length:this.nb},()=>new K));this.sample(this.prev,h,r);for(let c=0;c<this.nb;c++)o[c].quaternion.copy(h[c]).slerp(this.tmp[c],l);s.lerpVectors(r,s,l),this.mix>=1&&(this.prev=null)}else for(let l=0;l<this.nb;l++)o[l].quaternion.copy(this.tmp[l]);let a=this.model==="horse"?1:this.base.y;if(o[0].position.set(this.base.x+s.x*a,this.base.y+s.y*a,this.base.z+s.z*a),this.ride){for(let h in Be)o[this.ix[h]].quaternion.copy(Be[h]);o[0].position.copy(this.base),o[this.ix.Spine].quaternion.slerp(_n.identity(),.55)}this.pose&&this.pose(o,this.ix,e),this.capes&&this.cloth(Math.min(e,.05))}cloth(e){let t=this.bones,i=this.ix,s=oh.copy(t[i.Hips].quaternion).multiply(t[i.Spine].quaternion).multiply(t[i.Spine1].quaternion).multiply(t[i.Spine2].quaternion),r=dt(0,1,0).applyQuaternion(s),o=vn.clamp((t[0].position.y/this.base.y-.32)/.25,0,1)*vn.clamp((r.y+.1)/.3,0,1),a=Math.max(0,Math.acos(Math.min(1,r.y))*(r.z>0?1:0)-.1),l=bn.time.value+this.seed,h=this.vel.z,c=this.vel.x,u=s,d=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.x*s.x));for(let f=0;f<3;f++){let p=this.capes[f],x=Math.sin(l*1.3+f*.8)*.5+Math.sin(l*2.9+f*1.3)*.3,y=({king:.4,queen:.13,bishop:.15}[this.model]||.05)+f*.035+Math.min(h,6)*(.13+f*.055)+(.05+x*.055)*(1+f*.6),m=-c*.1+Math.sin(l*.9+f)*.03*(f+1);p.vp+=((y-p.p)*34-p.vp*6.5)*e,p.vr+=((m-p.r)*34-p.vr*6.5)*e,p.p=vn.clamp(p.p+p.vp*e,0,1.35),p.r=vn.clamp(p.r+p.vr*e,-.5,.5),Vr.set(f?p.p:Math.max(p.p,a*.55),d,p.r,"YXZ"),_n.setFromEuler(Vr),Hr.copy(u).invert().multiply(_n),t[22+f].quaternion.identity().slerp(Hr,o),u=f===0?ah.copy(_n):(this._cq||(this._cq=new K)).copy(_n)}}burnMats(){let e=new Map;for(let t of this.meshes){let i=e.get(t.material);if(!i){let s=t.material;i=s.clone(),i.userData={dark:s.userData.dark,stone:s.userData.stone,nat:s.userData.nat,cap:s.userData.cap,blk:s.userData.blk},ui(i),e.set(s,i)}t.material=i}this.burnSet=[...e.values()]}setBurn(e){this.burnSet||this.burnMats();for(let t of this.burnSet)t.userData.burn.value=e;if(e>.55)for(let t of this.meshes)t.castShadow=!1}},lh=new U,Mn=class{constructor(e,t){let i=ze.steed;this.m=i,this.model="horse",this.side=e,this.root=new nt,this.bones=Array.from({length:i.nb},()=>{let o=new Jt;return o.matrixAutoUpdate=!1,this.root.add(o),o}),this.skel=new yn(this.bones,this.bones.map(()=>lh.clone())),i.marble||={};let s=t?t.coat:i.marble[e]||=(()=>{let o=new Kt({roughness:1,metalness:0,map:i.mat.map,normalMap:i.mat.normalMap,side:en});return o.normalScale.set(.8,-.8),o.userData.dark=e==="b",o.userData.stone=!0,o.userData.blk=new xe(0,0,0,2),ui(o)})(),r=new xn(i.parts[0].geo,s);r.geometry.setIndex(i.parts[0].lods[0]),r.bind(this.skel,new U),r.castShadow=r.receiveShadow=!0,r.boundingSphere=new Pe(dt(0,1,0),2.6),this.root.add(r),this.meshes=[r],this.seat=new nt,this.seat.position.set(0,i.seat,-.06),this.bones[i.sb].add(this.seat),this.cur=this.prev=null,this.mix=1,this.mixT=.25,this.vel=dt(),this.now=new Float32Array(i.nb*12),this.was=new Float32Array(i.nb*12)}play(e,{fade:t=.25,speed:i=1,at:s=0}={}){let r=this.m.clips[e];if(!r)throw new Error("clip "+e);return this.cur&&t>0?(this.was.set(this.now),this.prev=!0,this.mix=0,this.mixT=t):(this.prev=null,this.mix=1),this.cur={c:r,t:s*r.d,speed:i,name:e},r.d/i}get left(){let e=this.cur;return e?(e.c.d-e.t)/e.speed:0}update(e){let t=this.cur;if(!t)return;let i=t.c,s=this.now,r=s.length;t.t+=e*t.speed,t.t=i.loop?t.t%i.d:Math.min(t.t,i.d);let o=i.loop?t.t/i.d*i.n:t.t/i.d*(i.n-1),a=Math.min(i.n-1,Math.floor(o)),l=i.loop?(a+1)%i.n:Math.min(a+1,i.n-1),h=o-a,c=a*r,u=l*r,d=1;this.prev&&(this.mix=Math.min(1,this.mix+e/this.mixT),d=this.mix*this.mix*(3-2*this.mix),this.mix>=1&&(this.prev=null));for(let x=0;x<r;x++){let y=i.M[c+x]*(1-h)+i.M[u+x]*h;s[x]=d<1?this.was[x]*(1-d)+y*d:y}let f=this.pose&&this.pose()||0,p=this.m.clips.h_kick.M;this.bones.forEach((x,y)=>{let m=y*12,v=M=>f?s[m+M]*(1-f)+p[m+M]*f:s[m+M];x.matrix.set(v(0),v(1),v(2),v(3),v(4),v(5),v(6),v(7),v(8),v(9),v(10),v(11),0,0,0,1),x.matrixWorldNeedsUpdate=!0})}};Mn.prototype.burnMats=At.prototype.burnMats;Mn.prototype.setBurn=At.prototype.setBurn;var fi={ma:["Morocco","Saadian army","1578","#d8d2c6","#7a1420","#c98a5a","#e8dcc4"],es:["Spain","The Tercios","1580","#3a2114","#a3171d","#cdb07a","#e6cf96"],pt:["Portugal","Discoveries","1510","#5a3218","#1d5c33","#d8cdb4","#efe6d2"],fr:["France","The Musketeers","1628","#8d8880","#16308c","#d6cbb2","#efe8d8"],en:["England","Cr\xE9cy","1346","#5a3218","#e6e0d2","#a8a294","#c9c3b4"],sc:["Scotland","The Clans","1600","#2a1a12","#21406e","#7f7c76","#a19c92"],no:["Norway","The Vikings","870","#8a6440","#6b2a1c","#6f553c","#93704c"],ru:["Russia","The Tsardom","1550","#2a1a12","#8d1a24","#a8402e","#efe6d2"],it:["Italy","The Legions","AD 50","#e2dccf","#8c1518","#d9c6a4","#b85c3c"],gr:["Greece","The Hoplites","480 BC","#e2dccf","#1f4e8c","#e6dcc4","#c9a25a"],tr:["T\xFCrkiye","The Janissaries","1526","#8d8880","#1f6b3f","#b8a888","#4a7a86"],eg:["Egypt","The Mamluks","1260","#d8d2c6","#d6a02a","#d2b27c","#b0603c"],ir:["Iran","The Immortals","480 BC","#4a2a16","#a3306b","#c9a878","#2f8c9c"],in:["India","The Mughals","1576","#e2dccf","#e0701e","#b0543c","#efe2cc"],mn:["Mongolia","The Horde","1220","#7a5230","#8c2f2a","#8f6f4c","#d9cba8"],cn:["China","The Ming","1600","#3a2114","#a81a1c","#8f8a80","#a83a24"],de:["Germany","The Landsknechts","1525","#3a2114","#b8431a","#b9b2a2","#8f877a"],ml:["Mali","The Songhai","1591","#8a6440","#b8862a","#c08a55","#8a5a32"],jp:["Japan","The Samurai","1600","#2a1a12","#a81a1c","#e9e4d8","#3a3a40"],mx:["Mexico","The Aztecs","1500","#7a4a2a","#1f8a7a","#c9b08a","#a8402e"]};fi.mx.foot=!0;var Gr=2.5,hh=3/Gr;var Ku=14.2/hh;var be=(n=0,e=0,t=0)=>new _(n,e,t),Xr=()=>new K;var fh=n=>n*n*(3-2*n),nn=(n,e,t)=>n+(e-n)*t,H=(n,e,t={})=>({p:n,d:e,u:t.u||[0,1,0],r:t.r??0,l:t.l??null,tw:t.tw||0,lean:t.lean||0,w:t.w??1});function qr(n,e,t){let i=(s,r)=>s.map((o,a)=>nn(o,r[a],t));return{p:i(n.p,e.p),d:i(n.d,e.d),u:i(n.u,e.u),r:n.r===null||e.r===null?t<.5?n.r:e.r:nn(n.r,e.r,t),l:n.l===null||e.l===null?t<.5?n.l:e.l:nn(n.l,e.l,t),tw:nn(n.tw,e.tw,t),lean:nn(n.lean,e.lean,t),w:nn(n.w,e.w,t)}}var We=n=>e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<n[t][0])return qr(n[t-1][1],n[t][1],fh((e-n[t-1][0])/(n[t][0]-n[t-1][0])));return n[n.length-1][1]},dh=Math.sin,Le=n=>()=>n,j=(n,e=.01,t=2)=>i=>({...n,p:[n.p[0],n.p[1]+dh(i*t)*e,n.p[2]]}),He={slope:H([.19,1.13,.13],[-.1,.86,-.5],{r:null,l:.3,u:[0,.5,.86]}),port:H([-.13,1.03,.27],[.62,.78,.05],{r:.02,l:-.4,u:[0,0,1]}),aim:H([-.115,1.425,.3],[.05,.01,1],{r:.03,l:-.42,tw:-.55,lean:.04}),ready:H([-.17,1.16,.2],[.12,.22,1],{r:.03,l:-.4,tw:-.4}),load:H([.05,.5,.36],[-.03,1,-.16],{r:null,l:-.42,u:[0,.1,1],lean:.1}),kick:H([-.13,1.455,.22],[.05,.15,1],{r:.03,l:-.42,tw:-.62,lean:-.05})},ye={rest:H([-.31,1.22,.17],[0,1,.015],{u:[0,0,1],r:-.05}),walk:H([-.27,1.12,.2],[.05,1,-.1],{u:[0,0,1],r:-.12,l:.28}),run:H([-.24,1.08,.06],[.1,.42,1],{r:.1,l:-.42,tw:-.35}),low:H([-.2,1.17,-.1],[.07,.03,1],{r:.18,l:-.42,tw:-.62,lean:.1}),back:H([-.21,1.21,-.36],[.06,.02,1],{r:.18,l:-.55,tw:-.75,lean:.03}),out:H([-.12,1.22,.46],[.04,.02,1],{r:.22,l:-.26,tw:-.1,lean:.24}),slant:H([-.22,1.24,.02],[.05,.85,1],{r:.16,l:-.4,tw:-.45})},he={rest:H([-.31,1.16,.17],[0,1,.02],{u:[0,0,1],r:-.05}),walk:H([-.21,1.06,.2],[.18,1,-.08],{u:[0,0,1],r:-.04,l:-.4}),run:H([-.16,1.02,.2],[.4,.8,.55],{r:.1,l:-.4,tw:-.3}),low:H([-.22,1.1,.06],[.1,.42,1],{r:.22,l:-.36,tw:-.55,lean:.08}),up:H([-.17,1.62,-.02],[.1,.72,-.7],{r:.26,l:-.22,tw:-.5,lean:-.1}),hit:H([-.04,1.18,.42],[.02,-.1,1],{r:.28,l:-.26,tw:.05,lean:.3}),thr:H([-.12,1.2,.4],[.04,.08,1],{r:.26,l:-.3,tw:-.1,lean:.22})},ve={rest:H([-.33,1.14,.16],[0,1,.02],{u:[0,0,1]}),walk:H([-.3,1.08,.18],[0,1,.16],{u:[0,0,1]}),run:H([-.34,1.1,.02],[.03,.4,1],{tw:-.2}),low:H([-.32,1.24,-.04],[.08,.04,1],{tw:-.35,lean:.05}),back:H([-.36,1.5,-.22],[.12,-.02,1],{tw:-.6}),out:H([-.16,1.46,.52],[.02,-.1,1],{tw:.25,lean:.2})},wn={back:H([-.4,1.62,-.34],[.1,.24,1],{tw:-.85,lean:-.12}),out:H([-.17,1.66,.5],[.02,.06,1],{tw:.35,lean:.26}),gone:H([-.1,1.2,.42],[0,-.4,1],{tw:.45,lean:.3,w:0}),draw:H([-.33,1.1,.12],[0,1,.1],{w:0})},ke={rest:H([-.35,1.18,.2],[0,1,.05],{u:[0,0,1]}),run:H([-.33,1.14,.16],[.04,.75,.62],{}),couch:H([-.27,1.2,.02],[.07,-.09,1],{r:.06,lean:.22,tw:-.12}),thr:H([-.24,1.32,.3],[.05,-.32,1],{r:.06,lean:.3,tw:.1})},pt={rest:H([.3,1.06,.26],[.75,0,.66],{r:null,l:0}),hold:H([.4,1.46,.44],[.55,.1,.84],{r:.3,l:0,tw:.1}),drawn:H([.42,1.5,.46],[.55,.12,.84],{r:.52,l:0,tw:-.3}),sent:H([.43,1.5,.47],[.55,.12,.84],{r:.72,l:0,tw:-.42})},Wr=We([[0,pt.rest],[.45,pt.hold],[1.15,pt.drawn],[1.45,pt.drawn],[1.56,pt.sent],[2.2,pt.rest]]),X="hand",q="hip",di="back",P="no",Rt=(n,e)=>({impact:["impact",0,0,n,0,e],death:["death",0,0,"drop",0,e],death2:["death2",0,0,"drop",0,e],death3:["death3",0,0,"drop",0,e]});var pi={gun:{idle:["nidle",6,1,j(He.slope),.8,q],walk:["walk",0,1,j(He.slope,.012,11.6),.8,q],run:["run",0,1,j(He.port,.02,15),.6,q],ready:["nidle",6,1,j(He.ready,.006),.85,q],aim:["nidle",1.1,0,We([[0,He.ready],[.6,He.aim]]),.9,q],fire:["nidle",1,0,We([[0,He.aim],[.07,He.kick],[.45,He.aim],[1,He.ready]]),.9,q],load:["nidle",3.48,1,Le(He.load),.8,q],slash:["slash",0,0,di,0,X],attack2:["attack2",0,0,di,0,X],cheer:["cheer",0,1,di,0,X],...Rt(di,q)},pike:{idle:["nidle",6,1,Le(ye.rest),.8,P],walk:["walk",0,1,j(ye.walk,.012,11.6),.75,P],run:["run",0,1,j(ye.run,.02,15),.5,P],level:["nidle",6,1,j(ye.low,.008,2.4),.8,P],slant:["nidle",6,1,j(ye.slant,.008,2),.8,P],lwalk:["walk",0,1,j(ye.low,.014,11.6),.7,P],swalk:["walk",0,1,j(ye.slant,.014,11.6),.7,P],thrust:["nidle",1.15,0,We([[0,ye.low],[.32,ye.back],[.55,ye.out],[.72,ye.out],[1.15,ye.low]]),.8,P],cheer:["cheer",0,1,Le(ye.rest),.4,P],...Rt(Le(ye.low),P)},pole:{idle:["nidle",6,1,Le(he.rest),.8,P],walk:["walk",0,1,j(he.walk,.012,11.6),.75,P],run:["run",0,1,j(he.run,.02,15),.5,P],level:["nidle",6,1,j(he.low,.01,2.4),.8,P],lwalk:["walk",0,1,j(he.low,.014,11.6),.7,P],chop:["nidle",1.25,0,We([[0,he.low],[.42,he.up],[.62,he.hit],[.82,he.hit],[1.25,he.low]]),.7,P],thrust:["nidle",1.05,0,We([[0,he.low],[.28,ye.back],[.5,he.thr],[.65,he.thr],[1.05,he.low]]),.8,P],cheer:["cheer",0,1,Le(he.rest),.4,P],...Rt(Le(he.low),P)},spear:{idle:["nidle",6,1,Le(ve.rest),.8,P],walk:["walk",0,1,j(ve.walk,.012,11.6),.6,P],run:["run",0,1,j(ve.run,.02,15),.5,P],level:["idle",0,1,j(ve.low,.008,2.4),.4,P],lwalk:["walk",0,1,j(ve.low,.014,11.6),.6,P],thrust:["idle",1.05,0,We([[0,ve.low],[.32,ve.back],[.52,ve.out],[.68,ve.out],[1.05,ve.low]]),.5,P],cheer:["cheer",0,1,X,0,P],...Rt(Le(ve.low),P)},jav:{idle:["nidle",6,1,Le(ve.rest),.8,q],walk:["walk",0,1,j(ve.walk,.012,11.6),.6,q],run:["run",0,1,j(ve.run,.02,15),.5,q],throw:["idle",1.5,0,We([[0,ve.rest],[.5,wn.back],[.74,wn.out],[.76,{...wn.out,w:0}],[1,wn.gone],[1.5,wn.draw]]),.5,q],slash:["slash",0,0,P,0,X],attack2:["attack2",0,0,P,0,X],level:["idle",0,1,P,0,X],cheer:["cheer",0,1,P,0,X],...Rt(P,X)},sword:{idle:["idle",0,1,P,.3,X],walk:["walk",0,1,P,0,X],run:["run",0,1,P,0,X],slash:["slash",0,0,P,0,X],attack2:["attack2",0,0,P,0,X],cheer:["cheer",0,1,P,0,X],...Rt(P,X)},bow:{idle:["nidle",6,1,"lhand",.6,q],walk:["walk",0,1,"lhand",.4,q],run:["run",0,1,"lhand",0,q],draw:["draw",0,0,"lhand",0,q],aim:["aim",0,1,"lhand",0,q],slash:["slash",0,0,"lhand",0,X],cheer:["cheer",0,1,"lhand",0,X],...Rt("lhand",q)},king:{idle:["gsidle",0,1,P,0,X],walk:["gswalk",0,1,P,0,X],run:["run",0,1,P,0,X],slash:["gsattack",0,0,P,0,X],impact:["impact",0,0,P,0,X],death:["gsdeath",0,0,P,0,X],cheer:["cheer",0,1,P,0,X]}};pi.longbow=pi.bow;var Ms=(n,e,t,i,s=[])=>[["idle","h_idle","idle",0,1,n,.5,q],["run","h_gallop","idle",0,1,e,.5,q],["walk","h_gallop","idle",0,1,e,.5,q],["slash","h_idle","slash",1.5,0,P,0,X],["charge","h_gallop","idle",1.2,0,t,.7,q],["rear","h_rear","slash",1.7,0,P,0,X],["death","h_fall","death3",1.7,0,P,0,q],["cheer","h_rear","cheer",1.8,0,P,0,X],...s],ph=Ms(P,P,P).map(n=>(n=n.slice(),n[7]=X,n[0]==="charge"&&(n[2]="slash",n[3]=1.5,n[6]=0),n)),Yr={sabre:ph,lance:Ms(Le(ke.rest),j(ke.run,.02,10),We([[0,ke.couch],[.35,ke.couch],[.6,ke.thr],[1.2,ke.couch]]),0,[["couch","h_gallop","idle",0,1,j(ke.couch,.015,10),.7,q],["thrust","h_idle","idle",1.1,0,We([[0,ke.run],[.35,{...ke.couch,p:[-.32,1.36,-.12]}],[.55,ke.thr],[.7,ke.thr],[1.1,ke.run]]),.6,q]]),harch:Ms(Le(pt.rest),j(pt.rest,.015,10),P,0,[["shoot","h_idle","idle",2.2,0,Wr,.8,q],["rshoot","h_gallop","idle",2.4,0,Wr,.8,q]]).map(n=>(n[0]==="charge"&&(n[2]="slash",n[3]=1.5,n[7]=X,n[6]=0),n))},ef=be(),tf=be(),nf=be(),sf=be(),rf=be(),of=be(),af=Xr(),lf=Xr(),cf=new U,hf=new U,uf=new U,ff=new Te;var mh={level:be(0,1.2,.4),lwalk:be(0,1.19,.39),thrust:be(.1,1.2,.36),throw:be(.12,1.18,.4),run:be(.1,1.12,.3)},gh={Left:be(.27,.86,.06),Right:be(-.27,.86,.06)},xh=be(0,-.2,1);var Ct=(n=0,e=0,t=0)=>new _(n,e,t);var Cf=new U,If=new U,Pf=new U,zf=new U,kf=new U().makeScale(0,0,0);var Lf=(n=>{let e=new U,t=Ct(.1,-.62,-.78).normalize(),i=Ct(1,.1,0),s=Ct().crossVectors(t,i).normalize();return i.crossVectors(s,t),e.makeBasis(i,s,t).setPosition(n),e})(Ct(.205,1.01,.1)),Df=(()=>{let n=Ct(-.52,.84,.05).normalize(),e=Ct(0,0,-1),t=Ct().crossVectors(e,n).normalize();return e.crossVectors(n,t),new U().makeBasis(t,e,n).setPosition(.1,1.13,-.19)})();var Jr=()=>new U,Gf=Jr(),Wf=Jr();var mi=(n,e,t,i="XYZ")=>new K().setFromEuler(new Te(n,e,t,i)),id={a:mi(0,0,1.18).premultiply(mi(-.22,0,0)),f:mi(0,1.42,0),h:mi(0,0,0)};var sd=new _;var rd=new Ae;var Kr=n=>(e,t,i=.45)=>{for(let s of n){let r=e-s.x,o=t-s.z;if(r*r+o*o>(s.r+i)*(s.r+i))continue;let a=r*s.c-o*s.n,l=r*s.n+o*s.c,h=s.hw+i-Math.abs(a),c=s.hd+i-Math.abs(l);if(h<=0||c<=0)continue;let u=h<c?Math.sign(a||1)*(s.hw+i):a,d=h<c?l:Math.sign(l||1)*(s.hd+i);return{x:s.x+u*s.c+d*s.n,z:s.z-u*s.n+d*s.c,o:s,side:h<c?1:0,u:a,w:l}}return null},_e=92,ue=100,Qr=130;var In=(n=0,e=0,t=0)=>new _(n,e,t),z=n=>document.getElementById(n),E=(n,e)=>n+Math.random()*(e-n),W=(n,e,t)=>Math.min(t,Math.max(e,n)),Re=n=>Math.atan2(Math.sin(n),Math.cos(n)),S=Math.hypot;var wh={line:"Line",loose:"Loose",square:"Square",wedge:"Wedge"},Bd={board:["Board",[...[0,1].flatMap(n=>[0,1,2,3,4,5,6,7].map(e=>[(e-3.5)*11.5,n*13]))]],line:["Line",[[-49,0],[-35,0],[-21,0],[-7,0],[7,0],[21,0],[35,0],[49,0],[-34,20],[-58,10],[-18,10],[-9,22],[5,24],[18,10],[58,10],[34,20]]],crescent:["Crescent",[[-50,-3,-.4],[-36,2,-.3],[-22,6,-.15],[-7,8],[7,8],[22,6,.15],[36,2,.3],[50,-3,.4],[-32,24],[-62,-8,-.6],[-17,18],[-9,30],[5,32],[17,18],[62,-8,.6],[32,24]]],wedge:["Wedge",[[-42,18,.2],[-30,12,.2],[-18,6,.2],[-6,0],[6,0],[18,6,-.2],[30,12,-.2],[42,18,-.2],[-30,28],[-14,-7],[-15,18],[0,12],[0,30],[15,18],[14,-7],[30,28]]],ambush:["Ambush",[[0,0,0,"w0"],[-26,4],[0,0,0,"w0"],[-7,0],[7,0],[0,0,0,"w1"],[26,4],[0,0,0,"w1"],[-30,22],[0,0,0,"w0"],[-16,11],[-9,22],[5,26],[16,11],[0,0,0,"w1"],[30,22]]]},ne;var F,Mi={},I=[],Rn=[],Ye=[],Cs=[],V="off",De=[],de=1,b=0,eo="board",Sh,Eh,Is=1,Ps=!1,Pt={},zs,Xe=[];var Cn={w:0,b:0},L="w",$=null,Hs=null;var Ze=[],bs=0,ks={},po=n=>n==="w"?"b":"w",to=n=>n.side===L||!(n.hidden||$&&V==="plan");var Th={x:0,z:50,z0:0,yaw:0},It={...Th},no=340,Ah=8.5;var Rh=()=>innerWidth<innerHeight,ws=n=>no*Math.pow(Ah/no,n)*(Rh()?1:.8);var bi=0;var Hd=new hi;function mo(n,e=n.men.length){if(n.siege){let f=[];for(let p=0;p<e;p++){let x=p%2?1:-1,y=p>>1;f.push([x*(n.pow?3:4.4)+[-1.25,1.25,-1.1,1.1,0][y%5]*(n.pow?1:1.75),[.1,.1,-1.6,-1.6,-2.4][y%5]*(n.pow?1:1.7)-(y>4?1.4:0),y>1?1:0])}return f}let t=n.T.gap,i=n.form,s=e>1&&n.men[0]?.lead?1:0,r=e>3?1:0,o=e-s-r,a=[],l=i==="loose"?1.9:1,h=[];if(i==="square"){let f=Math.ceil(Math.sqrt(o));for(let p=o;p>0;p-=f)h.push(Math.min(f,p))}else if(i==="wedge"){let f=o,p=s?2:1;for(;f>0;)h.push(Math.min(p,f)),f-=p,p+=n.type==="horse"?2:1}else{let f=n.type==="foot"||o>(n.type==="horse"?13:17)?3:2,p=Math.ceil(o/f);for(let x=o;x>0;x-=p)h.push(Math.min(p,x))}let c=t*(i==="square"?1.05:i==="wedge"?1.1:l),u=t*(i==="wedge"?.95:i==="square"?1.05:1.1*l),d=(h.length-1)/2*u;return s&&a.push([0,d+Math.max(1.15,u)]),h.forEach((f,p)=>{for(let x=0;x<f;x++)a.push([(x-(f-1)/2)*c,d-p*u,p])}),r&&a.push([0,-d-Math.max(1.05,u*.9)]),a}function Ch(n,e,t,i){n.x=n.gx=e,n.z=n.gz=t,i!==void 0&&(n.yaw=n.gyaw=i);let s=mo(n),r=Math.cos(n.yaw),o=Math.sin(n.yaw);n.men.forEach((a,l)=>{a.x=e+s[l][0]*r+s[l][1]*o,a.z=t-s[l][0]*o+s[l][1]*r,a.y=F.y(a.x,a.z),a.yaw=n.yaw})}function ee(n,e,t,i,s){n.order="move",n.foe=null,n.feint=0;{let r=F.clear(W(e,-_e,_e),W(t,-ue,ue),3);n.gx=W(r?r.x:e,-_e,_e),n.gz=W(r?r.z:t,-ue,ue)}n.melee=!1,n.main=n.dash=null,n.run=!!i,n.gyaw=s??(S(e-n.x,t-n.z)>4?Math.atan2(e-n.x,t-n.z):n.yaw)}function ae(n,e,t,i){n.siege&&(i=1,t=!1),n.main=n.dash=null,n.melee=i===2,n.only=i===1,n.order="attack",n.foe=e,n.feint=0,n.run=!!t}var Ss=8;function go(n,e){if(!it(n))return;let t=e.foe!==void 0?I[e.foe]:null,i=n.main,s=i&&(i.foe?B(i.foe):!0);if(!(n.order!=="hold"&&n.order!=="attack"&&n.order!=="move")){{let r=t||e,o=S(r.x-n.x,r.z-n.z);if(o>n.T.range+2){if(t)ae(n,t,!0,1);else{let a=(n.T.range-5)/o;ee(n,e.x+(n.x-e.x)*a,e.z+(n.z-e.z)*a,!0,Math.atan2(e.x-n.x,e.z-n.z)),n.then={x:e.x,z:e.z}}return}}n.order="hold",n.foe=null,n.melee=n.only=!1,n.gx=n.x,n.gz=n.z,t&&s&&i.foe!==t&&!e.stay?n.dash={foe:t,n:n.siege?1:2}:(n.main=t?{foe:t}:{x:e.x,z:e.z},n.dash=null),n.volley=Math.min(n.volley??-9,b-n.T.every*.75),n.gt&&(n.gt=n.gt.map((r,o)=>Math.min(r,b+1+o)))}}function Ls(n){let e=i=>i&&B(i)&&!i.hidden&&S(i.x-n.x,i.z-n.z)<n.T.range+4;if(n.dash){if(n.dash.n>0&&e(n.dash.foe))return n.dash.foe;n.dash=null}let t=n.main;if(!t)return n.order==="attack"?n.foe:null;if(t.foe)return B(t.foe)?e(t.foe)?t.foe:null:(n.main=null,null);if(S(t.x-n.x,t.z-n.z)>n.T.range+4)return null;if(!t.t||b>t.t){t.t=b+.4;let i=[];if(zt(t.x,t.z,Ss,s=>{s.r.side!==n.side&&!s.dead&&S(s.x-t.x,s.z-t.z)<Ss&&i.push(s)}),!i.length)for(let s=0;s<6;s++){let r=E(0,6.28),o=Math.sqrt(Math.random())*Ss*.8;i.push({x:t.x+Math.sin(r)*o,z:t.z+Math.cos(r)*o,vx:0,vz:0,bare:1})}t.men=i}return{x:t.x,z:t.z,men:t.men,morale:0,form:"line",place:1}}var Ds=n=>{n.dash&&n.dash.n--},Us=n=>n.T.every*(n.rapid?.55:1);var it=n=>n.ammo>0&&(n.type==="bow"||n.C==="harch");function $e(n){n.main=n.dash=null,n.melee=!1,n.order="hold",n.foe=null,n.feint=0,n.gx=n.x,n.gz=n.z,n.gyaw=n.yaw}function Ih(n){let e=null,t=1e9;for(let i of[...F.woods,...n.mt?[]:F.tall]){let s=S(i.x-n.x,i.z-n.z);s<t&&Math.abs(i.x)<_e&&Math.abs(i.z)<ue&&(t=s,e=i)}if(e){let i=I.filter(s=>s!==n&&s.side===n.side&&S(s.gx-e.x,s.gz-e.z)<e.r*.7).length;ee(n,e.x+(i?i%2?6:-6:0),e.z+(i?3:0),t<40,pe(n)?Math.atan2(pe(n).x-e.x,pe(n).z-e.z):n.yaw),n.order="hide"}return e}function Ph(n){let e=pe(n),t=e?Math.atan2(n.x-e.x,n.z-e.z):n.yaw+Math.PI;n.order="feint",n.feint=b,n.run=!0,n.foe=null,n.gx=W(n.x+Math.sin(t)*40,-_e,_e),n.gz=W(n.z+Math.cos(t)*40,-ue,ue),n.gyaw=t+Math.PI;for(let i of n.men)i.foe=null}var B=n=>n.men.length>0&&n.order!=="rout"&&!n.gone,pe=(n,e)=>{let t=null,i=1e9;for(let s of I)if(s.side!==n.side&&B(s)&&(e||!s.hidden)){let r=S(s.x-n.x,s.z-n.z);r<i&&(i=r,t=s)}return t},xo=(n,e,t)=>{let i=n.side==="w"?1:-1,s=e?Math.atan2(n.x-e.x,n.z-e.z):i>0?0:Math.PI,r=Math.sin(s),o=Math.cos(s)+i*.45,a=S(r,o)||1;return[W(n.x+r/a*t,-_e+4,_e-4),W(n.z+o/a*t,-ue+4,ue-4)]},zh=n=>{let e=pe(n);return e?S(e.x-n.x,e.z-n.z):1e9};function kh(n,e){let t=I.filter(i=>i!==n&&i.side===n.side&&i.type==="foot"&&i.st==="attack"&&B(i)&&!i.busy&&i.order!=="rout").map(zh).filter(i=>i<1e8).sort((i,s)=>i-s);return t.length<2?!1:(n.togT===void 0&&(n.togT=b),b-n.togT<40&&t[t.length>>1]-e>(n.mt?-4:9))}function Lh(n){if(n.order==="hide"&&n.spd<.3&&S(n.gx-n.x,n.gz-n.z)<3&&(n.order="hold",n.sneak=1,n.post={x:n.x,z:n.z,yaw:n.yaw}),n.order!=="hold"||n.busy||b<(n.stT||0))return;n.stT=b+.35;let e=pe(n),t=e?S(e.x-n.x,e.z-n.z):1e9,i=it(n),s=n.post||={x:n.x,z:n.z,yaw:n.gyaw};if(n.st==="attack"){if(n.siege&&!i)return;if(e&&t>36&&(!i||n.mt)&&n.type!=="guard"&&kh(n,t)){n.stT=b+.6;return}if(e)if(i&&!n.mt)t>n.T.range-1&&ae(n,e,!0,1);else{let u=e;if(n.mt){let d=I.filter(f=>f.side!==n.side&&B(f)&&to(f)).map(f=>[S(f.x-n.x,f.z-n.z)+(f.siege?-44:f.type==="bow"?-30:f.busy?-20:0)+(f.T.hz&&!f.busy?25:0),f]).sort((f,p)=>f[0]-p[0])[0];d&&t>9&&(u=d[1])}else if(t>14){let d=I.filter(f=>f.side!==n.side&&B(f)&&to(f)).sort((f,p)=>Math.abs(f.x-n.x)*1.3+Math.abs(f.z-n.z)-Math.abs(p.x-n.x)*1.3-Math.abs(p.z-n.z))[0];d&&(u=d)}ae(n,u,t<26,i?0:2)}else{let u=pe(n,!0);u&&!n.siege&&ee(n,u.x+E(-14,14),u.z+E(-14,14),!1)}return}if(n.st==="skirm"&&i){if(n.C==="harch"){t<95&&ae(n,e,!0,0);return}if(e&&t<(e.mt?32:20)){let[u,d]=xo(n,e,25);S(u-n.x,d-n.z)>9&&(ee(n,u,d,!0,Math.atan2(e.x-u,e.z-d)),n.post=null);return}if(e&&t>n.T.range-2){let u=n.T.range*.85/t;ee(n,e.x+(n.x-e.x)*u,e.z+(n.z-e.z)*u,!1,Math.atan2(e.x-n.x,e.z-n.z)),n.post=null}return}let r=n.hidden&&n.sneak,o=n.rules.some(u=>u.when==="signal"&&!u.off),a=null;if(!r&&!o){let u=n.mt?62:n.type==="guard"?20:46;for(let d of I)if(d.side===n.side&&d!==n&&d.busy&&B(d)){let f=S(d.x-n.x,d.z-n.z);f<u&&(u=f,a=d)}}let l=()=>{let u=null,d=24;for(let f of I)if(f.side!==n.side&&B(f)&&f.busy&&!f.hidden){let p=S(f.x-a.x,f.z-a.z);p<d&&(d=p,u=f)}return u};if(i&&!n.mt){!n.siege&&!n.keep&&a&&e&&t>n.T.range-1&&t<n.T.range+40&&(ae(n,e,!0,1),n.leash=1);return}if(n.siege||n.keep&&n.shoots)return;if(a&&!n.keep){let u=l();if(u&&S(u.x-s.x,u.z-s.z)<(n.mt?72:54)){ae(n,u,!0,i?0:2),n.leash=n.mt?2.2:1.7;return}}let h=pe(n,!0);(h?S(h.x-n.x,h.z-n.z):1e9)<(n.keep?11:r||o?14:n.type==="guard"?13:n.mt?34:25)?(ae(n,h,!0,i?0:2),n.leash=n.keep?.35:1):S(s.x-n.x,s.z-n.z)>3.5&&(ee(n,s.x,s.z,!1,s.yaw),n.post=s)}var yi={start:"the battle begins",charge:"they charge us",near:"they come close",shot:"they shoot at us",flank:"they hit our side",half:"we lose half our men",run:"they run away",empty:"we run out of shots",king:"our King is attacked",signal:"I give the signal"},wi={go:"Take a position",attack:"Attack",shoot:"Stand and shoot",back:"Fall back, then face them",square:"Form a square",hide:"Hide in the trees",feint:"Fake a retreat, then turn",king:"Go to the King"},Dh={start:1,half:1,empty:1,signal:1},io=(n,e)=>e==="shoot"?n.shoots:e==="square"?n.T.forms.includes("square"):e==="feint"?n.mt:e==="king"?n.type!=="guard":e==="hide"?!n.siege:e!=="empty"||n.shoots,vi={w:-99,b:-99},Uh=(n,e)=>{let t=F;if(t.bridge&&S(n-t.bridge.x,e-t.bridge.z)<9)return"the bridge";if(S(n-t.big.x,e-t.big.z)<t.big.r)return"the fort";if(S(n-t.town.x,e-t.town.z)<t.town.r+3)return"the village";if(t.wood(n,e))return"the trees";let i=0;for(let s=0;s<8;s++)i+=t.y(n+Math.sin(s*.785)*26,e+Math.cos(s*.785)*26)/8;return t.y(n,e)-i>1.6?"the high ground":t.grass(n,e)?"the tall grass":"the marked place"},Fh=(n,e)=>e.do==="go"?`take ${Uh(e.x,e.z)}${n.shoots?" and shoot from there":" and hold it"}`:e.do==="attack"?e.foe!==void 0&&I[e.foe]?"attack the "+cn(I[e.foe]).toLowerCase():e.when==="run"?"chase them":"attack "+(/charge|near|shot|flank|king/.test(e.when)?"them":"the nearest enemy"):e.do==="shoot"?"stand and shoot them":wi[e.do][0].toLowerCase()+wi[e.do].slice(1),Nh=(n,e)=>`${/start|signal/.test(e.when)?"When":"If"} ${yi[e.when]}, ${Fh(n,e)}`;function Oh(n,e){let t=pe(n),i=t?S(t.x-n.x,t.z-n.z):1e9;if(e==="start")return b<4;if(e==="signal")return b-vi[n.side]<1.2;if(e==="near")return i<(n.shoots?32:26)&&t;if(e==="half")return n.men.length<n.n0*.5;if(e==="empty")return n.shoots&&n.ammo<=0;if(e==="flank")return b-(n.flanked??-99)<1.5&&(t||!0);if(e==="shot")return b-(n.hitT??-99)<1.5&&(n.hitBy&&B(n.hitBy)&&!n.hitBy.hidden?n.hitBy:t||!0);if(e==="charge"){let s=null,r=1e9;for(let o of I){if(o.side===n.side||!B(o)||o.hidden)continue;let a=S(o.x-n.x,o.z-n.z);a>(o.mt?66:44)||a>=r||(o.order==="attack"&&o.foe===n&&!(o.shoots&&o.ammo>0&&!o.mt)||o.spd>o.T.walk*1.25&&Math.abs(Re(Math.atan2(n.x-o.x,n.z-o.z)-o.yaw))<.4)&&(s=o,r=a)}return s}if(e==="run"){let s=null,r=60;for(let o of I)if(o.side!==n.side&&o.order==="rout"&&!o.gone&&o.men.length){let a=S(o.x-n.x,o.z-n.z);a<r&&(r=a,s=o)}return s}if(e==="king"){let s=I.find(r=>r.side===n.side&&r.type==="guard");return s&&B(s)&&(s.busy||b-(s.hitT??-99)<1.5)&&(pe(s)||!0)}return null}function Bh(n){if(!n.rules?.length||b<(n.rT||0))return;n.rT=b+.2;let e=b-(n.cmdT??-99)<3;for(let t of n.rules){let i=Oh(n,t.when);if(t.off){if(Dh[t.when])continue;i?t.clr=0:t.clr?b-t.clr>5&&b-t.t>9&&(t.off=0):t.clr=b;continue}if(i&&(!e||t.when==="signal")){Hh(n,t,i===!0?null:i);return}}}function Hh(n,e,t){n.sneak=e.do==="hide"?1:0,e.off=1,e.t=b,e.clr=0,n.then=null,n.cap=99,n.leash=0;let i=t||pe(n),s="";if(e.do==="go")e.when==="near"&&(n.fled_=b),ee(n,e.x,e.z,!0,i?Math.atan2(i.x-e.x,i.z-e.z):n.yaw),n.st="hold",n.post={x:n.gx,z:n.gz,yaw:n.gyaw},s="Taking position";else if(e.do==="attack"){let r=e.foe!==void 0&&I[e.foe]&&B(I[e.foe])?I[e.foe]:i;n.form==="square"&&(n.form="line"),n.st="attack",n.post=null,r&&r.order!=="rout"?ae(n,r,!0,it(n)?n.mt?0:1:2):r&&ee(n,r.x,r.z,!0),s="Attacking"}else if(e.do==="shoot")$e(n),n.st="hold",n.post=null,i&&it(n)&&S(i.x-n.x,i.z-n.z)<n.T.range&&go(n,{foe:i.id}),s="Shooting";else if(e.do==="back"){let[r,o]=xo(n,i,32);ee(n,r,o,!0,i?Math.atan2(i.x-r,i.z-o):n.yaw),n.st==="attack"&&(n.st="hold"),n.post={x:n.gx,z:n.gz,yaw:n.gyaw},s="Falling back"}else if(e.do==="square")$e(n),n.T.forms.includes("square")&&(n.form="square"),n.st="hold",n.post=null,s="Square";else if(e.do==="hide")Ih(n),n.st="hold",n.post=null,s="Into cover";else if(e.do==="feint")Ph(n),s="Fake retreat";else if(e.do==="king"){let r=I.find(o=>o.side===n.side&&o.type==="guard");if(r&&B(r)){let o=n.id%2?1:-1,a=r.x+Math.cos(r.yaw)*12*o,l=r.z-Math.sin(r.yaw)*12*o;ee(n,a,l,!0,i?Math.atan2(i.x-a,i.z-l):r.yaw),n.st="hold",n.post={x:n.gx,z:n.gz,yaw:n.gyaw}}s="To the King"}n.side===L?(qe(s,n),J("mail",n,.5,1)):$&&Ze.push(["r",n.id,n.rules.indexOf(e),s,n.st])}var Si=!1,on=1,Vh=n=>{n.gx=n.x,n.gz=n.z,n.gyaw=n.yaw,n.order="hold",n.trig=null,n.post=null,n.cmdT=-99,n.stT=0;for(let e of n.rules)e.off=0},Gh=n=>n.siege||on===1?n.n0:Math.max(3,Math.round(n.n0/on));function yo(n,e){Si=!0,on=n.few||3,Sh=n.nat,de=n.lvl,Hs=n.set?{land:{}}:null,L="w",$=null,ne||={fx:{emit(){},dust(){},sparks(){}},play(){},camera:{position:{x:0,y:900,z:0}}};let t=(h,c)=>Math.min(e.H_-1,Math.max(0,c+ue+14|0))*e.W_+Math.min(e.W_-1,Math.max(0,h+_e+14|0)),i=h=>(c,u)=>(e.b[t(c,u)]&h)>0;F={y:(h,c)=>e.y[t(h,c)],wood:i(1),grass:i(2),wet:i(4),cover:i(8),dirt:i(16),clear:Kr(e.walls),walls:e.walls,woods:e.woods,tall:e.tall,big:e.big,town:e.town,hill:e.hill,river:e.river,bridge:e.bridge,rd:()=>99},Mi={w:{kinds:{}},b:{kinds:{}}};for(let h of["w","b"])for(let c in n.clips[h])Mi[h].kinds[c]={c:n.clips[h][c]};I=[],Rn=[],Ye=[],Cs=[],Tn.length=0,En.clear(),b=0,st=null,Cn={w:0,b:0},V="fight",vi.w=vi.b=-99,_o=0,Fs=1e9;for(let h of n.R){let c={...h,T:{...h.T},rules:h.rules.map(p=>({...p})),men:[],order:"hold",foe:null,run:!1,hidden:!1,seen:0,shot:-99,eng:-99,disorder:0,ambush:0,feint:0,spd:0,vn:0,post:null,first:null,gx:h.x,gz:h.z,gyaw:h.yaw},u=Gh(c),d=h.mk.filter(p=>p[3]),f=h.mk.find(p=>!p[3])||h.mk[0];c.n0=u;for(let p=0;p<u;p++){let[x,y,m,v]=p<d.length?d[p]:f,M={r:c,k:p,kind:x,key:y,C:m,lead:v,x:0,y:0,z:0,yaw:c.yaw,vx:0,vz:0,hp:v?420:100*E(.85,1.15),clip:"idle",t:E(0,4),prev:null,pt:0,mix:1,sp:E(.92,1.08),sc:1,tint:1,cd:E(0,1.5),foe:null,look:E(0,.4),dead:0,busy:0,w:1};c.men.push(M),Rn.push(M)}I.push(c),c.id=I.length-1,Ch(c,c.x,c.z,c.yaw),c.hidden=F.wood(c.x,c.z),c.cx=c.x,c.cz=c.z,Vh(c)}Pt={w:mt("w"),b:mt("b")},zs=fu();let s=0,r=I.some(h=>h.side==="w"&&h.rules.some(c=>c.when==="signal")),o=E(-2.5,5);for(let h=0;h<2600&&V==="fight";h++){if(Zh(.1),Cs.length=0,r&&!s&&h%5===0){let c=I.filter(p=>p.side==="b"&&B(p)&&!p.siege&&p.type!=="guard"),u=n.trap,d=0,f=0;for(let p of c)f+=p.men.length,(u?S(p.x-u.x,p.z-u.z)<u.r:I.some(x=>x.side==="w"&&B(x)&&S(x.x-p.x,x.z-p.z)<22))&&(d+=p.men.length);(d>f*.3||b>100)&&(s=b+Math.max(.1,o))}if(s&&s>0&&b>s&&(vi.w=b,s=1e9),h===900)for(let c of I)c.side==="w"&&B(c)&&!c.keep&&c.type!=="guard"&&!c.siege&&(c.st="attack")}let a=mt("w")/Pt.w,l=mt("b")/Pt.b;return{win:V==="over"?st==="w"?1:0:a>l?1:0,a,b:l,T:b}}var so={};function qe(n,e,t){if(Si||V==="fight"&&(Xe.some(r=>r.e.textContent===n)||Xe.length>1&&!/King/.test(n)))return;$&&L==="w"&&V==="fight"&&Ze.push(["s",n,e.id,t?1:0]);let i=/break|King|Rall/.test(n)?n+e.id:n+t;if(performance.now()-(so[i]||-1e5)<7e3||Xe.some(r=>r.r===e&&r.t<1.2&&!/King|break/.test(n)))return;so[i]=performance.now();for(let r=Xe.length-1;r>=0;r--)Xe[r].r===e&&(Xe[r].e.remove(),Xe.splice(r,1));let s=document.createElement("div");s.className="say"+(t?" bad":""),s.textContent=n,z("says").append(s),Xe.push({e:s,r:e,t:0,w:s.offsetWidth/2+10}),Xe.length>4&&Xe.shift().e.remove()}var Vd=In();var ro={};function J(n,e,t,i,s=.12){if(Si)return;$&&L==="w"&&e&&Ze.length<40&&V!=="plan"&&Ze.push(["n",n,+e.x.toFixed(1),+e.z.toFixed(1),t,+(i||1).toFixed(2)]);let r=performance.now()/1e3;(ro[n]||0)>r||(ro[n]=r+s,ne.play(n,e&&In(e.x,e.y??F.y(e.x,e.z),e.z),t,i))}function fe(n,e,t=.16,i=0){n.clip!==e&&(n.prev=n.clip,n.pt=n.t,n.clip=e,n.t=i,n.mix=t?0:1,n.fade=t)}var an={king:["idle","walk"],queen:["uidle","walk"],bishop:["uidle","swalk"]},Es={king:["slash"],queen:["slash"],bishop:["slash"],sword:["slash","slash","attack2"],gun:["slash","attack2"],jav:["slash","attack2"],bow:["slash"],longbow:["slash"],pike:["thrust"],spear:["thrust"],pole:["chop","chop","thrust"],lance:["thrust","thrust","slash"],sabre:["slash","rear"],harch:["slash"]},vo={pike:1,spear:1,pole:1},Wh=(n,e)=>{let t=Mi[n.r.side].kinds[n.key].c;return(t[e]||t.slash)?.d||1};function Xh(n,e){return V==="over"&&st===e.side?"cheer":an[n.kind]?an[n.kind][0]:vo[n.C]?e.rdy?n.C==="pike"&&(e.sl?.[n.i]?.[2]||0)>0&&!n.foe?"slant":"level":"idle":n.C==="gun"?e.aim&&!n.near&&!n.foe?b-(n.shotT??-99)<e.T.every*2-1.5?"load":"ready":"idle":n.C==="jav"&&e.rdy&&!e.jv&&e.type!=="bow"?"level":"idle"}function qh(n,e){return an[n.kind]?an[n.kind][1]:vo[n.C]&&e.rdy?n.C==="pike"&&(e.sl?.[n.i]?.[2]||0)>0?"swalk":"lwalk":"walk"}function ln(n,e,t,i){if(n.dead)return;n.hp-=e;let s=n.r;if(t&&t.r.shoots&&S(t.x-n.x,t.z-n.z)>6&&(s.hitT=b,s.hitBy=t.r),n.hp>0){n.kind!=="mounted"&&n.busy<=0&&Math.random()<.5&&(fe(n,"impact",.08),n.busy=.45);return}Yh(n,i),t&&(t.r.morale=Math.min(t.r.T.mor,t.r.morale+.8),t.r.kills=(t.r.kills||0)+1)}function Yh(n,e){let t=n.r;if(n.dead=b,n.foe=null,fe(n,n.kind==="mounted"||n.kind==="king"?"death":Math.random()<.4?"death2":Math.random()<.5?"death3":"death",.12),Mi[t.side].kinds[n.key].c[n.clip]||(n.clip="death"),t.men.splice(t.men.indexOf(n),1),Cs.push(n),Cn[t.side]++,J("hurt",n,.4,E(.7,1.1),.25),Math.random()<.5&&J("mail",n,.5,E(.8,1.1),.3),ne.fx.dust({x:n.x,y:n.y,z:n.z},2,.6),e&&n.kind!=="mounted"){let i=Math.atan2(n.x-e.x,n.z-e.z),s=n.shove||0;n.vx=Math.sin(i)*(2.2+s*.8),n.vz=Math.cos(i)*(2.2+s*.8),s>2&&(n.vy=1.8+s*.62,n.h=.05)}if(t.morale-=50/t.n0*(b-t.flanked<4?1.5:1),n.kind==="king"){qe("The King has fallen",t,t.side===L);for(let i of I)i.side===t.side&&(i.morale-=45)}t.men.length||(t.gone=!0)}var Sn=3,En=new Map,$h=(n,e)=>(n/Sn+200|0)*1e3+(e/Sn+200|0);function zt(n,e,t,i){let s=Math.ceil(t/Sn),r=n/Sn+200|0,o=e/Sn+200|0;for(let a=r-s;a<=r+s;a++)for(let l=o-s;l<=o+s;l++){let h=En.get(a*1e3+l);if(h)for(let c of h)i(c)}}function Zh(n){if(b+=n,$&&L==="b")return Fu(n);En.clear();for(let e of I)for(let t of e.men){let i=$h(t.x,t.z),s=En.get(i);s?s.push(t):En.set(i,[t])}if(V==="fight"){for(let e of I)e.gone||Jh(e,n);zs&&zs(n)}for(let e of I)if(!e.gone){let t=0,i=0;for(let s of e.men)iu(s,e,n),t+=s.x,i+=s.z}V==="fight"&&jh(n),Mo(n),V==="fight"&&cu(),$&&(bs-=n,bs<=0&&(bs=.11,Ze.length&&($.send({t:"ev",l:Ze}),Ze=[]),$.snap(Uu())))}var oo=n=>n.men.length*n.T.atk*Math.sqrt(n.T.arm)*(.45+.55*W(n.morale/n.T.mor,0,1))*(n.disorder>0?.7:1)*(n.form==="square"?1.15:n.form==="loose"?.75:1);function jh(n){for(let e of I){if(e.side!=="w"||!e.busy||e.order==="rout"||e.gone)continue;let t=null,i=13;for(let u of I)if(u.side==="b"&&u.busy&&u.order!=="rout"&&!u.gone){let d=S(u.cx-e.cx,u.cz-e.cz);d<i&&(i=d,t=u)}if(!t)continue;let s=t.cx-e.cx,r=t.cz-e.cz,o=S(s,r)||1,a=(F.y(e.cx,e.cz)-F.y(t.cx,t.cz))*.12,l=W(Math.log(oo(e)/Math.max(.1,oo(t)))*.55+a,-.6,.6)*(.7+.5*Math.sin(b*1.3+e.id)),h=s/o*l*n,c=r/o*l*n;for(let u of[e,t]){for(let d of u.men)d.x+=h,d.z+=c;u.x+=h,u.z+=c,u.order==="hold"&&(u.gx+=h,u.gz+=c)}if(Math.abs(l)>.22&&Math.random()<n*2){let u=l>0?t:e;u.morale-=.35}if(e.dT=(e.dT||0)-n,e.dT<0){e.dT=E(.25,.5);let u=e.men[Math.random()*e.men.length|0];u&&ne.fx.dust({x:(u.x+t.cx)/2,y:u.y,z:(u.z+t.cz)/2},2,1.5)}}}function Jh(n,e){let t=n.men.length;if(!t)return;let i=0,s=0,r=0;for(let m of n.men)i+=m.x,s+=m.z,m.foe&&m.near&&r++;let o=i/t,a=s/t;n.cx=o,n.cz=a,r>t*.12&&(n.eng=b);let l=b-n.eng<1.2;n.busy=l,n.disorder=Math.max(0,n.disorder-e);let h=F.wood(o,a)||!n.mt&&F.grass(o,a),c=1e9;for(let m of I)m.side!==n.side&&m.men.length&&(c=Math.min(c,S((m.cx??m.x)-o,(m.cz??m.z)-a)));n.rdy=c<(n.rdy?34:28)&&!n.hidden||l||n.form==="square";let u=n.hidden;if(n.cover=h,n.hidden=h&&n.order!=="rout"&&!l&&b-n.shot>7&&c>13&&!(n.run&&n.spd>2.5&&c<40),u&&!n.hidden&&n.order==="attack"&&(n.ambush=b),u&&!n.hidden&&n.side!==L&&c<40&&V==="fight"&&qe("Ambush",n,!0),n.trig&&n.order==="hold"&&c<46){let m=n.trig;_u(n,m),n.run=!0,n.side===L&&qe("Now",n),J("yell"+(1+Math.random()*4|0),n,.8,1)}l||(n.morale=Math.min(n.T.mor*(.55+.45*t/n.n0)+12,n.morale+e*1.6));let d=I.find(m=>m.side===n.side&&m.type==="guard");if(d&&d.men[0]?.kind==="king"&&S(d.x-n.x,d.z-n.z)<22&&(n.morale+=e*.9),n.order==="rout"){let m=n.side==="w"?1:-1;if(n.gx=n.x,n.gz=m*(ue+20),n.x=o,n.z=a,n.morale>48&&c>26&&t>n.n0*.25&&(n.order="hold",n.x=o,n.z=a,$e(n),n.disorder=6,qe("Rallied",n,n.side!==L)),Math.abs(a)>ue+8){n.gone=!0,n.fled=t;for(let v of n.men)v.out=!0}return}if(n.morale<18&&b>3){n.order="rout",n.run=!0,n.foe=null,n.feint=0;for(let m of n.men)m.foe=null,m.near=!1;qe(n.side===L?"Your men break":"They break",n,n.side===L),J("yell"+(1+Math.random()*4|0),n,.8,.9);for(let m of I)m.side===n.side&&m!==n&&S(m.x-n.x,m.z-n.z)<26&&(m.morale-=9);return}let f=n.gx,p=n.gz,x=n.gyaw,y=!0;if(n.leash&&n.order==="attack"&&!l&&n.post&&S(n.x-n.post.x,n.z-n.post.z)>36*n.leash&&$e(n),n.order==="attack"){let m=n.foe;if(!m||!B(m)||m.hidden&&b-m.seen>4){let M=pe(n);M&&S(M.x-n.x,M.z-n.z)<34?n.foe=M:($e(n),n.x=o,n.z=a,n.gx=o,n.gz=a);return}m.hidden||(m.seen=b);let v=S(m.x-n.x,m.z-n.z);if(x=Math.atan2(m.x-n.x,m.z-n.z),n.only&&n.ammo<=0){$e(n),qe(n.siege||n.C==="gun"?"Out of powder":"Out of arrows",n,n.side===L),n.dry=1;return}if(n.C==="harch"&&n.ammo>0&&!l&&!n.melee){let M=Math.atan2(n.x-m.x,n.z-m.z),w=v<21?.35:.62,g=27;f=W(m.x+Math.sin(M+w)*g,-_e,_e),p=W(m.z+Math.cos(M+w)*g,-ue,ue),n.run=!0}else n.type==="bow"&&n.ammo>0&&!n.melee&&v<n.T.range-5&&!l?(n.gx=n.x,n.gz=n.z,y=!1,n.gyaw=x):(f=m.x,p=m.z,n.C==="jav"&&b<(n.hold||0)&&(y=!1),v<(n.mt?34:n.C==="pike"||n.C==="jav"&&n.jv?0:17)&&(n.run||J("yell"+(1+Math.random()*4|0),n,.9,E(.85,1)),n.run=!0),(v<2.5||l)&&(y=!1));b-m.feint<9&&m.order==="feint"&&(n.disorder=8)}if(n.order==="feint"&&(S(n.gx-n.x,n.gz-n.z)<1.5||b-n.feint>11)){let v=pe(n);n.feint=0,v&&S(v.x-n.x,v.z-n.z)<45?(ae(n,v,!0),n.turned=b,qe("About turn",n,n.side!==L),J("yell1",n,1,1)):$e(n)}if(y&&!(l&&n.order!=="feint"&&n.order!=="move")){let m=f-n.x,v=p-n.z,M=S(m,v);if(M>.4){let w=Math.atan2(m,v),g=Re(w-n.yaw),T=n.order!=="feint"&&M<6&&Math.abs(g)>1.8,C=(n.mt?1.5:1.1)*e;T||(n.yaw+=W(g,-C,C));let R=(F.y(n.x+m/M*2,n.z+v/M*2)-F.y(n.x,n.z))/2,D=n.lag||0,k=(n.run?n.T.run:Math.min(n.T.walk,n.cap||99))*(1-W(R*1.4,-.12,.4))*(F.wood(n.x,n.z)?n.mt?.45:.8:F.wet(n.x,n.z)?n.mt?.5:.55:1)*(Math.abs(g)>.9&&!T?.25:1)*(D>4?.3:D>2.2?.65:1);n.spd+=(Math.min(k,M*1.6+.3)-n.spd)*Math.min(1,e*2),n.x+=m/M*n.spd*e,n.z+=v/M*n.spd*e}else{n.spd=0;let w=Re(x-n.yaw);n.yaw+=W(w,-e*1.1,e*1.1),n.order==="move"&&Math.abs(w)<.1&&(n.order="hold")}}else{n.spd*=.9;let m=Re(x-n.yaw);n.order==="attack"&&(n.yaw+=W(m,-e*.9,e*.9)),l&&(n.x+=(o-n.x)*e*.8,n.z+=(a-n.z)*e*.8,n.order==="hold"&&(n.gx=n.x,n.gz=n.z))}if(n.st){if(n.then&&n.order==="hold"){let m=n.then;n.then=null,go(n,m)}Bh(n),Lh(n)}else if(n.order==="hold"&&!l&&n.type!=="bow"&&n.C!=="harch"){let m=pe(n,!0);m&&S(m.x-n.x,m.z-n.z)<(n.hidden?9:13)&&ae(n,m,!0)}if(n.C==="jav"&&n.type!=="bow"&&n.jv>0&&!l&&n.order!=="feint"&&n.order!=="hide"&&b-(n.jT||-9)>2.5){let m=n.order==="attack"?n.foe:pe(n,!0),v=m?S(m.x-n.x,m.z-n.z):99;if(v<n.T.range&&v>5){n.jv--,n.jT=b,n.hold=b+1.7,n.aim=m,n.gyaw=Math.atan2(m.x-n.x,m.z-n.z);for(let M of n.men)M.draw=b+E(0,.45);J("yell"+(1+Math.random()*4|0),n,.8,.9)}}if(n.C==="harch"&&(n.aim=null,n.ammo>0&&!l&&n.order!=="hide")){let m=null,v=n.T.range;for(let w of I)if(w.side!==n.side&&!w.hidden&&w.men.length&&w.order!=="rout"){let g=S(w.x-n.x,w.z-n.z);g<v&&(v=g,m=w)}let M=Ls(n);if(M&&(n.main||n.dash)&&(m=M),n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&c>26&&!n.main||(n.aim=m),n.aim&&b-(n.volley||-9)>Us(n)){n.volley=b,n.ammo--,Ds(n);for(let w of n.men)w.draw||(w.draw=b+E(0,1.6))}}if(n.siege)Qh(n,l);else if(n.type==="bow"&&n.ammo>0&&!l&&!n.melee&&n.spd<.4&&n.order!=="feint"&&n.order!=="hide"){let m=Ls(n);if(!m||S(m.x-n.x,m.z-n.z)>n.T.range+6){m=null;let v=n.T.range+W((F.y(n.x,n.z)-2)*1.5,0,10);for(let M of I)if(M.side!==n.side&&!M.hidden&&M.men.length&&M.order!=="rout"){let w=S(M.x-n.x,M.z-n.z);w<v&&!(M.busy&&w>24&&n.side===L&&!1)&&(v=w,m=M)}}if(n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&c>30&&!n.main&&!n.dash&&(m=null),n.aim=m,m){n.gyaw=Math.atan2(m.x-n.x,m.z-n.z);let v=Re(n.gyaw-n.yaw);if(n.yaw+=W(v,-e*.8,e*.8),b-(n.volley||-9)>Us(n)){n.volley=b,n.ammo--,n.vn++,Ds(n);let M=n.C==="gun";for(let w of n.men)(!M||an[w.kind]||((n.sl?.[w.i]?.[2]||0)&1)!==(n.vn&1)||(n.sl?.[w.i]?.[2]||0)===1)&&(w.draw=b+(M?.05+.6*W(.5+(n.sl?.[w.i]?.[0]||0)*(n.vn&1?1:-1)/14,0,1)+E(0,.07):E(0,.5)))}}}else n.C!=="harch"&&!(n.C==="jav"&&b<(n.hold||0))&&(n.aim=null)}var Kh=(n,e)=>{let t=(e?1:-1)*(n.pow?3:4.4),i=Math.cos(n.yaw),s=Math.sin(n.yaw);return[n.x+t*i,n.z-t*s]};function Qh(n,e){if(n.aim=null,e||n.ammo<=0||n.spd>.3||n.order==="rout")return;let t=Ls(n),i=t?S(t.x-n.x,t.z-n.z):1e9;if(!t||i>n.T.range+4||i<13){t=null;let r=1e9;for(let o of I)if(o.side!==n.side&&!o.hidden&&o.men.length&&o.order!=="rout"){i=S(o.x-n.x,o.z-n.z);let a=i-o.men.length*1.2+(o.busy?40:0);i<n.T.range&&i>13&&a<r&&(r=a,t=o)}}if(!t||n.hidden&&(n.sneak||!n.st)&&n.order==="hold"&&!n.main)return;n.aim=t,n.gyaw=Math.atan2(t.x-n.x,t.z-n.z);let s=Re(n.gyaw-n.yaw);if(n.yaw+=W(s,-.012,.012),!(Math.abs(s)>.12))for(let r=0;r<2;r++)n.gt||=[b+E(1,2),b+E(3,5)],!(b<n.gt[r]||n.men.length<(r?4:1))&&(n.gt[r]=b+Us(n)*E(.9,1.15),n.ammo--,r&&Ds(n),eu(n,r,t))}function eu(n,e,t){let i=t.men;if(!i.length)return;let s=i[Math.random()*i.length|0],[r,o]=Kh(n,e),a=Math.atan2(s.x-r,s.z-o),l=S(s.x-r,s.z-o),h=(l*.035+.4)*(n.rapid?1.6:1),c=n.pow?l/62+.12:W(l/22,1.4,4.2),u=s.x+s.vx*c+E(-h,h),d=s.z+s.vz*c+E(-h,h),f=F.y(r,o)+(n.pow?1:4.6),p=F.y(u,d)+.3,x=r+Math.sin(a)*(n.pow?1.6:0),y=o+Math.cos(a)*(n.pow?1.6:0),m={x,y:f,z:y,vx:(u-x)/c,vz:(d-y)/c,vy:(p-f)/c+4.9*c,t:0,tt:c,side:n.side,by:null,k:n.pow?3:4,big:n.T.great};Ye.push(m),n.shot=b,n.kick=n.kick||[0,0],n.kick[e]=1,$&&L==="w"&&Ze.push(["a",...[x,f,y,m.vx,m.vy,m.vz,c].map(v=>+v.toFixed(2)),m.k,n.id,e]),tu(m,a)}function tu(n,e){if(n.k===3){let t=Math.sin(e),i=Math.cos(e),s=ne.fx;for(let r=0;r<5;r++)s.emit(1,{x:n.x+t*r*.4,y:n.y,z:n.z+i*r*.4,vx:t*7,vz:i*7,dr:4,life:E(.09,.17),s0:.7-r*.1,s1:1.4-r*.2,a:1.1,c:[5,2.7,1]});for(let r=0;r<9;r++)s.emit(0,{x:n.x+t*r*.45,y:n.y+E(-.1,.2),z:n.z+i*r*.45,vx:t*E(2,8)+.3,vy:E(.2,.8),vz:i*E(2,8)-.2,dr:2,life:E(4.5,9),s0:1.1,s1:E(6,11),a:E(.45,.68),c:[.8,.78,.74],w:E(-.2,.2)});J("boom",{x:n.x,z:n.z},1,E(.85,1.05),.08)}else J("swing1",{x:n.x,z:n.z},.9,.45,.1),J("slam",{x:n.x,z:n.z},.6,.7,.1)}function nu(n){{let r=ne.fx,o=F.y(n.x,n.z),a=S(n.vx,n.vz)||1,l=n.vx/a,h=n.vz/a;for(let u=0;u<16;u++){let d=E(.3,1);r.emit(0,{x:n.x,y:o+.2,z:n.z,vx:l*E(0,5)+E(-2.4,2.4),vy:E(4,11)*d,vz:h*E(0,5)+E(-2.4,2.4),g:11,dr:.5,life:E(.8,1.5),s0:E(.35,.7),s1:E(1,2.2),a:E(.6,.9),c:u%3?[.27,.19,.11]:[.42,.32,.2]})}for(let u=0;u<9;u++)r.emit(0,{x:n.x+E(-.8,.8),y:o+.4,z:n.z+E(-.8,.8),vx:l*E(0,2)+E(-1.6,1.6),vy:E(.6,2.2),vz:h*E(0,2)+E(-1.6,1.6),dr:1.4,life:E(2.2,4.2),s0:1,s1:E(4,7),a:E(.25,.42),c:du});let c=S(n.x-ne.camera.position.x,n.z-ne.camera.position.z);c<70&&(bi=Math.max(bi,.28*(1-c/70)))}if(J("slam",n,.9,n.k===3?1.1:.75,.05),$&&L==="b")return;let e=(n.k===3?1.9:2.9)*(n.big?1.45:1),t=S(n.vx,n.vz)||1,i=new Set,s=(r,o,a)=>zt(r,o,e,l=>{if(l.dead||l.r.side===n.side||i.has(l))return;let h=S(l.x-r,l.z-o);if(!(h>e)&&(i.add(l),!(on>1&&Math.random()>1.08/on))){if(l.r.mt||(l.shove=n.k===3?6:5),ln(l,(n.k===3?170:200)*a*(1-h/e*.55)*(F.cover(l.x,l.z)?.6:1)*(n.side==="b"&&!$?[.7,.9,1.05,1.15][de]:1),null,{x:n.x-n.vx,z:n.z-n.vz}),l.dead){let c=I.find(u=>u.siege&&u.side===n.side);c&&(c.kills=(c.kills||0)+1)}l.r.morale-=1.6,l.r.hitT=b,l.r.hitBy=I.find(c=>c.siege&&c.side===n.side&&B(c))}});if(s(n.x,n.z,1),n.k===3)for(let r=1;r<4;r++)s(n.x+n.vx/t*r*2,n.z+n.vz/t*r*2,1-r*.2);for(let r of I)r.side!==n.side&&!r.gone&&S(r.x-n.x,r.z-n.z)<8&&(r.morale-=2.2)}function iu(n,e,t){n.t+=t*n.w,n.mix<1&&(n.mix=Math.min(1,n.mix+t/n.fade)),n.busy-=t,n.cd-=t,n.pt+=t;let i=e.T,s=e.order==="rout";if((!e.sl||e.slf!==e.form||e.sln!==e.men.length)&&(e.sl=mo(e),e.slf=e.form,e.sln=e.men.length,e.men.forEach((y,m)=>y.i=m),e.reform=b),n.look-=t,V==="fight"&&!s&&n.look<=0){n.look=E(.25,.5),n.foe&&(n.foe.dead||n.foe.r.gone)&&(n.foe=null);let y=e.order==="feint"||e.order==="move"&&!e.busy?0:e.order==="attack"?e.C==="harch"&&e.ammo>0&&!e.busy?3:e.mt?12:9:e.busy?7:4.5,m=null,v=y;y&&!(e.type==="bow"&&e.ammo>0&&!e.busy&&e.order!=="attack"&&y>4.5)&&zt(n.x,n.z,y,M=>{if(M.r.side===e.side||M.dead)return;let w=S(M.x-n.x,M.z-n.z)+(M.n||0)*.9;M===n.foe&&(w-=.8),w<v&&(v=w,m=M)}),n.foe&&(n.foe.n=Math.max(0,(n.foe.n||0)-1)),n.foe=m,m&&(m.n=(m.n||0)+1)}let r=0,o=0,a=e.yaw,l=n.foe;n.near=!1;let h=e.sl[n.i]||[0,0],c=Math.cos(e.yaw),u=Math.sin(e.yaw),d=(e.run||e.busy||s?i.run:i.walk*1.35)*n.sp;if(s){let y=e.side==="w"?1:-1;r=Math.sin(n.k*7.3)*.5*d,o=y*d,a=Math.atan2(r,o)}else if(l){let y=l.x-n.x,m=l.z-n.z,v=S(y,m)||.01,M=an[n.kind]?1.3:l.r.mt?Math.max(i.reach,1.7):i.reach;if(a=Math.atan2(y,m),v>M){let w=Math.min(i.run*n.sp,v>5?99:1.2+(v-M)*2.2+(e.mt?3:0));r=y/v*w,o=m/v*w}!e.mt&&v>M+.4&&v<4.2&&b-(l.aT||-9)<.7&&b-(l.bT||-9)<.7&&l.a_!==n&&l.b_!==n&&(r=o=0,n.near=!0),v<M+.5&&(n.near=!0,l.a_===n||b-(l.aT||-9)>.7?(l.a_=n,l.aT=b):(l.b_===n||b-(l.bT||-9)>.7)&&(l.b_=n,l.bT=b),n.cd<=0&&n.busy<=0&&su(n,l))}else{let y=e.x+h[0]*c+h[1]*u,m=e.z-h[0]*u+h[1]*c,v=F.clear(y,m,.55),M=(v?v.x:y)-n.x,w=(v?v.z:m)-n.z,g=S(M,w);if(n.off_=g,n.i===0&&(e.lag=0),e.lag=Math.max(e.lag||0,g),g>.12&&!(n.busy>0&&n.kind!=="mounted")){let T=Math.min(d*(g>2?1.25:1),g*2.4+e.spd*.9);r=M/g*T,o=w/g*T,S(r,o)>.9&&(g>.7||e.spd>.8)&&(a=Math.atan2(r,o))}else e.form==="square"&&(a=Math.atan2(y-e.x,m-e.z))}if(n.wp){let y=n.wp.x-n.x,m=n.wp.z-n.z,v=S(y,m),M=Math.max(S(r,o),1.4);v<.7||b>n.wp.t||l&&n.near||S(r,o)<.3?n.wp=null:(r=y/v*M,o=m/v*M,n.near||(a=Math.atan2(r,o)))}if(n.thru>b){let y=(n.thru-b)/1.25,m=Math.max(3.4,i.run*(.45+.55*y));r=Math.sin(n.td)*m,o=Math.cos(n.td)*m,a=n.td,zt(n.x+Math.sin(n.td)*1.1,n.z+Math.cos(n.td)*1.1,1.5,v=>{if(v.dead||v.r.side===e.side||n.tn<1||n.ts.has(v)||S(v.x-n.x-Math.sin(n.td)*1.1,v.z-n.z-Math.cos(n.td)*1.1)>1.5)return;if(n.ts.add(v),v.r.form==="square"||v.r.mt||v.r.T.hz&&Math.abs(Re(n.td+Math.PI-v.yaw))<1){n.thru=0;return}n.tn--;let M=Math.sin(n.td),w=Math.cos(n.td),g=Math.sign((v.x-n.x)*w-(v.z-n.z)*M)||1;v.vx+=M*5+w*g*3.5,v.vz+=w*5-M*g*3.5,v.shove=6.5,v.r.morale-=.5,!v.lead&&Math.random()<.42&&ln(v,60,n,n),!v.dead&&v.busy<=0&&(fe(v,"impact",.06),v.busy=.6),ne.fx.dust(v,3,1)})}let f=e.mt?e.busy?1.95:1.35:e.busy?.98:.62;zt(n.x,n.z,f+.5,y=>{if(y===n||y.dead)return;let m=n.x-y.x,v=n.z-y.z,M=S(m,v)||.01,w=y.r.mt&&!e.mt?1:f;if(M<w){let g=(w-M)*(y.r.mt&&!e.mt?5:3);r+=m/M*g,o+=v/M*g}}),n.busy>0&&n.kind!=="mounted"&&(r*=.15,o*=.15);let p=Math.min(1,t*(e.mt?3:7));n.vx+=(r-n.vx)*p,n.vz+=(o-n.vz)*p;{let y=F.wet(n.x,n.z)?.62:1;n.x+=n.vx*t*y,n.z+=n.vz*t*y}{let y=F.clear(n.x,n.z,.4);if(y){n.x=y.x,n.z=y.z;let m=S(r,o);if(!n.wp&&m>.7){let v=y.o,M=e.mt?1.5:.95,w=n.x+r/m*26,g=n.z+o/m*26,T=1e9;for(let[C,R]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let D=C*(v.hw+M),k=R*(v.hd+M),G=v.x+D*v.c+k*v.n,ie=v.z-D*v.n+k*v.c,se=S(G-n.x,ie-n.z),Ve=y.side?Math.sign(y.u)===C:0,kt=y.side?0:Math.sign(y.w)===R;if(se<1.1||!(Ve||kt))continue;let gt=se+S(G-w,ie-g);gt<T&&(T=gt,n.wp={x:G,z:ie,t:b+7})}}}}n.y=F.y(n.x,n.z),n.yaw+=Re(a-n.yaw)*Math.min(1,t*(e.mt?4:8)),!l&&!s&&e.spd<.25&&n.off_<.55&&S(n.vx,n.vz)<1.1&&(n.vx=n.vz=0);let x=S(n.vx,n.vz);if(n.v=x,n.go=n.go?x>.28:x>.62,n.draw&&b>n.draw){let y=e.aim&&!l&&!e.busy,m=b-n.draw,v=n.kind==="queen"?"bow":n.C||"none";v==="gun"&&y&&x<.6?(n.ds!==n.draw&&(n.ds=n.draw,fe(n,"aim",.2),n.busy=2,n.w=1),m>.92&&!n.sent&&(n.sent=1,fe(n,"fire",.03),lu(n,e.aim),n.shotT=b),m>1.8&&(n.draw=0,n.sent=0)):v==="jav"&&y?(n.ds!==n.draw&&(n.ds=n.draw,fe(n,"throw",.15),n.busy=1.45,n.w=1),m>.74&&!n.sent&&(n.sent=1,Ts(n,e.aim,n.r.wpn==="dart"?2:1)),m>1.45&&(n.draw=0,n.sent=0)):v==="harch"&&y?(n.ds!==n.draw&&(n.ds=n.draw,fe(n,x>1.5?"rshoot":"shoot",.2,0),n.busy=2.15,n.w=1),m>1.5&&!n.sent&&(n.sent=1,Ts(n,e.aim)),m>2.15&&(n.draw=0,n.sent=0)):(v==="bow"||v==="longbow")&&y&&x<.6?(n.ds!==n.draw&&(n.ds=n.draw,fe(n,"draw",.2),n.busy=2.5),m>.95&&n.clip==="draw"&&fe(n,"aim",.2),m>1.7&&!n.sent&&(n.sent=1,Ts(n,e.aim)),m>2.5&&(n.draw=0,n.sent=0)):(n.ds===n.draw&&(n.busy=Math.min(n.busy,0)),n.draw=0,n.sent=0)}(n.busy<=0||n.kind==="mounted"&&!n.near&&n.busy<=0)&&(n.w=1,n.kind==="mounted"?(n.go&&x>.9?(fe(n,n.C==="lance"&&e.run&&e.order==="attack"&&e.rdy?"couch":"run",.2),n.w=W(x/8,.55,1.15)):fe(n,"idle",.3),x>4&&(n.st=(n.st||E(0,.4))-t,n.st<0&&(n.st=.45,ne.fx.dust(n,x>7?2:1,x>7?1.15:.7),J("gallop",n,.5,1.05,1.3)))):n.go&&x>(n.clip==="run"?2.2:2.8)?(fe(n,"run",.16),n.w=W(x/3.4,.62,1.5)):n.go?(fe(n,qh(n,e),.2),n.w=W(x/1.45,.22,1.6)):fe(n,Xh(n,e),.3))}var st=null;function su(n,e){let t=Es[n.kind]||Es[n.C]||Es.gun,i=n.r,s=n.v||0,r=(i.mt?W((s-4)/5,0,1)*1.8*(i.T.ch||1):s>2.8?.45:0)*(b-(i.turned||-99)<9?1.35:1),o=i.mt&&s>4?"charge":t[Math.random()*t.length|0],a=Math.min(1.5,Wh(n,o));fe(n,o,.1),n.busy=a*.92,n.w=1,n.cd=a+E(.4,1.5),o==="charge"&&b-(n.thru||-9)>5&&(n.thru=b+1.25,n.td=n.yaw,n.tn=on>1?1:3,n.ts=new Set),Tn.push([b+(n.kind==="king"?.55:o==="chop"?.62:.5),n,e,r]),Math.random()<.5&&J("swing"+(1+Math.random()*2|0),n,.35,E(.8,1.2),.1)}var Tn=[],Fs=-99,_o=0;function ru(n,e,t){if(n.dead||e.dead||S(n.x-e.x,n.z-e.z)>Math.max(3,n.r.T.reach+1.1))return;let i=n.r,s=e.r,r=Math.abs(Re(Math.atan2(n.x-e.x,n.z-e.z)-s.yaw)),o=s.form==="square",a=i.T.atk/s.T.arm*(n.lead?1.7:1),l=1;if(!o&&r>2.2?l=1.9:!o&&r>1.25&&(l=1.45),a*=l,s.mt&&(a*=i.T.hz||1),i.C==="pike"&&S(n.x-e.x,n.z-e.z)<1.5&&(a*=.6),i.type==="horse"&&s.T.hz&&r<1.1&&s.order!=="rout"&&(a*=1/s.T.hz,t/=s.T.hz),l>1.3&&(b-(s.flanked??-99)>12&&qe(l>1.6?"Struck from behind":"Flanked",s,s.side===L),s.flanked=b,s.morale-=.9*(l-.6)),i.type==="horse"&&(o?a*=.45:(s.type==="bow"||s.form==="loose")&&(a*=1.6),F.cover(e.x,e.z)&&(t*=.4),t>.5&&!o)){let h=Math.sin(n.yaw),c=Math.cos(n.yaw),u=s.T.hz&&r<1.1?.4:1;s.morale-=2.2,e.vx+=h*7*u,e.vz+=c*7*u,e.shove=5.5*u*Math.min(1.4,t);let d=0;zt(e.x,e.z,2.1,f=>{if(f===e||f.r.side===i.side||f.dead||d>3)return;d++;let p=f.x-n.x,x=f.z-n.z,y=S(p,x)||1;f.vx+=(h*3+p/y*3)*u,f.vz+=(c*3+x/y*3)*u,f.shove=3*u,f.busy<=0&&(fe(f,"impact",.06),f.busy=.5),!f.lead&&Math.random()<.22*u&&ln(f,34*t,n,n)}),J("slam",e,.9,E(.85,1.1),.12),ne.fx.dust(e,9,1.5),S(e.x-It.x,e.z-It.z)<26&&ws(It.z0)<85&&(bi=Math.max(bi,.14),!$&&b-Fs>22&&(Fs=b,_o=1.5)),ws(It.z0)<60&&ne.fx.sparks({x:e.x,y:e.y+1.2,z:e.z},8,.8)}s.type==="horse"&&i.form==="square"&&(a*=1.6),i.form==="wedge"&&t>.3&&(a*=1.2),b-i.ambush<12&&(a*=1.35,s.shock!==i.ambush&&(s.shock=i.ambush,s.morale-=18,s.disorder=6,qe(i.side===L?"Ambush":"They were waiting",s,s.side===L))),s.disorder>0&&(a*=1.4),a*=1+W((n.y-e.y)*.1,-.15,.22),a*=1+t,s.order==="rout"&&(a*=1.7),i.side==="b"&&!$&&(a*=[.86,1.12,1.2,1.32][de]*(s.st==="attack"||s.order==="attack"&&s.st!=="hold"?.78:1.12)),Math.random()<.62?(ln(e,15*a*E(.7,1.3),n,n),J("hit",e,.5,E(.8,1.1),.1)):(J("clash"+[1,3,5,7][Math.random()*4|0],e,.5,E(.85,1.15),.09),ws(It.z0)<34&&ne.fx.sparks({x:(n.x+e.x)/2,y:e.y+1.3,z:(n.z+e.z)/2},5,.55)),t>.7&&ne.fx.dust(e,2,.7)}var ao=[27,19,22],ou=[34,78,52];function Ts(n,e,t=0){let i=e.men;if(!i.length)return;let s=i[Math.random()*i.length|0],r=S(s.x-n.x,s.z-n.z),o=r*(t===1?.05:.035)+(t?.25:.5)+(n.r.rapid?r*.03:0),a=r/ao[t]+.1,l=s.x+s.vx*a+E(-o,o),h=s.z+s.vz*a+E(-o,o),c=n.y+(n.r.mt?2.6:t?1.7:1.5),u=F.y(l,h)+.3,d=W(r/(ao[t]-3),.35,2.8);Ye.length>260&&Ye.shift(),$&&L==="w"&&Ze.push(["a",...[n.x,c,n.z,(l-n.x)/d,(u-c)/d+4.9*d,(h-n.z)/d,d].map(f=>+f.toFixed(2)),t]),Ye.push({x:n.x,y:c,z:n.z,vx:(l-n.x)/d,vz:(h-n.z)/d,vy:(u-c)/d+4.9*d,t:0,tt:d,side:n.r.side,by:n,k:t}),n.r.shot=b,J(t?"swing"+(1+Math.random()*2|0):"bow",n,.5,t?E(.6,.8):E(.9,1.15),.07)}function au(n,e,t,i){let s=Math.sin(i),r=Math.cos(i),o=n+s*1.35,a=t+r*1.35,l=e+1.42,h=ne.fx,c=S(n-ne.camera.position.x,t-ne.camera.position.z)<45;for(let u=0;u<3;u++)h.emit(1,{x:o+s*u*.22,y:l,z:a+r*u*.22,vx:s*5,vz:r*5,dr:4,life:E(.07,.13),s0:.3-u*.06,s1:.62-u*.12,a:1.1,c:[5,2.7,1]});h.emit(1,{x:n+s*.35,y:l+.06,z:t+r*.35,vy:.6,life:.12,s0:.14,s1:.26,a:.9,c:[4,2.2,.9]}),c&&h.sparks({x:o,y:l,z:a},5,.5);for(let u=0;u<3;u++)h.emit(0,{x:o+s*u*.35,y:l,z:a+r*u*.35,vx:s*E(1.6,4.2)+.25,vy:E(.1,.45),vz:r*E(1.6,4.2)-.15,dr:2.2,life:E(3.8,7),s0:.5+u*.15,s1:E(3.2,5.6),a:E(.42,.62),c:[.8,.78,.74],w:E(-.25,.25)});J("musket"+(1+Math.random()*3|0),{x:n,z:t},1,E(.86,1.14),.045)}function lu(n,e){if(!e.men.length)return;let t=null,i=1e9;for(let o=0;o<5;o++){let a=e.men[Math.random()*e.men.length|0],l=S(a.x-n.x,a.z-n.z);l<i&&(i=l,t=a)}let s=Math.atan2(t.x-n.x,t.z-n.z);if(au(n.x,n.y,n.z,s),$&&L==="w"&&Ze.push(["g",+n.x.toFixed(1),+n.y.toFixed(1),+n.z.toFixed(1),+s.toFixed(2)]),n.r.shot=b,t.bare){ne.fx.dust({x:t.x,y:F.y(t.x,t.z),z:t.z},1,.4);return}let r=W(.56-i*.0098,.05,.5)*(n.r.rapid?.68:1)*(e.form==="loose"?.7:e.form==="square"?1.15:1)*(F.wood(t.x,t.z)?.5:F.cover(t.x,t.z)?.6:1)*(n.r.side==="b"&&!$?[.7,.92,1.05,1.15][de]:1);e.morale-=.35,Math.random()<r?(ln(t,92/Math.sqrt(t.r.T.arm)*E(.75,1.25),n,n),e.morale-=.8,J("hit",t,.4,E(.8,1),.1),t.kind==="mounted"&&ne.fx.dust(t,2,.7)):Math.random()<.5&&ne.fx.dust({x:t.x+E(-1.5,1.5),y:t.y,z:t.z+E(-1.5,1.5)},1,.35)}function Mo(n){for(let e=Tn.length-1;e>=0;e--)if(Tn[e][0]<=b){let t=Tn.splice(e,1)[0];ru(t[1],t[2],t[3])}for(let e=Ye.length-1;e>=0;e--){let t=Ye[e];if(t.t+=n,t.stuck){t.t>t.stuck&&Ye.splice(e,1);continue}if(t.x+=t.vx*n,t.z+=t.vz*n,t.vy-=9.8*n,t.y+=t.vy*n,t.t>=t.tt||t.y<F.y(t.x,t.z)){if(t.k>2){nu(t),Ye.splice(e,1);continue}if($&&L==="b"){t.stuck=t.t+16,t.y=F.y(t.x,t.z)+.16;continue}let i=null,s=1.05;if(zt(t.x,t.z,1.4,r=>{if(r.r.side===t.side||r.dead)return;let o=S(r.x-t.x,r.z-t.z);o<s&&(s=o,i=r)}),i){let r=F.wood(i.x,i.z)?.45:F.cover(i.x,i.z)?.55:1;Math.random()<r&&(ln(i,ou[t.k||0]/i.r.T.arm*E(.6,1.3)*(t.side==="b"&&!$?[.75,.95,1.05,1.15][de]:1),t.by,null),i.r.morale-=t.k?.9:.35,J("hit",i,t.k?.6:.35,t.k?.9:1.2,.12)),Ye.splice(e,1)}else t.stuck=t.t+9,t.y=F.y(t.x,t.z)+.16,J("arrow",t,.3,E(.9,1.2),.15)}}}function mt(n){let e=0;for(let t of I)t.side===n&&!t.gone&&t.order!=="rout"&&(e+=t.men.length);return e}var sn=n=>Hs&&!Rn.some(e=>e.r.side===n&&e.kind==="king"&&!e.dead);function cu(){let n=mt("w"),e=mt("b"),t=sn("w"),i=sn("b");if(!(!t&&!i&&n>Pt.w*.12&&e>Pt.b*.12&&n&&e)){st=t!==i?i?"w":"b":e<n?"w":"b",V="over";for(let s of I)if(s.side!==st&&!s.gone&&s.men.length)s.order="rout",s.run=!0;else if(s.side===st){s.order="hold",s.foe=null;for(let r of s.men)r.foe=null}Is=1,J("yell2",{x:It.x,y:2,z:It.z},1,1),$&&L==="w"&&$.send({t:"end",won:st,lost:Cn}),uu()}}var lo=n=>n.p===6?"King":cn(n).toLowerCase();function hu(n){if($&&L==="b")return"";let e=r=>I.filter(o=>o.side===r&&o.kills).sort((o,a)=>a.kills-o.kills)[0],t=e(L),i=e(n),s=[];return sn(L)&&!sn(n)?s.push("Your King fell, and the army lost heart."):sn(n)&&!sn(L)?s.push("Their King fell, and his army ran."):s.push(st===L?"They lost too many men to go on.":"You lost too many men to go on."),t&&s.push(`Your ${lo(t)} did the most: ${t.kills} of theirs.`),i&&s.push(`Their ${lo(i)} hurt you the most: ${i.kills} of yours.`),s.join(" ")}function uu(){if(Si)return;wo(!0);let n=po(L),e=F;setTimeout(()=>{V==="over"&&F===e&&Eh(st===L,[Cn[L],Pt[L],Cn[n],Pt[n],hu(n)])},4200)}function fu(){let n=()=>I.filter(u=>u.side==="b"&&B(u)),e=()=>I.filter(u=>u.side==="w"&&B(u)&&!u.hidden),t=[3.2,2,1.2,.8][de],i=0,s=0,r=0,o=0,a=0,l=0,h=Math.random(),c=Math.random()<.5?-1:1;return u=>{if(i-=u,i>0)return;i=t;let d=n(),f=e();if(f.length&&(r=b),!d.length)return;let p=f.length?f.reduce((g,T)=>g+T.x,0)/f.length:0,x=f.length?f.reduce((g,T)=>g+T.z,0)/f.length:40,y=d.some(g=>g.type!=="bow"&&g.morale<g.T.mor*.85),m=d.some(g=>g.busy);!s&&(b>18-de*3||m||y||f.length&&Math.min(...f.map(g=>Math.min(...d.map(T=>S(T.x-g.x,T.z-g.z)))))<34)&&(s=b);let v=d.filter(g=>g.type==="foot"&&!g.wait),M=f.length?Math.min(...f.map(g=>g.z)):40;s&&!o&&de>0&&f.length&&(o=b,l=W(M-50,-ue+8,20));let w=v.filter(g=>g.z>l-7).length;o&&!a&&(w>=v.length*.8||b-o>34||v.some(g=>g.busy)||M-Math.max(...v.map(g=>g.z),-99)<24)&&(a=b);for(let g of d){if(g.busy&&g.type!=="horse")continue;let T=pe(g),C=T?S(T.x-g.x,T.z-g.z):99;if(g.hidden&&g.wait&&!(b-r>40)){(C<24||m&&(de>0||C<46)||b-s>55&&s)&&(g.wait=!1,T&&ae(g,T,!0));continue}if(T&&T.fled_&&b-T.fled_<5&&g.type==="foot"&&g.wary!==T.fled_&&(g.wary=T.fled_,Math.random()<[.05,.2,.4,.6][de]&&($e(g),g.waitT=b+E(5,11))),!(b<(g.waitT||0)&&!g.busy&&C>9)){if(T&&T.order==="feint"&&g.order==="attack"&&g.foe===T&&Math.random()<[.05,.15,.35,.6][de]){$e(g);continue}if(g.C==="harch"&&g.ammo>0&&(s||b>10)){T&&!(g.order==="attack"&&g.foe&&B(g.foe))&&ae(g,T,!0);continue}if(g.type==="bow"){C<14&&de>0&&!g.siege?ee(g,g.x,g.z-18,!0,0):g.siege&&g.ammo<=0||(g.ammo<=0&&s?T&&ae(g,T,!1):T&&C>g.T.range-7&&ee(g,g.x*.9+T.x*.1,Math.min(g.z+12,T.z-g.T.range+10),!1,0));continue}if(g.type==="horse"){if(g.order==="attack"&&g.foe&&B(g.foe)&&!(de>1&&g.busy&&b-(g.chT||0)>9))continue;if(de>1&&g.busy&&b-(g.chT||0)>9){g.chT=b+6,ee(g,g.x+(g.j%2?1:-1)*20,g.z-22,!0,0);continue}if(!s&&b<14)continue;if(de>0&&o&&b-a<(a?5:1e9)&&!g.busy&&C>26){let k=g.j%2?1:-1,G=k*62,ie=l-4;g.order!=="move"&&S(G-g.x,ie-g.z)>6&&ee(g,G,ie,!1,0);continue}if(g.order==="move"&&S(g.gx-g.x,g.gz-g.z)>6)continue;let R=g.j%2?1:-1;if(!g.went){g.went=1,ee(g,p+R*46,x-14,!1);continue}let D=f.filter(k=>k.form!=="square").sort((k,G)=>(k.siege?-44:k.type==="bow"?-30:k.busy?-20:0)+S(k.x-g.x,k.z-g.z)-((G.siege?-44:G.type==="bow"?-30:G.busy?-20:0)+S(G.x-g.x,G.z-g.z)))[0];D&&(g.chT=b,ae(g,D,!0));continue}if(!f.length&&g.type!=="foot"){if(g.order==="hold"&&!g.hidden+1&&s&&(g.type==="horse"||b-r>14)){let R=[...F.woods,...F.tall].filter(k=>Math.abs(k.x)<_e-6),D=R[Math.random()*R.length|0];ee(g,D.x,D.z,!1)}continue}if(g.type==="guard"){if(m&&b-s>16&&T&&C<40)ae(g,T,!1);else if(s&&C>32){let R=d.filter(D=>D.type==="foot");if(R.length){let D=R.reduce((G,ie)=>G+ie.z,0)/R.length,k=R.reduce((G,ie)=>G+ie.x,0)/R.length;S(k-g.x,D-16-g.z)>6&&ee(g,k,D-16,!1,0)}}continue}if(s){if(de>0&&g.form==="line"&&f.some(R=>R.type==="horse"&&S(R.x-g.x,R.z-g.z)<24&&R.spd>5)){g.form="square",$e(g),g.sqT=b;continue}if(g.form==="square")if(b-g.sqT>7)g.form="line";else continue;if(o&&!a&&C>22){g.order!=="move"&&g.z<l-5&&ee(g,g.x,l,!1,0);continue}if(o&&a&&T){if(g.order!=="attack"||!g.foe||!B(g.foe)){let R=f.slice().sort((D,k)=>Math.abs(D.x-g.x)*1.3+Math.abs(D.z-g.z)-Math.abs(k.x-g.x)*1.3-Math.abs(k.z-g.z))[0];ae(g,R,!1)}continue}if(T&&C<30)g.order!=="attack"&&ae(g,T,!1);else if(T){let R=f.slice().sort((D,k)=>Math.abs(D.x-g.x)*.8+Math.abs(D.z-g.z)-Math.abs(k.x-g.x)*.8-Math.abs(k.z-g.z))[0]||T;ee(g,g.x+(R.x-g.x)*.35,g.z+13,!1,0)}else if(g.order==="hold"){let R=[...F.woods,...F.tall].filter(k=>k.z>-20&&Math.abs(k.x)<_e-6),D=R[(g.i+(g.srch=(g.srch||0)+1))%R.length];ee(g,D.x,D.z,!1)}}}}}}var Gd=new Ae,Wd=In();var Xd=new ai,qd=new U,Yd=new Pe(In(),2.2);var $d=new U;var du=[.66,.57,.42];var An={sword:'<path d="M7 25 21 11l2.500-5.500L18 8 4 22M4 19l6 6M5 27l2-2"/><path d="M19 17h8v5c0 4-4 6-4 6s-4-2-4-6z"/>',spear:'<path d="M4 28 22 10M20 6l7-1-1 7-4 0-2-2z"/><path d="M6 6h9v6c0 5-4.500 7-4.500 7S6 17 6 12z"/>',pike:'<path d="M6 29V8M16 29V8M26 29V8M6 3l2 5H4zM16 3l2 5h-4zM26 3l2 5h-4z"/>',pole:'<path d="M10 29V3M10 8c8-3 12 1 13 5-4-1-8 0-13 4M10 8 5 12l5 2"/>',jav:'<path d="M4 25 24 9M22 6l5 1-1 5-3-1zM4 18 16 8M10 29l12-10"/>',gun:'<path d="M3 24l5-6 20-11 1 2L11 21l-4 6zM11 21l2 3M15 16l-1-3"/>',bow:'<path d="M8 4c12 3 17 12 20 20M8 4c3 8 12 18 20 20M5 27 21 11M21 11h-5m5 0v5"/>',horse:'<path d="M8 28c0-7 3-9 6-11l-6 2-3-3 7-8 2-4 3 4c7 1 9 8 9 20"/>',harch:'<path d="M4 28c0-6 2-8 5-10l-5 2-2-3 6-6 2-4 2 4c5 1 7 6 7 17M21 4c7 5 8 13 5 20M21 4l5 20M16 14h12"/>',siege:'<circle cx="11" cy="22" r="6"/><path d="M11 22 28 9M7 17 25 4l3 5M11 16v12M5 22h12"/>',treb:'<path d="M5 28 13 12l8 16M9 20h8M4 17 27 5M27 5v7M3 14l4 6"/>',elite:'<path d="M5 26c0-7 3-8 6-10l-5 2-3-3 6-8 2-4 3 4c6 1 8 7 8 19M20 6l2 4 4-5 3 6v4h-9z"/>',guard:'<path d="M5 24V10l6 6 5-9 5 9 6-6v14zM5 28h22"/>'};An.longbow=An.bow;An.lance=An.sabre=An.horse;var pu=[];var Ns=new Set,rn=n=>{if(n.up)return null;let e=I.find(t=>t!==n&&t.side===n.side&&t.c===n.c&&!t.up&&t.p===1!=(n.p===1));return e&&B(e)?e:null},mu=n=>{let e=rn(n);return e&&!Ns.has(n.c)&&!(V==="plan"&&S(e.x-n.x,e.z-n.z)>27)?e:null};var _i=!1,As=!1;var co=0;var gu=n=>n.side===L?co:1-co,cn=n=>{let e=gu(n)?7-n.c:n.c,t=xu(n);return n.p===6?"King":n.p===5?"Royal guard":`${n.p===1?e<3?"Left":e<5?"Centre":"Right":e<4?"Left":"Right"} ${bo(n).toLowerCase()}`},xu=n=>n.c,bo=n=>n.p===6?"King":n.p===5?"Royal":n.siege?n.pow?"Cannon":"Catapults":n.T.name==="Warriors"?"Warriors":n.type==="horse"?n.mt?n.C==="harch"?"Horse bows":"Horse":"Raiders":n.type==="bow"?n.C==="gun"?"Muskets":n.C==="jav"?"Javelins":n.C==="xbow"?"Crossbows":"Archers":"Foot";var yu=n=>n.order==="rout"?"Fleeing":n.busy?"Fighting":n.hidden?"Hidden":n.spd>.4?n.order==="attack"?"Closing in":"Marching":n.aim?n.dash?"Quick volley":n.rapid?"Rapid fire":"Shooting":V==="plan"?"Waiting":"Standing",ho="";function wo(n){let e=mt(L),t=mt(po(L)),i=[So,Os,fo&&fo.i,Q&&[Q.when,Q.do,Q.pick].join(),De.map(r=>r.st+(r.aim?.id??"")+(r.foe?.id??"")).join(),I.map(r=>r.side===L?r.rules.map(o=>o.when[0]+(o.off||0)).join(""):"").join(),Iu,Pu,V==="plan"?I.map(r=>r.first?1+(r.when||0):0).join(""):"",As,_i,De.map(r=>(r.rapid?1:0)+(r.dash?"d":r.main?"m":"")).join(),Ns.size,V,ks[L],b<26,Ps,Is,eo,e,t,De.map(r=>r.id+r.form+r.order+yu(r)+r.ammo),I.map(r=>r.men.length+":"+(r.morale/8|0)+r.order+r.hidden).join()].join();if(!n&&i===ho)return;ho=i,z("nw").textContent=e,z("nb").textContent=t,z("bal").style.setProperty("--w",`${(e/Math.max(1,e+t)*100).toFixed(1)}%`),z("fhud").dataset.phase=V,z("fhud").dataset.duel=$?1:0;for(let r of document.querySelectorAll(".gunw"))r.textContent=I.some(o=>o.side===L&&o.siege&&!o.pow)?"Trebuchets":"Cannon";z("fgo").textContent=ks[L]?"Waiting for your friend":"Begin",z("fpause").dataset.on=Ps?1:0,z("fslow").setAttribute("aria-pressed",Is<1);for(let{r,b:o,u:a}of pu){let l=mu(r),h=r.p===1&&!I.some(c=>c.side===L&&c.p>1&&c.c===r.c&&B(c));o.style.display=r.p===1&&l||r.p>1&&!B(r)&&I.some(c=>c.side===L&&c.p===1&&c.c===r.c&&B(c))?"none":"",r.p===1&&(o.style.gridRow=h?2:1),o.classList.toggle("pair",!!l),o.classList.toggle("tacs",[r,l].some(c=>c&&c.rules.some(u=>!u.off))),o.classList.toggle("hurt",r.men.length<r.n0||r.morale<60),o.setAttribute("aria-pressed",De.includes(r)||!!(l&&De.includes(l))),o.classList.toggle("out",!B(r)),o.classList.toggle("hid",r.hidden&&B(r)),o.classList.toggle("kept",!!(r.keep||l?.keep)&&B(r)),o.classList.toggle("fight",!!r.busy&&B(r)),a.style.width=r.men.length/r.n0*100+"%",a.style.background=r.morale<35?"#d63a52":r.morale<60?"#d99a3a":"#9fc07a"}z("adone").hidden=!De.length||V==="over",z("apl").hidden=V!=="plan"||!!$||De.length>0,z("odds").hidden=V!=="plan"||!!$||!wu.length;for(let r of z("plans").children)r.setAttribute("aria-pressed",r.dataset.p===eo);let s=De.filter(B);z("acts").classList.toggle("on",s.length>0),z("allb").classList.toggle("on",!s.length&&V==="fight"),z("lead").setAttribute("aria-pressed",Os),s.length&&(z("aform").lastElementChild.textContent=wh[s[0].form]),z("fhud").dataset.can=s.length?(s.some(it)?"shoot ":"")+(s.some(r=>r.mt)?"feint ":"")+(s.some(r=>!r.siege)?"charge":""):"";{let r=zu();if(z("fhud").dataset.pair=r?1:0,z("who").classList.toggle("on",!!r),r){let a=r.find(h=>h.p>1),l=z("who").children;l[1].textContent=bo(a)+" only",l[0].setAttribute("aria-pressed",s.length===2),l[1].setAttribute("aria-pressed",s.length===1&&s[0]===a),l[2].setAttribute("aria-pressed",s.length===1&&s[0]!==a)}let o=I.filter(a=>a.side===L&&a.p>1&&rn(a));z("afree").hidden=V!=="plan"||!o.length||!!s.length,z("afree").textContent=o.every(a=>Ns.has(a.c))?"Rejoin foot soldiers":"Separate foot soldiers"}z("ashoot").setAttribute("aria-pressed",_i),z("arapid").firstElementChild.textContent=s.some(it)&&s.filter(it).every(r=>r.rapid)?"Careful fire":"Fast fire",s.some(it)||(_i=!1),z("fhud").dataset.set=Hs?1:0,z("fhud").dataset.idea=Bs?1:0,z("acts").classList.toggle("more",As&&s.length>0),z("amore").setAttribute("aria-pressed",As);{let r=s.length&&s.every(o=>o.st===s[0].st)?s[0].st:"";for(let o of z("stn").children)o.setAttribute("aria-pressed",o.dataset.v===r);z("stn").children[1].hidden=!s.some(o=>o.shoots),z("atac").firstElementChild.textContent="Tactics",z("asig").hidden=V!=="fight"||!I.some(o=>o.side===L&&B(o)&&o.rules.some(a=>a.when==="signal"&&!a.off))}Cu(),Au(),z("fhud").style.setProperty("--fb",z("fbot").offsetHeight+"px"),vu()}function vu(){z("fhud").dataset.mode=0,z("fhud").dataset.busy=Q||Mu?1:0}function _u(n,e){if(n.trig=null,e.foe!==void 0){let t=I[e.foe];t&&B(t)&&ae(n,t,!1,it(n)?0:2)}else ee(n,e.x,e.z,!1,Math.atan2(e.x-n.x,e.z-n.z)),n.cap=Math.max(1.9,e.cap||1.9)}var So=!1,Mu=null;var Os=!1;var Zd=In();var Bs=null;var bu={lure:["Lure them in","Guns on the high ground. A few foot soldiers wait out in front as bait, then run back when the enemy comes. When they are under your guns, you give the signal and both sides close in."],hill:["Hold the high ground","Everyone on the best hill, guns on top, foot soldiers in front. Let them climb. Give the signal when they are worn down."],horns:["Catch them on both sides","The middle stands firm. The horse waits far out left and right, and hits them from both sides on your signal."],hidden:["Hide in the trees","The King stands in the open with a thin line. The rest hide in the woods and burst out on your signal."],river:["Stop them at the river","Muskets and guns cover the water. They shoot while the enemy wades across, and the foot soldiers hold the bank."],feint:["Pretend to run","The horse rides out and provokes them, then turns and flees. If they give chase, they end up in front of our guns. If they stay calm, you have lost nothing."],smash:["Break their middle","Everyone goes straight at the centre at once, horse and foot together. Quick and bloody. It needs the stronger army."]};var wu=[];var Su=!0;try{Su=localStorage.getItem("bfc-lead")!=="0"}catch{}var Q=null;function Eu(){Q&&(Q.held&&(Ps=!1),Q=null,z("fhud").dataset.tac="")}var Tu=n=>n[0].toUpperCase()+n.slice(1),Rs=n=>[n.when,n.do,n.foe??""].join();function Au(){let n=z("fhud"),e=z("tac"),t=De.filter(B);if(Q&&!t.length&&Eu(),n.dataset.tac=Q?Q.pick?"pick":"open":"",!Q)return;if(Q.pick){z("ftip").innerHTML=Q.pick==="go"?"<b>Tap the place they should take</b>Lighter ground is higher. Two fingers to look around":"<b>Tap the enemy they should attack</b>",z("pnear").hidden=Q.pick!=="foe";return}let i=new Set,s=[];for(let o of t)for(let a of o.rules)i.has(Rs(a))||(i.add(Rs(a)),s.push([o,a]));let r=(o,a,l)=>`<button data-${o}="${a}" aria-pressed="${Q[o]===a}">${l}</button>`;e.innerHTML=`<header><b>${Eo(t)}</b><button data-x>Done</button></header>${s.length?`<ul>${s.map(([o,a])=>`<li class="${a.off&&V==="fight"?"did":""}"><span>${Nh(o,a)}</span><button data-del="${Rs(a)}" aria-label="Remove"><svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg></button></li>`).join("")}</ul>`:""}${Q.when?`<h4>${/start|signal/.test(Q.when)?"When":"If"} ${yi[Q.when]}</h4><div class="chips">${Object.keys(wi).filter(o=>t.some(a=>io(a,o))).map(o=>r("do",o,wi[o])).join("")}</div><button class="bk_" data-when="${Q.when}">Choose something else</button>`:`<h4>If</h4><div class="chips">${Object.keys(yi).filter(o=>!(o==="start"&&V==="fight")&&t.some(a=>io(a,o))&&!(o==="king"&&t.every(a=>a.type==="guard"))).map(o=>r("when",o,Tu(yi[o]))).join("")}</div>`}`}var Eo=n=>n.length===1?cn(n[0]):n.length===2&&rn(n[0])===n[1]?(([e])=>`${cn(e)} and their foot soldiers`)(n[0].p===1?[n[1]]:[n[0]]):`${n.length} regiments`,uo=n=>{let e=n.foe&&B(n.foe)?"the "+cn(n.foe).toLowerCase():"them",t=n.aim&&n.aim.p?"the "+cn(n.aim).toLowerCase():"that place";return n.order==="rout"?"Fleeing":n.busy?"Fighting hand to hand":n.order==="feint"?"Pretending to flee":n.order==="move"?"Marching":n.order==="hide"?n.spd>.4?"Going into cover":"Hidden":n.aim?`Shooting ${t}`:n.order==="attack"?n.only?`Moving into range of ${e}`:`Attacking ${e}`:n.hidden&&n.sneak?"Hidden, waiting in ambush":n.shoots&&n.ammo<=0?"Out of shots":"Waiting"},Ru=n=>n.keep&&n.st!=="attack"&&!n.sneak?n.shoots&&n.ammo>0?"They stay on this spot and shoot. Attack for everyone will not move them":"They stay on this spot. Attack for everyone will not move them":n.sneak&&n.st==="hold"?"They keep still until an enemy is on top of them":n.st==="attack"?n.shoots&&n.ammo>0?"They follow the nearest enemy and shoot":"They go for the nearest enemy, then the next":n.st==="skirm"?"They shoot, and step back when anyone comes near":n.shoots&&n.ammo>0?"They stay here, shoot whoever comes in range, and help those beside them":"They stay here, fight whoever comes near, and help those beside them",gi=null;function Cu(){if(gi&&!De.length&&V==="fight"){if(performance.now()<gi[1]){z("ftip").innerHTML=`<b>${gi[0]}</b>`;return}gi=null}let n=De.filter(B),e=V==="plan";if(Q)return;if(ks[L]&&e){z("ftip").innerHTML="Ready";return}if(So){z("ftip").innerHTML="<b>Draw a loop around your men</b>";return}if(_i){z("ftip").innerHTML="<b>Shoot where?</b>Tap an enemy or a place. They keep firing there";return}if(!n.length){z("ftip").innerHTML=e?Bs?`<b>${bu[Bs][0]}</b>Everyone is in place. Drag anyone to change it`:"<b>Place your army</b>Drag a regiment, or circle several with Net":V==="fight"&&b<14?"Tap a regiment, or circle several with Net":Os&&V==="fight"?"Your general is leading. Tap anyone to step in":"";return}let t=n.find(a=>a.p>1)||n[0],i=n.reduce((a,l)=>a+l.men.length,0),s=n.reduce((a,l)=>a+l.rules.filter(h=>!h.off).length,0),r=n.every(a=>a.st===t.st),o=[...new Set(n.map(a=>a.T.name==="King"?"Bodyguard":a.T.name))];z("ftip").innerHTML=`<b>${Eo(n)}</b>${o.length<3?o.join(" and ").replace(/ and (.)/,(a,l)=>" and "+l.toLowerCase())+", ":""}${i} men${s?`, ${s} tactic${s>1?"s":""} set`:""}${e?"":"<br>"}${e?"":(n.length<3?uo(t):[...new Set(n.map(uo).map(a=>a.split(/[ ,]/)[0]))].slice(0,3).join(", ").replace(/, (.)/g,(a,l)=>", "+l.toLowerCase()))+". "}${e?"":r?t.st==="hold"&&n.some(a=>a.shoots)&&n.some(a=>!a.shoots)?"They stay here, fight whoever comes near, and help those beside them":Ru(t):"Different orders"}`}var fo=null;addEventListener("resize",()=>{V!=="off"&&setTimeout(()=>{V!=="off"&&wo(!0)},120)});var Iu=0;var Pu=0;var jd=`uniform sampler2D hm;uniform vec4 ab;uniform float wd,bow;varying vec2 u;varying float vL;void main(){vec2 a=ab.xy,b=ab.zw,d=b-a;float L=max(length(d),.01);vec2 n=vec2(-d.y,d.x)/L;float t=position.y+.5;vec2 p=mix(a,b,t)+n*bow*L*4.*t*(1.-t);vec2 tg=normalize(d+n*bow*L*4.*(1.-2.*t));p+=vec2(-tg.y,tg.x)*position.x*wd*2.;float h=texture2D(hm,p/${(Qr*2).toFixed(1)}+.5).r;u=vec2(position.x*2.,t);vL=L;gl_Position=projectionMatrix*viewMatrix*vec4(p.x,h+.25,p.y,1.);}`;var zu=()=>{let n=De.filter(B);return n.length===1?rn(n[0])?[n[0],rn(n[0])]:null:n.length===2&&rn(n[0])===n[1]?n:null};var ku=["idle","walk","run","slash","attack2","impact","death","death2","death3","cheer","taunt","kneel","draw","aim","uidle","swalk","gsidle","gswalk","gsspin","gsattack","gsdeath","charge","rear","level","lwalk","thrust","chop","slant","ready","fire","load","throw","couch","shoot","rshoot"],Lu=["hold","move","attack","feint","hide","rout"],Du=["line","loose","square","wedge"],xi=n=>W(Math.round(n*280),-32767,32767);function Uu(){let n=new ArrayBuffer(4+I.length*12+Rn.length*8),e=new DataView(n);e.setFloat32(0,b);let t=4;for(let i of I)e.setInt16(t,xi(i.x)),e.setInt16(t+2,xi(i.z)),e.setInt16(t+4,Math.round(Re(i.yaw)*1e4)),e.setUint8(t+6,Du.indexOf(i.form)),e.setUint8(t+7,Lu.indexOf(i.order)),e.setUint8(t+8,W(i.morale,0,255)),e.setUint8(t+9,(i.hidden?1:0)|(i.busy?2:0)|(i.cover?4:0)|(i.gone?8:0)),e.setUint8(t+10,W(i.spd*20,0,255)),t+=12;for(let i of Rn)e.setInt16(t,xi(i.x)),e.setInt16(t+2,xi(i.z)),e.setInt8(t+4,Math.round(Re(i.yaw)/Math.PI*127)),e.setUint8(t+5,(s=>s&31|(s&32?128:0))(Math.max(0,ku.indexOf(i.clip)))|(i.dead?32:0)|(i.out?64:0)),e.setUint8(t+6,Math.round(i.t*30)&255),e.setUint8(t+7,W(Math.round(i.w*100),0,255)),t+=8;return n}function Fu(n){let e=Math.min(1,n*9);for(let t of I)if(t.nx!==void 0){t.x+=(t.nx-t.x)*e,t.z+=(t.nz-t.z)*e,t.yaw+=Re(t.nyaw-t.yaw)*e;for(let i of t.men)i.x+=(i.nx-i.x)*e,i.z+=(i.nz-i.z)*e,i.yaw+=Re(i.nyaw-i.yaw)*e,i.y=F.y(i.x,i.z),i.t+=n*i.w,i.pt+=n,i.mix<1&&(i.mix=Math.min(1,i.mix+n/i.fade))}Mo(n)}var To=null;onmessage=n=>{let e=n.data;if(e.g&&(To=e.g),!!e.d)try{let t=performance.now(),i=yo(e.d,To);postMessage({k:e.k,v:e.v,win:i.win,a:i.a,b:i.b,T:i.T,ms:performance.now()-t})}catch(t){postMessage({k:e.k,v:e.v,bad:String(t&&t.stack||t)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
