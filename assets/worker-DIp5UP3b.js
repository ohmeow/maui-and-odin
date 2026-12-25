(function(){
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let e=1e3,t=1001,n=1002,r=1003,i=1006,a=1009,o=1015,s=1023,c=2300,l=2301,u=2302,d=2303,f=2400,p=2401,m=2402,h=`srgb`,g=`srgb-linear`,_=`linear`,v=7680,y=35048,b=2e3;function x(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function S(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function C(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let w={};function T(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function E(...e){e=T(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function D(...e){e=T(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function O(...e){let t=e.join(` `);t in w||(w[t]=!0,E(...e))}var k=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let A=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function j(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(A[e&255]+A[e>>8&255]+A[e>>16&255]+A[e>>24&255]+`-`+A[t&255]+A[t>>8&255]+`-`+A[t>>16&15|64]+A[t>>24&255]+`-`+A[n&63|128]+A[n>>8&255]+`-`+A[n>>16&255]+A[n>>24&255]+A[r&255]+A[r>>8&255]+A[r>>16&255]+A[r>>24&255]).toLowerCase()}function M(e,t,n){return Math.max(t,Math.min(n,e))}function ee(e,t){return(e%t+t)%t}function N(e,t,n){return(1-n)*e+n*t}function P(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function F(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=P(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function te(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=P(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(M(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:E(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(M(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ie.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ie.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this.z=M(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this.z=M(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return re.copy(this).projectOnVector(e),this.sub(re)}reflect(e){return this.sub(re.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(M(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let re=/*@__PURE__*/ new L,ie=/*@__PURE__*/ new ne;var R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return O(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ae.makeScale(e,t)),this}rotate(e){return O(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ae.makeRotation(-e)),this}translate(e,t){return O(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ae.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let ae=/*@__PURE__*/ new R,oe=/*@__PURE__*/ new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),se=/*@__PURE__*/ new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ce=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:g,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=le(e.r),e.g=le(e.g),e.b=le(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ue(e.r),e.g=ue(e.g),e.b=ue(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[g]:{primaries:t,whitePoint:r,transfer:_,toXYZ:oe,fromXYZ:se,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:h},outputColorSpaceConfig:{drawingBufferColorSpace:h}},[h]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:oe,fromXYZ:se,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:h}}}),e}();function le(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ue(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let de;var fe=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{de===void 0&&(de=C(`canvas`)),de.width=e.width,de.height=e.height;let t=de.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=de}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=C(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=le(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(le(t[e]/255)*255):t[e]=le(t[e]);return{data:t,width:e.width,height:e.height}}return E(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let pe=0;var me=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pe++}),this.uuid=j(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(he(r[t].image)):e.push(he(r[t]))}else e=he(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fe.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(E(`Texture: Unable to serialize Texture.`),{})}let ge=0,_e=/*@__PURE__*/ new L;var ve=class r extends k{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,o=t,c=t,l=i,u=1008,d=s,f=a,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ge++}),this.uuid=j(),this.name=``,this.source=new me(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_e).x}get height(){return this.source.getSize(_e).y}get depth(){return this.source.getSize(_e).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){E(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?E(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ve.DEFAULT_IMAGE=null,ve.DEFAULT_MAPPING=300,ve.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=M(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=M(this.x,e.x,t.x),this.y=M(this.y,e.y,t.y),this.z=M(this.z,e.z,t.z),this.w=M(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=M(this.x,e,t),this.y=M(this.y,e,t),this.z=M(this.z,e,t),this.w=M(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(M(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},be=class extends ve{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xe=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Se.setFromMatrixColumn(e,0).length(),i=1/Se.setFromMatrixColumn(e,1).length(),a=1/Se.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(we,e,Te)}lookAt(e,t,n){let r=this.elements;return tt.subVectors(e,t),tt.lengthSq()===0&&(tt.z=1),tt.normalize(),Ee.crossVectors(n,tt),Ee.lengthSq()===0&&(Math.abs(n.z)===1?tt.x+=1e-4:tt.z+=1e-4,tt.normalize(),Ee.crossVectors(n,tt)),Ee.normalize(),et.crossVectors(tt,Ee),r[0]=Ee.x,r[4]=et.x,r[8]=tt.x,r[1]=Ee.y,r[5]=et.y,r[9]=tt.y,r[2]=Ee.z,r[6]=et.z,r[10]=tt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Se.set(r[0],r[1],r[2]).length(),o=Se.set(r[4],r[5],r[6]).length(),s=Se.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ce.copy(this);let c=1/a,l=1/o,u=1/s;return Ce.elements[0]*=c,Ce.elements[1]*=c,Ce.elements[2]*=c,Ce.elements[4]*=l,Ce.elements[5]*=l,Ce.elements[6]*=l,Ce.elements[8]*=u,Ce.elements[9]*=u,Ce.elements[10]*=u,t.setFromRotationMatrix(Ce),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=b,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=b,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let Se=/*@__PURE__*/ new L,Ce=/*@__PURE__*/ new xe,we=/*@__PURE__*/ new L(0,0,0),Te=/*@__PURE__*/ new L(1,1,1),Ee=/*@__PURE__*/ new L,et=/*@__PURE__*/ new L,tt=/*@__PURE__*/ new L,nt=/*@__PURE__*/ new xe,rt=/*@__PURE__*/ new ne;var it=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(M(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-M(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(M(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-M(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(M(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-M(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:E(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rt.setFromEuler(this),this.setFromQuaternion(rt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};it.DEFAULT_ORDER=`XYZ`;var at=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let ot=0,st=/*@__PURE__*/ new L,ct=/*@__PURE__*/ new ne,lt=/*@__PURE__*/ new xe,ut=/*@__PURE__*/ new L,dt=/*@__PURE__*/ new L,ft=/*@__PURE__*/ new L,pt=/*@__PURE__*/ new ne,mt=/*@__PURE__*/ new L(1,0,0),ht=/*@__PURE__*/ new L(0,1,0),gt=/*@__PURE__*/ new L(0,0,1),_t={type:`added`},vt={type:`removed`},yt={type:`childadded`,child:null},bt={type:`childremoved`,child:null},xt=!0,St=!0;var Ct=class e extends k{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ot++}),this.uuid=j(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new it,r=new ne,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new R}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=xt,this.matrixWorldAutoUpdate=St,this.matrixWorldNeedsUpdate=!1,this.layers=new at,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ct.setFromAxisAngle(e,t),this.quaternion.multiply(ct),this}rotateOnWorldAxis(e,t){return ct.setFromAxisAngle(e,t),this.quaternion.premultiply(ct),this}rotateX(e){return this.rotateOnAxis(mt,e)}rotateY(e){return this.rotateOnAxis(ht,e)}rotateZ(e){return this.rotateOnAxis(gt,e)}translateOnAxis(e,t){return st.copy(e).applyQuaternion(this.quaternion),this.position.add(st.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mt,e)}translateY(e){return this.translateOnAxis(ht,e)}translateZ(e){return this.translateOnAxis(gt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ut.copy(e):ut.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),dt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lt.lookAt(dt,ut,this.up):lt.lookAt(ut,dt,this.up),this.quaternion.setFromRotationMatrix(lt),r&&(lt.extractRotation(r.matrixWorld),ct.setFromRotationMatrix(lt),this.quaternion.premultiply(ct.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(D(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_t),yt.child=e,this.dispatchEvent(yt),yt.child=null):D(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vt),bt.child=e,this.dispatchEvent(bt),bt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lt.multiply(e.parent.matrixWorld)),e.applyMatrix4(lt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_t),yt.child=e,this.dispatchEvent(yt),yt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,e,ft),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dt,pt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return O(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xt}static set DEFAULT_MATRIX_AUTO_UPDATE(e){O(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xt=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return O(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),St}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){O(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),St=e}};Ct.DEFAULT_UP=/*@__PURE__*/ new L(0,1,0);var wt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let Tt={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Et={h:0,s:0,l:0},en={h:0,s:0,l:0};function tn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var nn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=h){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ce.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ce.workingColorSpace){return this.r=e,this.g=t,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ce.workingColorSpace){if(e=ee(e,1),t=M(t,0,1),n=M(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tn(i,r,e+1/3),this.g=tn(i,r,e),this.b=tn(i,r,e-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(e,t=h){function n(t){t!==void 0&&parseFloat(t)<1&&E(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:E(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);E(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=h){let n=Tt[e.toLowerCase()];return n===void 0?E(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=le(e.r),this.g=le(e.g),this.b=le(e.b),this}copyLinearToSRGB(e){return this.r=ue(e.r),this.g=ue(e.g),this.b=ue(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=h){return ce.workingToColorSpace(rn.copy(this),e),Math.round(M(rn.r*255,0,255))*65536+Math.round(M(rn.g*255,0,255))*256+Math.round(M(rn.b*255,0,255))}getHexString(e=h){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ce.workingColorSpace){ce.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,i=rn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ce.workingColorSpace){return ce.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=h){ce.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Et),this.setHSL(Et.h+e,Et.s+t,Et.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Et),e.getHSL(en),Et.s===0&&(Et.h=en.h),en.s===0&&(en.h=Et.h);let n=N(Et.h,en.h,t),r=N(Et.s,en.s,t),i=N(Et.l,en.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let rn=/*@__PURE__*/ new nn;nn.NAMES=Tt;let an=/*@__PURE__*/ new L,on=/*@__PURE__*/ new L,sn=/*@__PURE__*/ new L,cn=/*@__PURE__*/ new L,ln=/*@__PURE__*/ new L,un=/*@__PURE__*/ new L,dn=/*@__PURE__*/ new L,fn=/*@__PURE__*/ new L,pn=/*@__PURE__*/ new L,mn=/*@__PURE__*/ new L,hn=/*@__PURE__*/ new ye,gn=/*@__PURE__*/ new ye,_n=/*@__PURE__*/ new ye;var vn=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),an.subVectors(e,t),r.cross(an);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){an.subVectors(r,t),on.subVectors(n,t),sn.subVectors(e,t);let a=an.dot(an),o=an.dot(on),s=an.dot(sn),c=on.dot(on),l=on.dot(sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cn)!==null&&cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,cn.x),s.addScaledVector(a,cn.y),s.addScaledVector(o,cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return hn.setScalar(0),gn.setScalar(0),_n.setScalar(0),hn.fromBufferAttribute(e,t),gn.fromBufferAttribute(e,n),_n.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hn,i.x),a.addScaledVector(gn,i.y),a.addScaledVector(_n,i.z),a}static isFrontFacing(e,t,n,r){return an.subVectors(n,t),on.subVectors(e,t),an.cross(on).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),on.subVectors(this.a,this.b),an.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ln.subVectors(r,n),un.subVectors(i,n),fn.subVectors(e,n);let s=ln.dot(fn),c=un.dot(fn);if(s<=0&&c<=0)return t.copy(n);pn.subVectors(e,r);let l=ln.dot(pn),u=un.dot(pn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ln,a);mn.subVectors(e,i);let f=ln.dot(mn),p=un.dot(mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return dn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(dn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ln,a).addScaledVector(un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xn):xn.fromBufferAttribute(r,t),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sn.copy(e.boundingBox)),Sn.applyMatrix4(e.matrixWorld),this.union(Sn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nr),rr.subVectors(this.max,nr),Cn.subVectors(e.a,nr),wn.subVectors(e.b,nr),Tn.subVectors(e.c,nr),!sr(or,Cn,wn,Tn,rr)))return!1;En.subVectors(wn,Cn),er.subVectors(Tn,wn),tr.subVectors(Cn,Tn);let t=[0,-En.z,En.y,0,-er.z,er.y,0,-tr.z,tr.y,En.z,0,-En.x,er.z,0,-er.x,tr.z,0,-tr.x,-En.y,En.x,0,-er.y,er.x,0,-tr.y,tr.x,0];return sr(t,Cn,wn,Tn,rr)?(ir.crossVectors(En,er),t=[ir.x,ir.y,ir.z],sr(t,Cn,wn,Tn,rr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let bn=[/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L,/*@__PURE__*/ new L],xn=/*@__PURE__*/ new L,Sn=/*@__PURE__*/ new yn,Cn=/*@__PURE__*/ new L,wn=/*@__PURE__*/ new L,Tn=/*@__PURE__*/ new L,En=/*@__PURE__*/ new L,er=/*@__PURE__*/ new L,tr=/*@__PURE__*/ new L,nr=/*@__PURE__*/ new L,rr=/*@__PURE__*/ new L,ir=/*@__PURE__*/ new L,ar=/*@__PURE__*/ new L,or=[1,0,0,0,1,0,0,0,1];function sr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ar.fromArray(e,a);let o=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),s=t.dot(ar),c=n.dot(ar),l=r.dot(ar);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let cr=/*@__PURE__*/ new L,lr=/*@__PURE__*/ new I,ur=0;var dr=class extends k{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ur++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=o,this.version=0,this._normalizationScale=e===void 0?void 0:P(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix4(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyNormalMatrix(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.transformDirection(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?F(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?te(e,this.array):Math.round(e*t)}},fr=class extends dr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pr=class extends dr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mr=class extends dr{constructor(e,t,n){super(new Float32Array(e),t,n)}};let hr=/*@__PURE__*/ new yn,gr=/*@__PURE__*/ new L,_r=/*@__PURE__*/ new L;var vr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(_r)),this.expandByPoint(gr.copy(e.center).sub(_r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let yr=0,br=/*@__PURE__*/ new xe,xr=/*@__PURE__*/ new Ct,Sr=/*@__PURE__*/ new L,Cr=/*@__PURE__*/ new yn,wr=/*@__PURE__*/ new yn,Tr=/*@__PURE__*/ new L,Er=/*@__PURE__*/ new L,ei=/*@__PURE__*/ new L;var ti=class e extends k{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=j(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(x(e)?pr:fr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return br.makeRotationFromQuaternion(e),this.applyMatrix4(br),this}rotateX(e){return br.makeRotationX(e),this.applyMatrix4(br),this}rotateY(e){return br.makeRotationY(e),this.applyMatrix4(br),this}rotateZ(e){return br.makeRotationZ(e),this.applyMatrix4(br),this}translate(e,t,n){return br.makeTranslation(e,t,n),this.applyMatrix4(br),this}scale(e,t,n){return br.makeScale(e,t,n),this.applyMatrix4(br),this}lookAt(e){return xr.lookAt(e),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&E(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)D(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,Cr.min),ei.addVectors(this.boundingBox.max,Cr.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Cr.min),this.boundingBox.expandByPoint(Cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&D(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)D(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Cr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(Cr.min,wr.min),ei.addVectors(Cr.max,wr.max),Cr.expandByPoint(Er),Cr.expandByPoint(ei)):(Cr.expandByPoint(wr.min),Cr.expandByPoint(wr.max))}Cr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Tr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Tr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Tr.fromBufferAttribute(a,t),o&&(Sr.fromBufferAttribute(e,t),Tr.add(Sr)),r=Math.max(r,n.distanceToSquared(Tr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&D(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){D(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tr.fromBufferAttribute(e,t),Tr.normalize(),e.setXYZ(t,Tr.x,Tr.y,Tr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dr(a,r,i)}if(this.index===null)return E(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};let ni=/*@__PURE__*/ new L,ri=/*@__PURE__*/ new L,ii=/*@__PURE__*/ new R;var ai=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ni.subVectors(n,t).cross(ri.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ni),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ii.getNormalMatrix(e),r=this.coplanarPoint(ni).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let oi=0;var si=class extends k{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=j(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=v,this.stencilZFail=v,this.stencilZPass=v,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){E(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?E(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ai().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}};let ci=/*@__PURE__*/ new L,li=/*@__PURE__*/ new L,ui=/*@__PURE__*/ new L,di=/*@__PURE__*/ new L;var fi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){li.copy(e).add(t).multiplyScalar(.5),ui.copy(t).sub(e).normalize(),di.copy(this.origin).sub(li);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ui),o=di.dot(this.direction),s=-di.dot(ui),c=di.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(li).addScaledVector(ui,d),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*A,L=k-P*A,re=j-N*ee,ie=M-P*ee,R=re*L-ie*ne,ae=te*ie-I*re,oe=ne*I-L*te;if(r){if(R<0||ae<0||oe<0)return null}else if((R<0||ae<0||oe<0)&&(R>0||ae>0||oe>0))return null;let se=R+ae+oe;if(se===0)return null;let ce=F*(R*D+ae*A+oe*ee);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new nn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new it,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let mi=/*@__PURE__*/ new xe,hi=/*@__PURE__*/ new fi,gi=/*@__PURE__*/ new vr,_i=/*@__PURE__*/ new L,vi=/*@__PURE__*/ new L,yi=/*@__PURE__*/ new L,bi=/*@__PURE__*/ new L,xi=/*@__PURE__*/ new L,Si=/*@__PURE__*/ new L,Ci=/*@__PURE__*/ new L,wi=/*@__PURE__*/ new I,Ti=/*@__PURE__*/ new I,Ei=/*@__PURE__*/ new I,ea=/*@__PURE__*/ new ye,ta=/*@__PURE__*/ new ye,na=/*@__PURE__*/ new L,ra=/*@__PURE__*/ new L;var ia=class extends Ct{constructor(e=new ti,t=new pi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ta.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ea.fromBufferAttribute(a[e],t),o?ta.addScaledVector(ea,r):ta.addScaledVector(ea.sub(n),r))}n.add(ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gi.copy(n.boundingSphere),gi.applyMatrix4(i),hi.copy(e.ray).recast(e.near),gi.containsPoint(hi.origin)===!1&&(hi.intersectSphere(gi,_i)===null||hi.origin.distanceToSquared(_i)>(e.far-e.near)**2)||(mi.copy(i).invert(),hi.copy(e.ray).applyMatrix4(mi),(n.boundingBox===null||hi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oa(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oa(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oa(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oa(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function aa(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ra.copy(s),ra.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ra);return c<n.near||c>n.far?null:{distance:c,point:ra.clone(),object:e}}function oa(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vi),e.getVertexAttribute(`position`,c,yi),e.getVertexAttribute(`position`,l,bi);let u=aa(e,t,n,r,vi,yi,bi,na);if(u){let t=new L;vn.getBarycoord(na,vi,yi,bi,t),i&&(e.getVertexAttribute(`uv`,s,wi),e.getVertexAttribute(`uv`,c,Ti),e.getVertexAttribute(`uv`,l,Ei),u.uv=new I().addScaledVector(wi,t.x).addScaledVector(Ti,t.y).addScaledVector(Ei,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wi),e.getVertexAttribute(`uv1`,c,Ti),e.getVertexAttribute(`uv1`,l,Ei),u.uv1=new I().addScaledVector(wi,t.x).addScaledVector(Ti,t.y).addScaledVector(Ei,t.z)),o&&(e.getVertexAttribute(`normal`,s,xi),e.getVertexAttribute(`normal`,c,Si),e.getVertexAttribute(`normal`,l,Ci),u.normal=new L().addScaledVector(xi,t.x).addScaledVector(Si,t.y).addScaledVector(Ci,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};vn.getNormal(vi,yi,bi,n.normal),u.face=n,u.barycoord=t}return u}let sa=/*@__PURE__*/ new ye,ca=/*@__PURE__*/ new ye,la=/*@__PURE__*/ new ye,ua=/*@__PURE__*/ new ye,da=/*@__PURE__*/ new ye,fa=/*@__PURE__*/ new L,pa=/*@__PURE__*/ new vr,ma=/*@__PURE__*/ new xe,ha=/*@__PURE__*/ new fi;var ga=class extends ia{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(r),e.ray.intersectsSphere(pa)!==!1&&(ma.copy(r).invert(),ha.copy(e.ray).applyMatrix4(ma),this.boundingBox===null||ha.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ha))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(da.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,da),n.x=da.x,n.y=da.y,n.z=da.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ye,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():E(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ca.fromBufferAttribute(r.attributes.skinIndex,e),la.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(sa.copy(t),t.set(0,0,0,0)):(sa.set(t.x,t.y,t.z,1),t.set(0,0,0)),sa.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=la.getComponent(e);if(r!==0){let i=ca.getComponent(e);ua.copy(sa).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ua,r)}}return t.isVector4&&(t.w=sa.w),t.applyMatrix4(this.bindMatrixInverse)}},_a=class extends Ct{constructor(){super(),this.isBone=!0,this.type=`Bone`}},va=class extends ve{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};let ya=/*@__PURE__*/ new xe,ba=/*@__PURE__*/ new xe;var xa=class e{constructor(e=[],t=[]){this.uuid=j(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){E(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new xe;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ba;ya.multiplyMatrices(i,t[r]),ya.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new va(t,e,e,s,o);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(E(`Skeleton: No bone found with UUID:`,r),i=new _a),this.bones.push(i),this.boneInverses.push(new xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){E(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new xe;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(M(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(M(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ca(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let wa=/*@__PURE__*/ new L,Ta=/*@__PURE__*/ new L,Ea=/*@__PURE__*/ new Ca,eo=/*@__PURE__*/ new Ca,to=/*@__PURE__*/ new Ca;var no=class extends Sa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Ta.subVectors(r[0],r[1]).add(r[0]),c=Ta);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ea.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),eo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),to.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ea.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),eo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),to.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ea.calc(s),eo.calc(s),to.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ro=class e extends ti{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mr(p,3)),this.setAttribute(`normal`,new mr(m,3)),this.setAttribute(`uv`,new mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function io(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(oo(i))i.isRenderTargetTexture?(E(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(oo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ao(e){let t={};for(let n=0;n<e.length;n++){let r=io(e[n]);for(let e in r)t[e]=r[e]}return t}function oo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function so(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}var co=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,uo=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=co,this.fragmentShader=lo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=so(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new nn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ye().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new xe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fo=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new nn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new it,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},po=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new nn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new it,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ho(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var go=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_o=class extends go{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:f,endingEnd:f}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case p:i=e,o=2*t-n;break;case m:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case p:a=e,s=2*n-t;break;case m:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vo=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yo=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends go{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Co(n,t,g,y,r);i[p]=xo(x,o,_,b,m)}return i}};function xo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function So(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Co(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=So(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ho(e.settings)&&(n.settings={inTangents:mo(e.settings.inTangents,Array),outTangents:mo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case c:t=this.InterpolantFactoryMethodDiscrete;break;case l:t=this.InterpolantFactoryMethodLinear;break;case u:t=this.InterpolantFactoryMethodSmooth;break;case d:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return E(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return c;case this.InterpolantFactoryMethodLinear:return l;case this.InterpolantFactoryMethodSmooth:return u;case this.InterpolantFactoryMethodBezier:return d}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ho(this.settings)&&(To(this.settings.inTangents,e),To(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ho(this.settings)&&(Eo(this.settings.inTangents,e),Eo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(D(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(D(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){D(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){D(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&S(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){D(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===u,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ho(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function To(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Eo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wo.prototype.ValueTypeName=``,wo.prototype.TimeBufferType=Float32Array,wo.prototype.ValueBufferType=Float32Array,wo.prototype.DefaultInterpolation=l;var es=class extends wo{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName=`bool`,es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=c,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};ts.prototype.ValueTypeName=`color`;var ns=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};ns.prototype.ValueTypeName=`number`;var rs=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ne.slerpFlat(i,0,a,c-o,a,c,s);return i}},is=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName=`quaternion`,is.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends wo{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName=`string`,as.prototype.ValueBufferType=Array,as.prototype.DefaultInterpolation=c,as.prototype.InterpolantFactoryMethodLinear=void 0,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};os.prototype.ValueTypeName=`vector`;let ss=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),cs=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),ls=[`material`,`materials`,`bones`,`map`],us=[`__proto__`,`constructor`,`prototype`];var ds=class{constructor(e,t,n){let r=n||fs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ss,``)}static parseTrackName(e){let t=cs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ls.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){E(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(us.includes(r)||us.includes(n.objectIndex)||us.includes(i)||us.includes(a)){D(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){D(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){D(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){D(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){D(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){D(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){D(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){D(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){D(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){D(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){D(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){D(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fs.Composite=ds,fs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fs.prototype.GetterByBindingType=[fs.prototype._getValue_direct,fs.prototype._getValue_array,fs.prototype._getValue_arrayElement,fs.prototype._getValue_toArray],fs.prototype.SetterByBindingTypeAndVersioning=[[fs.prototype._setValue_direct,fs.prototype._setValue_direct_setNeedsUpdate,fs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_array,fs.prototype._setValue_array_setNeedsUpdate,fs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_arrayElement,fs.prototype._setValue_arrayElement_setNeedsUpdate,fs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_fromArray,fs.prototype._setValue_fromArray_setNeedsUpdate,fs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?E(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let ps={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},z={common:{diffuse:{value:/*@__PURE__*/ new nn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new R},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new R}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new R},normalScale:{value:/*@__PURE__*/ new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new nn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new nn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new R}},sprite:{diffuse:{value:/*@__PURE__*/ new nn(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new R},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0}}},ms={basic:{uniforms:/*@__PURE__*/ ao([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:ps.meshbasic_vert,fragmentShader:ps.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ ao([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:/*@__PURE__*/ new nn(0)},envMapIntensity:{value:1}}]),vertexShader:ps.meshlambert_vert,fragmentShader:ps.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ ao([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:/*@__PURE__*/ new nn(0)},specular:{value:/*@__PURE__*/ new nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ps.meshphong_vert,fragmentShader:ps.meshphong_frag},standard:{uniforms:/*@__PURE__*/ ao([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:/*@__PURE__*/ new nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ps.meshphysical_vert,fragmentShader:ps.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ ao([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:/*@__PURE__*/ new nn(0)}}]),vertexShader:ps.meshtoon_vert,fragmentShader:ps.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ ao([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:ps.meshmatcap_vert,fragmentShader:ps.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ ao([z.points,z.fog]),vertexShader:ps.points_vert,fragmentShader:ps.points_frag},dashed:{uniforms:/*@__PURE__*/ ao([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ps.linedashed_vert,fragmentShader:ps.linedashed_frag},depth:{uniforms:/*@__PURE__*/ ao([z.common,z.displacementmap]),vertexShader:ps.depth_vert,fragmentShader:ps.depth_frag},normal:{uniforms:/*@__PURE__*/ ao([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:ps.meshnormal_vert,fragmentShader:ps.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ ao([z.sprite,z.fog]),vertexShader:ps.sprite_vert,fragmentShader:ps.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ps.background_vert,fragmentShader:ps.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new R}},vertexShader:ps.backgroundCube_vert,fragmentShader:ps.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ps.cube_vert,fragmentShader:ps.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ps.equirect_vert,fragmentShader:ps.equirect_frag},distance:{uniforms:/*@__PURE__*/ ao([z.common,z.displacementmap,{referencePosition:{value:/*@__PURE__*/ new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ps.distance_vert,fragmentShader:ps.distance_frag},shadow:{uniforms:/*@__PURE__*/ ao([z.lights,z.fog,{color:{value:/*@__PURE__*/ new nn(0)},opacity:{value:1}}]),vertexShader:ps.shadow_vert,fragmentShader:ps.shadow_frag}};ms.physical={uniforms:/*@__PURE__*/ ao([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new R},clearcoatNormalScale:{value:/*@__PURE__*/ new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new R},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new R},transmissionSamplerSize:{value:/*@__PURE__*/ new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new R},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new nn(0)},specularColor:{value:/*@__PURE__*/ new nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new R},anisotropyVector:{value:/*@__PURE__*/ new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new R}}]),vertexShader:ps.meshphysical_vert,fragmentShader:ps.meshphysical_frag},(/* @__PURE__ */ new R()).set(-1,0,0,0,1,0,0,0,1),(/* @__PURE__ */ new R()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hs={uInk:{value:1},uHaze:{value:new nn(.62,.62,.62)},uTime:{value:0}},gs=`vec3(.0135, .0147, .0068)`,_s=.18,vs=e=>e.replace(/^(\s*)varying/gm,`$1centroid varying`);function ys(e={},t=!1){let n=new fo({vertexColors:!0,roughness:.8,metalness:0,...t&&{transparent:!0,forceSinglePass:!0,blending:5,blendSrc:201,blendDst:205}}),r=new nn(e.youth?.[0]??986640),i={uTime:hs.uTime,uSpirit:{value:0},uHalo:{value:0},uYoung:{value:0},uShut:{value:0},uFoot:{value:new I(0,1)},uYouth:{value:new ye(r.r,r.g,r.b,e.youth?.[1]??.011)},uInk:hs.uInk,uHaze:hs.uHaze,uRim:{value:e.rim??.35},uForm:{value:e.form??.5},uEdge:{value:e.edge??0},uHair:{value:e.hair??.5},uSheen:{value:e.sheen??.3},uFarK:{value:e.far??.3},uGlossy:{value:e.gloss??0}},a=e.pelt?.();return a?.cards&&(n.side=2),n.onBeforeCompile=e=>{Object.assign(e.uniforms,i,a?.uniforms),a&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aLie; attribute float aBand; varying vec4 vLie; varying float vBand; varying vec3 vStrand;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLie = aLie; vBand = aBand; vStrand = aLie.xyz;
#ifdef USE_SKINNING
vStrand = (skinMatrix * vec4(vStrand, 0.)).xyz;
#endif
vStrand = normalMatrix * vStrand;`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 pFlat = normal;
${a.form}
if (vLie.w < 1.5) normal = normalize(mix(pFlat, normal, smoothstep(.15, .5, abs(dot(pFlat, normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)))))))); // where a folded leg pulls the skin, hairs would stand up as bright specks`)),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aMat; attribute float aAge, aNear; centroid varying float vTone, vGloss, vOcc, vAge; varying float vFar; varying vec3 vBind; uniform float uYoung, uShut; uniform vec4 uYouth;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vAge = aAge * (aAge > 0. ? uYoung : -uShut); vTone = mix(aMat.x, uYouth.w, vAge); vGloss = aMat.y; vOcc = aMat.z; vBind = position; vFar = modelMatrix[3].z - (modelMatrix * vec4(transformed, 1.0)).z;
if (aNear > 0.) { vec4 cNear = projectionMatrix * (mvPosition + vec4(0., 0., aNear * smoothstep(0., .45, dot(normalize(vNormal), normalize(-mvPosition.xyz))), 0.)); /* only what faces us, or the inside of a thin ear would shine through its outside */ gl_Position.z = cNear.z / cNear.w * gl_Position.w; }`),e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,vs(ps.color_pars_vertex)),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,vs(ps.color_pars_fragment)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>

centroid varying float vTone, vGloss, vOcc, vAge; varying float vFar; varying vec3 vBind; uniform float uInk, uRim, uForm, uEdge, uHair, uSheen, uFarK, uGlossy, uSpirit, uHalo, uYoung, uTime; uniform vec2 uFoot; uniform vec3 uHaze; uniform vec4 uYouth;
float h31(vec3 p) { p = fract(p * vec3(.1031, .11369, .13787)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }${a?`varying vec3 vStrand;${a.head}`:``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 hw = fwidth(vBind); float hf = max(hw.x, max(hw.y, hw.z)); // strands finer than a pixel would only sparkle
        float hair = (vn(vBind * vec3(26., 90., 90.) + vBind.yxx * 22.) - .5) * .4 * smoothstep(.012, .004, hf) + (vn(vBind * vec3(95., 420., 420.) + vBind.yxx * 60.) - .5) * .6 * smoothstep(.003, .001, hf);
        diffuseColor.rgb = mix(diffuseColor.rgb, uYouth.rgb, vAge) * (1. + hair * uHair) * mix(.35, 1., vOcc); float tone = vTone;${a?`${a.colour}
        if (vLie.w < 0.) { float far = 1. + vLie.w * smoothstep(.0008, .003, hf); diffuseColor.rgb *= far; tone *= far; } // mark -0.8: a loose pale hair in a dark coat; from afar it would hit a sample here and there and sparkle, so it grows by so much darker
        diffuseColor.rgb = mix(diffuseColor.rgb, uYouth.rgb * (1. + hair * uHair) * mix(.35, 1., vOcc), vAge); tone = mix(tone, uYouth.w, vAge);`:``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(.95, .38, vGloss) + hair * .25;`).replace(`#include <opaque_fragment>`,`${a?.light??``}
        vec3 cN = normalize(vNormal), cV = normalize(vViewPosition); float cE = dot(cN, cV), cUp = smoothstep(-.35, .85, cN.y);
        // Skin of the belly that a folded leg has pulled round to our side still carries its downward normal: it would glint like an edge although we look straight at it.
        float cPulled = smoothstep(-.2, -.7, cN.y) * smoothstep(.2, .5, abs(dot(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), cV)) - cE); outgoingLight -= reflectedLight.indirectSpecular * cPulled * .8;
        float cF = max(0., 1. - abs(cE)), cR = cF * cF * cF * vOcc;
        outgoingLight -= reflectedLight.directSpecular * .85 * smoothstep(.5, .62, vGloss) * smoothstep(.3, .7, cF); // the low sun behind them would glint on top of the nose, on the root of the tongue and inside the lip, where their own head keeps it off
        float cLit = smoothstep(.19, .36, uHaze.g), cPale = smoothstep(.2, .6, tone); // haze is .18 in the alley, .38 in the open forest
        float cTone = tone * mix(1., (.2 + .92 * pow(max(0., cN.y * .5 + .5), .9)) * mix(.25, 1., vOcc) * (.62 + .38 * smoothstep(0., .42, vBind.y)), uForm) * (1. + hair * uHair * .5) * (1. - uFarK * smoothstep(.02, .2, vFar));
        cTone *= (1. - .06 * cPale * cLit) * (1. - uEdge * mix(cF * cF, 1.25 * cF * sqrt(cF), cLit)); // where the fog itself is bright, a pale coat needs a soft charcoal outline instead of a rim of light
        vec3 cMono = vec3(cTone) + uHaze * cR * uRim * (.15 + .85 * cUp) * (1. - cPale * cLit);
        float cShine = pow(cUp, 5.) * .1;${a?`
        if (uGlossy > 0.) { vec3 cT = normalize(vStrand + cN * (.12 + pHair * .3)); float cA = dot(cT, normalize(cV + vec3(0., 1.15, .1))); cShine = mix(cShine, pow(max(0., 1. - cA * cA), 14.) * smoothstep(.05, .8, cN.y) * (.5 + .7 * max(-.5, pHair)) * .7 + pow(cUp, 5.) * .03, uGlossy * pFur); }`:``}
        vec3 cEdge = uHaze * cR * .26 * (.3 + .7 * cUp), cSky = vec3(.4, .55, .85) * uSheen * .085 * cUp * cUp * (.6 + hair); // light through the edge of the fur, sky on the back
        // Black fur is the darkest thing in the golden air of the park: it neither takes the colour of the lamps nor the veil that the last pass lays over the picture (hence the subtraction); light only grazes it, silver-blue.
        // Slightly bluish greys count as silver hair and stay neutral in the same way.
        float cBlack = ${a?`pBlack * `:``}smoothstep(.032, .01, dot(diffuseColor.rgb, vec3(.333))), cCool = diffuseColor.b - diffuseColor.r, cSilver = max(cBlack, smoothstep(.0, .006, cCool) * smoothstep(.62, .5, cCool / max(1e-3, diffuseColor.b))); outgoingLight -= min(max(vec3(0.), outgoingLight), (reflectedLight.directSpecular + reflectedLight.indirectSpecular) * uGlossy * cBlack * .75 * smoothstep(.9, .6, vGloss)); /* below zero is allowed: the veil fills it up again */ outgoingLight = mix(outgoingLight, dot(outgoingLight, vec3(.3, .59, .11)) * mix(vec3(.95, 1., 1.04), vec3(.86, .98, 1.2), cBlack * (1. - .7 * uGlossy)), cSilver * .85);
        vec3 cCoat = outgoingLight + (cEdge + cSky) * (.25 + diffuseColor.rgb) + cBlack * (mix(vec3(.27, .34, .4), vec3(.31, .335, .36), uGlossy) * uSheen * (cF * cF * (.12 + .88 * cUp) * .55 + cShine) * (.6 + hair * 1.7) * smoothstep(.85, .6, vGloss) * vOcc) - cSilver * ${gs} * uHaze.r;
        float cWet = smoothstep(.9, 1., vGloss); if (cWet > 0.) { float cS = dot(reflect(-cV, normalize(cN + (vn(vBind * 520.) - .5) * .22 * smoothstep(.003, .001, hf))), vec3(.22, .86, .46)); cS = (pow(max(0., cS), 22.) * mix(1., .5, smoothstep(.002, .006, hf)) + .12 * pow(max(0., cS), 3.)) * (1. - cF * cF); cCoat += cWet * (cS * vec3(.5, .54, .58) + diffuseColor.rgb * .9 * smoothstep(-.9, .3, dot(reflect(-cV, cN), viewMatrix[1].xyz))); cMono += uHaze * cWet * cS * .3; } // wet leather mirrors the sky, weaker where the gleam is narrower than a pixel, and shows its colour against the whole bright horizon
        outgoingLight = mix(mix(vec3(-${gs} * uHaze.r), cCoat, smoothstep(-.5, 0., vGloss)) /* into a hole (Brush gloss below 0) no light falls */, cMono, uInk);
        #include <opaque_fragment>
        #ifndef OPAQUE // fading: they stay themselves until they are gone, the black one black and with all her colours, only thinner and thinner; light rises from the paws and gathers in the outline, never enough to make a white figure of them
          vec3 cW = fwidth(vNormal); float sUp = (cameraPosition.y - dot(vViewPosition, viewMatrix[1].xyz) - uFoot.x) * uFoot.y; gl_FragColor.rgb += uHalo * vec3(1., .93, .78) * cF * cF * cF * (.4 + .6 * cUp) * (1. / (1. + 3. * dot(cW, cW))) * smoothstep(.04, .45, sUp)${a?` * mix(.3, 1., step(.05, dot(vLie.xyz, vLie.xyz)))`:``}; // those who live beyond the bridge: light caught in the edge of the coat, hardly any in cloth, whose thin edges it would bleach, none where a thing is only a pixel or two thick: the edge of an ear would look like a wire; black stays black; near the ground it fades like the glow around them
          float sIn = (.05 + .95 * cF * cF) * .7 * smoothstep(0., .5, uSpirit * 2.2 - .3 - .6 * sUp + .3 * cF * cF - .12 * vn(vBind * 5.)), sForm = (.3 + .7 * cUp) * mix(.3, 1., vOcc) * (1. + hair * uHair * .6) + .5 * cF * cF * cF; // the light rises from the paws; it keeps the shapes of the body, or two who sit close would melt into one white patch
          float sBody = (1. - smoothstep(${_s}, 1., uSpirit)) * mix(1., min(1., (.45 + .55 * smoothstep(0., .8, abs(cE))) * (.55 + .9 * vn(vBind * 4.5 + vec3(0., -uTime * .3, uTime * .11)))), smoothstep(.45, .8, uSpirit)); // it thins out from the outline inwards, like mist
          gl_FragColor = vec4(mix(gl_FragColor.rgb, mix(mix(vec3(.84, .64, .3), vec3(1.4, 1.3, 1.08), sForm), vec3(.3 + .75 * sForm), uInk) + gl_FragColor.rgb * .15, sIn) * sBody, sBody);
        #endif
        if (any(equal(floatBitsToUint(gl_FragColor) & 0x7f800000u, uvec4(0x7f800000u)))) gl_FragColor = vec4(0.); // a splinter of a triangle can come out as no number at all, and one such pixel grows into a black square in the blur passes`)},n.customProgramCacheKey=()=>a?`pelt`:`coat`,n.userData.light=i,n}function bs(e){let t=[-4,-3,-2,-1,0,1,2,3,4].map(e=>e*.4),n=[-3,-2,-1,0,1,2,3].map(e=>e*.33),r=e=>1/(1+e*e),i=e=>e.reduce((e,t)=>e+r(t)*t*t,0)/e.reduce((e,t)=>e+r(t),0),a=i(t),o=i(n),s=(e,t)=>[1,e,t,e*t,e*e-a,t*t-o],c=[0,0,0,0,0,0],l=[0,0,0,0,0,0];for(let i of t)for(let t of n){let n=r(i)*r(t),a=e(i,t);s(i,t).forEach((e,t)=>{c[t]+=n*e*a,l[t]+=n*e*e})}return(e,t)=>s(e,t).reduce((e,t,n)=>e+t*c[n]/l[n],0)}function xs(e,t,n=0,r,i=1,a=3.4){let o=[],s=[],c=[],l=[],u=[],d=new ne,f=new L,p=new L,m=new L(0,1,0),h=new xe;e.forEach((e,g)=>{p.crossVectors(m,e.dir).normalize(),d.setFromRotationMatrix(h.makeBasis(p,f.crossVectors(e.dir,p).clone(),e.dir));let _=o.length/3,v=t*i,y=r&&bs((t,n)=>r(f.set(t*v,n*v,0).applyQuaternion(d).add(e.p),e.dir)),b=(e,t)=>y(e,t)+.0015+.24*v*Math.max(0,1-(e*e+t*t)/1.6),x=y?b(0,0):0;for(let r=0;r<=6;r++)for(let a=0;a<=16;a++){let p=r/6*Math.PI*.5,m=a/16*Math.PI*2;f.set(Math.sin(p)*Math.cos(m)*(1+n),Math.sin(p)*Math.sin(m)*(1+n),Math.cos(p));let h=y?b(f.x/i,f.y/i):0;if(s.push(f.x,f.y,y?(h-x)/t:f.z),f.z*=y?0:.6,f.multiplyScalar(t).applyQuaternion(d).add(e.p).addScaledVector(e.dir,h),o.push(f.x,f.y,f.z),c.push(g),l.push(e.dir.x*t,e.dir.y*t,e.dir.z*t),r&&a){let e=_+r*17+a;u.push(e-16-2,e-1,e,e-16-2,e,e-16-1)}}_=o.length/3;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(n,r,0),f.copy(e.dir).multiplyScalar(t*.6).add(e.p),o.push(f.x,f.y,f.z),c.push(2+g),f.copy(e.dir).multiplyScalar(t*a),l.push(f.x,f.y,f.z);u.push(_,_+1,_+2,_,_+2,_+3)});let g=new ti;return g.setAttribute(`position`,new mr(o,3)),g.setAttribute(`aLocal`,new mr(s,3)),g.setAttribute(`aKind`,new mr(c,1)),g.setAttribute(`aDir`,new mr(l,3)),g.setIndex(u),g}function Ss(e){let t=e=>new nn(e);return new uo({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{uInk:hs.uInk,uHaze:hs.uHaze,uLids:{value:new I(1,1)},uLidFur:{value:new ye(...t(e.shut??0).toArray(),e.shut===void 0?0:1)},uLidFur2:{value:new ye(...t(e.shut2??e.shut??0).toArray(),e.shut2===void 0?0:1)},uSpan:{value:e.span??1},uGlow:{value:e.glow},uGlow2:{value:e.glow2??e.glow},uPower:{value:1},uCore:{value:e.core??1},uIris:{value:t(e.iris)},uIris2:{value:t(e.iris2??e.iris)},uSlit:{value:e.pupil===`slit`?1/(e.pupilHigh??1):0},uPupil:{value:e.pupilSize??.55},uDark:{value:e.dark??.015},uLid:{value:t(e.lid??788487)},uLook:{value:new I},uKind:{value:new ye(e.glint??1,e.round??1,e.slant??.1,e.full??1)},uGone:{value:0},uSky:{value:e.sky??0},uSkin:{value:new ye(...e.skin??[0,0,0,0])},uSkin2:{value:new I(e.skin?.[4]??0,e.skin?.[5]??0)},uLiner:{value:e.liner??0},uGlass:{value:e.glass??0},uSoft:{value:e.skin?.[6]??.1},uPeak:{value:e.peak??0},uFar:{value:e.far??1},uPull:{value:e.snug?e.pull??.16:(e.span??1)<1?.3375:.45},uBall:{value:+!!e.snug},uLash:{value:e.lash??1},uFold:{value:new ye(...t(e.fold?.[0]??0).toArray(),e.fold?.[1]??0)},uWet:{value:e.wet??0}},vertexShader:`uniform float uPull, uSpan; attribute vec3 aLocal, aDir; attribute float aKind; centroid varying vec3 vL; varying vec3 vV; varying float vK; // centroid: where the lids turn away edge-on, a pixel at their rim would read far beyond it, land in the middle of the eye and glow as a white speck beside it
      void main() {
        vec3 N = normalize(aDir), X = normalize(cross(vec3(0., 1., 0.), N)), C = -(vec4(modelViewMatrix * vec4(position, 1.)).xyz * mat3(modelViewMatrix)); vV = vec3(dot(C, X), dot(C, cross(N, X)), dot(C, N)); // where the camera is, seen from the eye
        vL = aLocal; vK = aKind; vec4 p = modelViewMatrix * vec4(position, 1.); vec3 d = mat3(modelViewMatrix) * aDir; float size = length(d);
        if (aKind > 1.5) { vL.z = smoothstep(-.05, .45, dot(d / size, normalize(-p.xyz))); p.xy += aLocal.xy * size; }
        gl_Position = projectionMatrix * p; p.z += size * (aKind > 1.5 ? max(uPull * 2., uSpan * .9) : mix(min(uPull, .16), uPull, smoothstep(.25, .45, normalize(vV).z)) /* seen across the bridge of the nose its inner corner is hidden, as it should be */); vec4 q = projectionMatrix * p; gl_Position.z = q.z / q.w * gl_Position.w;
      }`,fragmentShader:`uniform vec2 uLids; uniform vec4 uLidFur, uLidFur2; float uOpen; uniform float uInk, uSpan, uGlow, uGlow2, uPower, uCore, uSlit, uPupil, uDark, uGone, uSky, uLiner, uFar, uBall, uLash, uWet, uGlass, uSoft, uPeak; uniform vec3 uIris, uIris2, uLid, uHaze; uniform vec2 uLook; uniform vec4 uKind, uSkin, uFold; uniform vec2 uSkin2; centroid varying vec3 vL; varying vec3 vV; varying float vK;
      void main() {
        uOpen = vK < .5 || abs(vK - 2.) < .5 ? uLids.x : uLids.y; vec3 V = normalize(vV); vec2 e = vL.xy / uSpan, E = e - uBall * V.xy * (dot(V.xy, e) / (1. + max(0., V.z)) + vL.z / uSpan); vec2 fold = vec2(0.); float d = length(vL.xy), o = length(e), s = smoothstep(.05, .9, uInk), g = (vK < .5 || abs(vK - 2.) < .5 ? uGlow2 : uGlow); // as the colours come back the light of the silhouette draws together into the glint of a dark eye; paling where it stands it would make the eye look clouded
        if (vK > 1.5) { float a = pow(max(0., 1. - o), 2.8) * .42 * g * s * uPower * vL.z * smoothstep(.05, .5, uOpen); gl_FragColor = vec4(vec3(a) * (1. - uGone), 0.); return; }
        // almond between dark lids; x runs towards the nose, where the corner lies a little lower
        float x = vK > .5 ? e.x : -e.x, shut = 1. - uOpen, arch = 1. - x * x * 1.25, y = e.y + uKind.z * x + shut * (.12 + .3 * arch), top = (x - uPeak) / (x > uPeak ? .894 - uPeak : .894 + uPeak), f = y > 0. ? y - .6 * uKind.y * uOpen * (1. - top * top) : -y - .46 * uKind.y * uOpen * arch, w = fwidth(f), open_ = smoothstep(w, -w, f) * smoothstep(0., .12, uOpen), lid = mix(1., .3 + .3 * max(0., arch), shut * shut), lids = smoothstep(.36 * lid, .16 * lid, f);
        if (uSkin.x > 0.) { // drawn out into both corners; its edge is made of hairs, and between the lashes at the nose it fades
          float nose = step(0., x), S = x > 0. ? x / uSkin.z : -x / uSkin.x, k = min(1., S), kt = pow(min(1., x > uPeak ? (x - uPeak) / (uSkin.z - uPeak) : (uPeak - x) / (uSkin.x + uPeak)), mix(1.5, mix(1.6, 2.4, nose), uBall)), kb = pow(k, mix(1.5, mix(2.05, 1.46, nose), uBall)), sh = mix(1., .3, shut), c = (x > 0. ? uSkin.w : uSkin.y) * mix(1., .5, shut), yy = e.y + shut * (.12 + .3 * max(0., arch)), px = fwidth(e.y), soft = max(px, mix(uSoft, min(uSoft, .1), (1. - nose) * k) + (.35 + .25 * uBall) * nose * kt), t = x * mix(31., 17., uBall) - e.y * mix(19., 34., uBall * nose);
          float hairs = (sin(t + sin(x * 9. + e.y * 5.)) * (.25 + .25 * sin(t * .37 + 1.)) + .2 * sin(t * 2.3 + 1.7)) * smoothstep(.12, .04, px) * (uLash + uBall * nose * kt * 1.2);
          lids = smoothstep(-soft, soft, min(mix(.6 * uKind.y * uOpen + uSkin2.x * sh, c, kt) - yy, yy + mix(.46 * uKind.y * uOpen + uSkin2.y * sh, -c, kb)) + hairs * soft - step(.11, uSoft) * (1. - nose) * k * k * soft /* a soft rim, yet the outer corner ends in a point, not in a smudge */) * smoothstep(1.08, mix(.88, .6, nose), S);
          if (uFold.a > 0.) { float q = yy - mix(.6 * uKind.y * uOpen + uSkin2.x * sh, c, kt), run = smoothstep(1.02, .6, S) * smoothstep(0., .7, uOpen) * uFold.a * (1. - uInk), hs = hairs * .1; fold = vec2(smoothstep(.02, .1, q + hs) * smoothstep(.3, .16, q + hs), smoothstep(.2, .34, q) * smoothstep(.62, .36, q) * .5) * run; }
        } else if (uSpan < 1.) { float R = .97 / uSpan, q = min(1., abs(x) / R), open = mix(1., .35, shut); q = x > 0. ? 1. - q * q : 1. - pow(q, 1.2); lids = max(lids, (y > 0. ? smoothstep(.06, -.06, y - (.6 * uKind.y + .15) * open * q) : smoothstep(.12, -.12, -y - (.46 * uKind.y + .33) * open * q)) * (x > 0. ? smoothstep(.98, .55, x / R) : 1.)); }
        lids *= smoothstep(1., .85, d); if (uBall > .5) { float side = smoothstep(.1, .34, V.z); lids *= side; open_ *= side; } // asleep, a thin curved line is left. An eye on the far side of the face, seen edge-on, would be a black splinter with a white dot
        if (uLiner > 0.) { float s = (x - .3) / (1. + .85 * uLiner), b = (vL.y + uKind.z * x - .04) / (.5 + .55 * uLiner); lids = max(lids, smoothstep(1.12, .84, abs(b) / max(.02, pow(max(0., 1. - s * s), s < 0. ? .5 : .8))) * step(abs(s), 1.) * (1. - smoothstep(.15, .8, shut))); } // asleep, only the line is left in the fur of the lids
        vec4 lidFur = vK < .5 || abs(vK - 2.) < .5 ? uLidFur2 : vec4(uLidFur.rgb, 0.); float furry = uLidFur.w * (1. - uInk) * smoothstep(.4 - .25 * lidFur.w, .95 - .35 * lidFur.w, shut), down = y > 0. ? y * 1.25 : -y * 1.7; if (furry > 0.) lids = max(lids, furry * smoothstep(1.1, .7, length(vec2(x * .95, down)))); // the shut lid is a hill of fur with a dark line at its foot
        vec2 p = E - uLook * .3; float pd = uSlit > .5 ? length(p * vec2(1. / max(.12, uPupil), .95 * uSlit)) : length(p) / max(.05, uPupil), ring = length(p) / uKind.w;
        vec3 iris = (vK < .5 ? uIris2 : uIris) * (.55 + 2.3 * smoothstep(.15, .7, ring) * smoothstep(.45, -.55, e.y)) * smoothstep(.98, .8, ring); vec3 c = mix(iris, vec3(.002), smoothstep(1.16, .88, pd)); // light falls through and pools at the bottom of the iris; the glint stays a pixel wide from afar
        c *= mix(.3, 1., smoothstep(-.02, -.26, f)); float glint = smoothstep(.24 + .07 * uGlass, .15 - .1 * uGlass, length(E - vec2(.18, .24)) / max(uKind.x, min(1.3, 3.8 * fwidth(e.y)))) + .06 * smoothstep(.3, .05, length((E + vec2(.2, .3)) * vec2(.7, 1.3)));
        c += uSky * vec3(.085, .098, .11) * smoothstep(-.12, .5, e.y + .2 * e.x) * smoothstep(1., .55, o);
        float away = smoothstep(.08, .24, fwidth(e.y)), wet = (f + .02) / .045; vec3 dark = vec3(uDark) + glint * .7 * (1. - .5 * uBall * away), natural = mix(mix(uLid, lidFur.rgb * (.7 + .6 * smoothstep(-.35, .45, y)) * (1. + .22 * lidFur.w * sin(x * 31. + 7. * y + 2.2 * sin(y * 8. + x * 13.)) * smoothstep(.12, .03, fwidth(e.x))), furry * smoothstep(.05, .05 + max(.09, w), f)), mix(c + glint * mix(.9, .5, uBall) * mix(1., uFar, away), dark, uInk), open_) + uWet * vec3(.11, .125, .14) * exp(-wet * wet) * smoothstep(.02, -.14, y) * (.35 + .65 * smoothstep(-.1, .55, abs(x + .12))) * smoothstep(.84, .6, abs(x)) * uOpen * (1. - .85 * smoothstep(.03, .16, fwidth(e.y))) - ${gs} * uHaze.r * (1. - uInk); float na = max(open_, lids); // as deep as black fur, see coatMaterial
        o = length(e - vec2(.18, .24) * (1. - s)) / mix(.24, uCore, s) / mix(.5, 1., uPower); float shine = smoothstep(.86, .7, o) * smoothstep(uOpen, uOpen - .16, abs(e.y + (1. - uOpen) * .3)) * smoothstep(0., .14, uOpen); /* asleep it is dark */ vec3 white = vec3(smoothstep(0., .5, uPower) * (1. - .25 * smoothstep(.5, .86, o)));
        g *= mix(s, smoothstep(0., .15, s), shine); float a = mix(na, shine, g), fa = (1. - a) * max(fold.x, fold.y); if (a + fa < .01) discard; gl_FragColor = vec4(mix(natural * na, white * shine, g) + (1. - a) * fold.x * uFold.rgb, a + fa) * (1. - uGone);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}let{min:B,max:V,abs:Cs,sqrt:ws,hypot:Ts,floor:Es,ceil:ec}=Math,tc=(e,t,n)=>e+(t-e)*n,nc=(e,t)=>({min:[e[0]-t,e[1]-t,e[2]-t],max:[e[0]+t,e[1]+t,e[2]+t]}),rc=(e,t,n)=>{if(!t)return(t,r,i)=>n(t-e[0],r-e[1],i-e[2]);let[r,i,a,o,s,c]=[Math.cos(t[0]),Math.sin(t[0]),Math.cos(t[1]),Math.sin(t[1]),Math.cos(t[2]),Math.sin(t[2])],l=[s*a,s*o*i-c*r,s*o*r+c*i,c*a,c*o*i+s*r,c*o*r-s*i,-o,a*i,a*r];return(t,r,i)=>(t-=e[0],r-=e[1],i-=e[2],n(l[0]*t+l[3]*r+l[6]*i,l[1]*t+l[4]*r+l[7]*i,l[2]*t+l[5]*r+l[8]*i))},ic=(e,t,n,r,i)=>{let a=e=>t===n?0:V(B(0,3*(n-t)),B(V(0,3*(n-t)),e)),o=a((n-e)/2),s=a((r-t)/2),c=i*i,l=c*i;return t*(2*l-3*c+1)+o*(l-2*c+i)+n*(3*c-2*l)+s*(l-c)},ac=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i);function H(e,t,n={}){let r=n.steps??6,i=(t.length-1)*r,a=new Float64Array((i+1)*6),o=e=>t[V(0,B(t.length-1,e))],s=n.box??2,c=n.cap??[1,1],l=!!n.folds;for(let e=0;e<=i;e++){let n=B(t.length-2,Es(e/r)),i=e/r-n;for(let t=0;t<6;t++)a[e*6+t]=(t<2||t===5?ac:ic)(o(n-1)[t]??0,o(n)[t]??0,o(n+1)[t]??0,o(n+2)[t]??0,i)}let u=[1e9,1e9,1e9],d=[-1e9,-1e9,-1e9];for(let e=0;e<=i;e++){let t=V(a[e*6+2],a[e*6+3]),n=[a[e*6],a[e*6+1],a[e*6+5]],r=[t,t,a[e*6+4]];for(let e=0;e<3;e++)u[e]=B(u[e],n[e]-r[e]),d[e]=V(d[e],n[e]+r[e])}let f=new Float64Array(i*2),p=new Float64Array(i*2+2),m=new Float64Array(i),h=(e,t,n,r)=>{let i=Ts(n,r)||1;return e[t*2]=n/i,e[t*2+1]=r/i,i};for(let e=0;e<i;e++)m[e]=h(f,e,a[e*6+6]-a[e*6],a[e*6+7]-a[e*6+1]);for(let e=0;e<=i;e++){let t=V(0,e-1),n=B(i-1,e);h(p,e,f[t*2]+f[n*2],f[t*2+1]+f[n*2+1])}let g=[0,i].map((e,t)=>V(.001,c[t]*(a[e*6+2]+a[e*6+3])/2)),_=1.6,v=NaN,y=NaN,b=!1,x=0,S=0,C=0,w=1,T=0,E=0,D=new Float64Array(i),O=[0,0],k=[0,0],A=[1,1],j=[1,1],M=[0,0],ee=[0,0],N=[0,0],P=[0,0],F=[0,0],te=e=>{let t=e*6+2,n=a[t]+(a[t+6]-a[t])*S,r=a[t+1]+(a[t+7]-a[t+1])*S,i=V(-1,B(1,C/(.6*B(n,r))));w=(n+r+(n-r)*i*(1.5-.5*i*i))/2},I=(e,t,n)=>{let r=e*6,o=r+6,s=(t-a[r])*p[e*2]+(n-a[r+1])*p[e*2+1],c=(a[o]-t)*p[e*2+2]+(a[o+1]-n)*p[e*2+3];if(S=s<0||c<0?s<c?0:1:s/(s+c||1),T=V(0,-s,-c),C=(n-a[r+1]-(a[o+1]-a[r+1])*S)*f[e*2]-(t-a[r]-(a[o]-a[r])*S)*f[e*2+1],te(e),!(E=T>0?e===0&&S===0?1:e===i-1&&S===1?2:0:0))return Cs(C)-w+_*T;let l=g[E-1];return(Ts(C/w,T/l)-1)*B(w,l)},ne=(e,t)=>{let n=0,r=0,o=1e9;for(let s=0;s<i;s++){let i=s*6,c=e-a[i],l=t-a[i+1],u=B(m[s],V(0,c*f[s*2]+l*f[s*2+1])),d=c-u*f[s*2],p=l-u*f[s*2+1],h=d*d+p*p;h<o&&(o=h,n=s,r=u/m[s])}S=r;let s=n*6,c=e-a[s]-(a[s+6]-a[s])*S,l=t-a[s+1]-(a[s+7]-a[s+1])*S;return C=l*f[n*2]-c*f[n*2+1],(E=n===0&&S===0?1:n===i-1&&S===1?2:0)?T=Cs(c*f[n*2]+l*f[n*2+1]):(C=(C<0?-1:1)*ws(o),T=0),te(n),n},L=(e,t)=>{let n=t*6,r=(Cs(C)/w)**(s-1);O[e]=t+S,j[e]=w,A[e]=a[n+4]+(a[n+10]-a[n+4])*S,k[e]=a[n+5]+(a[n+11]-a[n+5])*S,M[e]=r*Cs(C)/w,ee[e]=r/w,P[e]=E?T/(g[E-1]*g[E-1]):0,N[e]=P[e]*T,F[e]=E?0:_*T},re=(e,t)=>{if(v=e,y=t,!l)return L(0,ne(e,t));let n=0,r=-1;for(let r=0;r<i;r++)(D[r]=I(r,e,t))<D[n]&&(n=r);I(n,e,t),L(0,n);let a=0;for(let e=-1;e<2;e+=2)for(let t=n+e,o=D[n];t>=0&&t<i;t+=e)D[t]>o?o=D[t]:o-D[t]>a&&(a=o-D[t],r=t);(b=r>=0)&&(I(r,e,t),L(1,r),x=B(.13,a*2)+1e-6)},ie=(e,t)=>{let n=Cs(t-k[e])/A[e],r=s===2?n:n**(s-1),i=M[e]+r*n,a=s===2?ws(i):i**(1/s),o=r/A[e],c=i>1e-12?a/i*ws(ee[e]*ee[e]+o*o):0;if(!N[e])return(a<.05?-B(j[e],A[e]):(a-1)/c)+F[e];let l=ws(a*a+N[e]);return l<.05?-B(j[e],A[e]):(l-1)*l/ws(a*a*c*c+P[e]*P[e])},R=(e,t,n)=>{(e!==v||t!==y)&&re(e,t);let r=ie(0,n);if(!b)return r;let i=ie(1,n),a=V(x-Cs(r-i),0)/x;return B(r,i)-a*a*x*.25};return{bones:e,...n,d:R,min:u,max:d,along:(e,t)=>((e!==v||t!==y)&&re(e,t),O[0]/i)}}function oc(e,t,n,r,i,a={}){let o=a.flat??1,s=n[0]-t[0],c=n[1]-t[1],l=(n[2]-t[2])/o,u=s*s+c*c+l*l||1e-9,d=V(r,i),f=(e,n,r)=>B(1,V(0,((e-t[0])*s+(n-t[1])*c+(r-t[2])/o*l)/u));return{bones:e,...a,along:f,d:(e,n,a)=>{let u=f(e,n,a),d=e-t[0]-s*u,p=n-t[1]-c*u,m=(a-t[2])/o-l*u;return(ws(d*d+p*p+m*m)-r-(i-r)*u)*B(1,o)},min:[B(t[0],n[0])-d,B(t[1],n[1])-d,B(t[2],n[2])-d],max:[V(t[0],n[0])+d,V(t[1],n[1])+d,V(t[2],n[2])+d]}}function U(e,t,n,r={}){let[i,a,o]=[1/n[0],1/n[1],1/n[2]],s=B(...n);return{bones:e,...r,...nc(t,V(...n)),d:rc(t,r.e,(e,t,n)=>{e*=i,t*=a,n*=o;let r=ws(e*e+t*t+n*n);e*=i,t*=a,n*=o;let c=ws(e*e+t*t+n*n);return c<1e-6?-s:r*(r-1)/c})}}function sc(e,t,n,r,i={}){let a=i.taper??0;return{bones:e,...i,...nc(t,Ts(...n)*(1+a*.5)),d:rc(t,i.e,(e,t,i)=>{let o=a?1-a*B(1,V(-1,e/n[0]))/2:1,s=Cs(e)-n[0]+r,c=Cs(t)-n[1]*o+r,l=Cs(i)-n[2]*o+r;return Ts(V(s,0),V(c,0),V(l,0))+B(V(s,c,l),0)-r})}}function cc(e,t,n,r,i={}){let a=n.length,o=[],s=(e,t)=>n[(e+a)%a][t];for(let e=0;e<a;e++)for(let t=0;t<(i.sharp?1:5);t++)for(let n of[0,1])o.push(ac(s(e-1,n),s(e,n),s(e+1,n),s(e+2,n),t/5));let c=o.length/2,l=V(...n.map(e=>Ts(...e)))*1.1+r,u=i.bend??0,d=i.fold??0,f=V(...n.map(e=>e[1])),p=B(...n.map(e=>e[1])),m=[0,0,0],h=rc(t,i.e,(e,t,n)=>{m[1]=t,n-=u*t*t+d*e*e;let i=1e9,a=1;for(let n=0,r=c-1;n<c;r=n++){let s=o[n*2],c=o[n*2+1],l=o[r*2]-s,u=o[r*2+1]-c,d=e-s,f=t-c,p=B(1,V(0,(d*l+f*u)/(l*l+u*u||1e-12))),m=d-l*p,h=f-u*p;i=B(i,m*m+h*h);let g=t>=c,_=t<o[r*2+1],v=l*f>u*d;(g&&_&&v||!g&&!_&&!v)&&(a=-a)}let s=a*ws(i),l=Cs(n)-r/2*B(1,.35+V(0,-s)/(r*1.6));return(Ts(V(s,0),V(l,0))+B(V(s,l),0))*(u||d?.85:1)});return{bones:e,...i,d:h,along:(e,t,n)=>(h(e,t,n),B(1,V(0,(f-m[1])/(f-p)))),...nc(t,l+(Cs(u)+Cs(d))*l*l)}}let lc=(e,t,n,r,i={})=>({bones:e,...i,d:r,min:t,max:n}),uc=e=>/R\d*$/.test(e)?e.replace(/R(\d*)$/,`L$1`):e,dc=e=>e.map(e=>({...e,bones:typeof e.bones==`string`?uc(e.bones):e.bones.map(([e,t])=>[uc(e),t]),d:(t,n,r)=>e.d(t,n,-r),along:e.along&&((t,n,r)=>e.along(t,n,-r)),min:[e.min[0],e.min[1],-e.max[2]],max:[e.max[0],e.max[1],-e.min[2]]})),fc=(e,t,n)=>e.map(e=>{let r=Math.cos(n),i=Math.sin(n),a=e=>(n,a,o)=>(n-=t[0],o-=t[2],e(t[0]+n*r-o*i,a,t[2]+n*i+o*r)),o=[1e9,e.min[1],1e9],s=[-1e9,e.max[1],-1e9];for(let n of[e.min[0]-t[0],e.max[0]-t[0]])for(let a of[e.min[2]-t[2],e.max[2]-t[2]]){let e=t[0]+n*r+a*i,c=t[2]-n*i+a*r;o[0]=B(o[0],e),s[0]=V(s[0],e),o[2]=B(o[2],c),s[2]=V(s[2],c)}return{...e,d:a(e.d),along:e.along&&a(e.along),min:o,max:s}}),W=(...e)=>[...e,...dc(e)],pc=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x41c64e6d))^r>>>16)>>>0)/4294967296},mc=e=>e*e*(3-2*e);function hc(e,t,n){let r=Es(e),i=Es(t),a=Es(n),o=mc(e-r),s=mc(t-i),c=mc(n-a);return 2*tc(tc(tc(pc(r,i,a),pc(r+1,i,a),o),tc(pc(r,i+1,a),pc(r+1,i+1,a),o),s),tc(tc(pc(r,i,a+1),pc(r+1,i,a+1),o),tc(pc(r,i+1,a+1),pc(r+1,i+1,a+1),o),s),c)-1}let gc=(e,t,n,r)=>{let i=[e];for(let a=e;a<t;){let e=n;for(let[,t,i,o]of r)e=B(e,o+(n-o)*B(1,V(t-a,a-i,0)/(n*6)));i.push(a+=e)}return Float64Array.from(i)};var _c=class{prims;res;nx;ny;nz;f;g;look;inv;constructor(e,t,n={}){this.prims=e,this.res=t;let r=n.pad??0,i=t*3+r,a=e.filter(e=>!e.sub),o=this.g=[0,1,2].map(e=>gc(B(...a.map(t=>t.min[e]))-i,V(...a.map(t=>t.max[e]))+i,t,(n.fine??[]).filter(t=>t[0]===e))),[s,c,l]=o,[u,d,f]=o.map(e=>e.length),p=u*d,m=this.f=new Float32Array(p*f).fill(1);this.nx=u,this.ny=d,this.nz=f;let h=o.map(e=>{let t=1;for(let n=1;n<e.length;n++)t=B(t,e[n]-e[n-1]);return t});this.inv=h.map(e=>1/e),this.look=o.map((e,t)=>{let n=ec((e[e.length-1]-e[0])/h[t])+1,r=new Int32Array(n);for(let i=0,a=0;i<n;i++){for(;a<e.length-2&&e[a+1]<=e[0]+i*h[t];)a++;r[i]=a}return r});let g=new Int8Array(ec(f/4)),_=new Float64Array(g.length);for(let t of e){let e=V(1e-6,t.k??.03),n=i+e,r=e=>{let r=o[e],i=0,a=r.length-1;for(;i<a&&r[i]<t.min[e]-n;)i++;for(;a>i&&r[a]>t.max[e]+n;)a--;return[i,a]},[a,d]=r(0),[f,h]=r(1),[v,y]=r(2);for(let r=f;r<=h;r+=4)for(let i=a;i<=d;i+=4){let a=B(r+4-1,h),o=B(i+4-1,d),f=(s[i]+s[o])/2,b=(c[r]+c[a])/2,x=s[o]-f,S=c[a]-b,C=!1;for(let e=v,r=0;e<=y;e+=4,r++){let i=B(e+4-1,y),a=(l[e]+l[i])/2,o=l[i]-a,s=ws(x*x+S*S+o*o)*1.5,c=t.d(f,b,a);g[r]=c>s+n?0:c<-2.5*(s+n)?2:1,_[r]=c+s,g[r]&&(C=!0)}if(C){for(let d=r;d<=a;d++)for(let r=i;r<=o;r++)for(let i=v,a=0;i<=y;i+=4,a++)if(g[a])for(let o=i,f=B(i+4-1,y),h=o*p+d*u+r;o<=f;o++,h+=p){let i=m[h];if(t.sub?i>e:i<-n-e)continue;let u=g[a]===2?_[a]:t.d(s[r],c[d],l[o]);if(t.sub){let t=V(e-Cs(i+u),0)/e;m[h]=V(i,-u)+t*t*e*.25}else{let t=V(e-Cs(i-u),0)/e;m[h]=B(i,u)-t*t*e*.25}}}}}if(n.displace)for(let e=0,i=0;e<f;e++)for(let a=0;a<d;a++)for(let o=0;o<u;o++,i++)Cs(m[i])<r+t*2&&(m[i]-=n.displace(s[o],c[a],l[e]))}cell(e,t){let n=this.g[e],r=(t-n[0])*this.inv[e];if(!(r>=0)||t>=n[n.length-1])return-1;let i=this.look[e][r|0];for(;n[i+1]<t;)i++;return i+(t-n[i])/(n[i+1]-n[i])}at(e,t,n){let r=this.cell(0,e);if(r<0)return 1;let i=this.cell(1,t);if(i<0)return 1;let a=this.cell(2,n);if(a<0)return 1;let{nx:o,f:s}=this,c=o*this.ny,l=B(r|0,o-2),u=B(i|0,this.ny-2),d=B(a|0,this.nz-2),f=d*c+u*o+l,p=r-l,m=i-u,h=a-d,g=s[f]+(s[f+1]-s[f])*p,_=s[f+o]+(s[f+o+1]-s[f+o])*p,v=s[f+c]+(s[f+c+1]-s[f+c])*p,y=s[f+c+o]+(s[f+c+o+1]-s[f+c+o])*p,b=g+(_-g)*m;return b+(v+(y-v)*m-b)*h}normal(e,t,n,r){let i=(e,t)=>{let n=V(0,this.cell(e,t)|0),r=this.g[e];return(r[n+1]-r[n])*1.5},a=i(0,e),o=i(1,t),s=i(2,n),c=(this.at(e+a,t,n)-this.at(e-a,t,n))/a,l=(this.at(e,t+o,n)-this.at(e,t-o,n))/o,u=(this.at(e,t,n+s)-this.at(e,t,n-s))/s,d=ws(c*c+l*l+u*u)||1;return r[0]=c/d,r[1]=l/d,r[2]=u/d,r}exit(e,t,n=1){let r=Ts(...t),i=[t[0]/r,t[1]/r,t[2]/r],a=this.res*.5,o=t=>this.at(e[0]+i[0]*t,e[1]+i[1]*t,e[2]+i[2]*t),s=0;for(;s<n&&o(s)<0;)s+=a;let c=o(s-a),l=o(s);return s=V(0,s-(l>c?a*l/(l-c):0)),[e[0]+i[0]*s,e[1]+i[1]*s,e[2]+i[2]*s]}polygonise(){let{nx:e,ny:t,nz:n,f:r,g:[i,a,o]}=this,s=e*t,c=new Int32Array(r.length),l=[],u=[],d=[0,1,e,e+1,s,s+1,s+e,s+e+1],f=[0,2,4,6,0,1,4,5,0,1,2,3],p=[1,3,5,7,2,3,6,7,4,5,6,7],m=(e,t,n,r)=>{let i=c[e]-1,a=c[e-t]-1,o=c[e-t-n]-1,s=c[e-n]-1;a<0||o<0||s<0||(r?u.push(i,a,o,i,o,s):u.push(i,o,a,i,s,o))};for(let u=0;u<n-1;u++)for(let n=0;n<t-1;n++)for(let t=0,h=u*s+n*e;t<e-1;t++,h++){if(r[h]>.05||r[h]<-.05)continue;let g=0;for(let e=0;e<8;e++)r[h+d[e]]<0&&(g|=1<<e);if(g===0||g===255)continue;let _=0,v=0,y=0,b=0;for(let e=0;e<12;e++){let t=f[e],n=p[e];if((g>>t&1)!=(g>>n&1)){let i=r[h+d[t]],a=i/(i-r[h+d[n]]);v+=(t&1)+(e<4?a:0),y+=(t>>1&1)+(e>3&&e<8?a:0),b+=(t>>2&1)+(e>7?a:0),_++}}c[h]=l.length/3+1,l.push(i[t]+v/_*(i[t+1]-i[t]),a[n]+y/_*(a[n+1]-a[n]),o[u]+b/_*(o[u+1]-o[u]));let x=(g&1)==1;n&&u&&x!==((g>>1&1)==1)&&m(h,e,s,x),t&&u&&x!==((g>>2&1)==1)&&m(h,s,1,x),t&&n&&x!==((g>>4&1)==1)&&m(h,1,e,x)}let h=l.length,g=new Float64Array(h),_=new Float64Array(h/3),v=(e,t)=>{for(let n=0;n<3;n++)g[e*3+n]+=l[t*3+n];_[e]++};for(let e=0;e<u.length;e+=3){let[t,n,r]=[u[e],u[e+1],u[e+2]];v(t,n),v(n,r),v(r,t)}for(let e=0;e<h;e++){let t=_[e/3|0];t&&(l[e]+=(g[e]/t-l[e])*.5)}return{pos:l,idx:u}}};let vc={1:[[-1,0,-.75,.66],[1,0,.75,.66]],2:[[-1,-.35,-.85,.5],[0,.6,0,1],[1,-.35,.85,.5]],3:[0,1,2].map(e=>{let t=e/3*Math.PI*2+.5,n=Math.cos(t),r=-Math.sin(t);return[n,r,n,r]})},yc=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return e[0]/=t,e[1]/=t,e[2]/=t,e},bc=(e,t,n)=>{let r=e[1]*t[2]-e[2]*t[1],i=e[2]*t[0]-e[0]*t[2];return n[2]=e[0]*t[1]-e[1]*t[0],n[0]=r,n[1]=i,n},xc=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=(t[0]*e[0]+t[1]*e[1]+t[2]*e[2])*(1-r),o=e[0]*r+(t[1]*e[2]-t[2]*e[1])*i+t[0]*a,s=e[1]*r+(t[2]*e[0]-t[0]*e[2])*i+t[1]*a;e[2]=e[2]*r+(t[0]*e[1]-t[1]*e[0])*i+t[2]*a,e[0]=o,e[1]=s},Sc=(e,t,n,r,i)=>{for(let a=0;a<3;a++)i[a]=e[a]*t+n[a]*r;return i},Cc=[0,0,0],wc=[0,0,0],Tc=[0,0,0],Ec=[0,0,0],el=[0,0,0],tl=[0,0,0],nl=[0,0,0],rl=[0,0,0];function il(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=e.sync??0,h=m&&hc(t.x*m+7,t.y*m,t.z*m),g=e.joints,_=e.sides??3,v=vc[_],y=v.length,b=c()-.5+6*h,x=(e.flat??.5)*(b<0?-1:1),S=e.blunt??0,C=e.deep??0,w=e.turn/g*(e.rise?.88+.24*c():.7+.6*c()),T=Math.floor(g*.6),E=(e.end??0)/(g-T),D=(e.hug??0)/g,O=e.crimp?Math.PI*2/e.crimp:0,k=O?(c()-.5)*.8+8*hc(t.x*m+3,t.y*m*.2,t.z*m)-t.y*O:c()*(m?1.2:6.28)+9*h,A=O&&b<0?-1:1,j=_<3?(c()-.5)*2*(e.roll??(_===1?1:.5)):0,M=c(),ee=(e.spread??0)*(c()-.5)*2,N=(e.spread??0)*(c()-.5)*2,P=p&&e.drape,F=e.lit?{x:e.lit[0],y:e.lit[1],z:e.lit[2]*n.z}:P?{x:n.x,y:n.y,z:n.z}:n;if(wc[0]=r.x,wc[1]=r.y,wc[2]=r.z,Tc[0]=n.x,Tc[1]=n.y,Tc[2]=n.z,yc(bc(Tc,wc,Ec)),yc(Sc(Ec,(1-Math.abs(x))*(e.rise?-1:1),Tc,x,el)),bc(Ec,wc,nl),nl[0]*Tc[0]+nl[1]*Tc[1]+nl[2]*Tc[2]<0)for(let e=0;e<3;e++)nl[e]=-nl[e];xc(nl,wc,j);let te=a+.05*i,I=1-.6*S,ne=(i+te)/(g-1+I),L=O?O*ne:e.waves?e.waves*Math.PI*2/g:g>7?1.05:1.4,re=(e.wave??0)/1.4,ie=A*re*ne/L,R=1-(e.edge??0),ae=Math.cos(j),oe=Math.sin(j),se=Math.hypot(l.lie[0],l.lie[1],l.lie[2]),{r:ce,g:le,b:ue,tone:de,gloss:fe}=l,pe=(t,r)=>{for(let{at:e,out:n,r:i}of P.round??[]){let a=me-e[0],o=he-e[1],s=ge-e[2],c=a*n[0]+o*n[1]+s*n[2],l=a-c*n[0],u=o-c*n[1],d=s-c*n[2],f=i/(Math.hypot(l,u,d)||i)-1;f<=0||Math.abs(c)>3*i||(me+=l*f,he+=u*f,ge+=d*f,t>1&&(wc[0]+=l*f/r,wc[1]+=u*f/r,wc[2]+=d*f/r,yc(wc)))}let i=1,a;for(let e of P.over){let t=p[e].at(me,he,ge);t<i&&(i=t,a=p[e])}if(!a)return;let o=P.by*(.12+.88*M)*Math.min(1,3*t/g)-i;if(o<-.004&&t>1){let e=Math.max(0,-o-.006);he-=.45*e*(1-Math.abs(wc[1])),wc[1]-=(.2+30*e)*P.fall,yc(wc)}if(!(i>.02)){if(a.normal(me,he,ge,Cc),o>0){if(me+=Cc[0]*o,he+=Cc[1]*o,ge+=Cc[2]*o,t>1)for(let e=0;e<3;e++)wc[e]+=Cc[e]*o/r;yc(wc)}if(yc(Sc(Tc,.4,Cc,.6,Tc)),!e.lit){F.x=Tc[0]+.7*n.x,F.y=Tc[1]+.7*n.y,F.z=Tc[2]+.7*n.z;let e=Math.hypot(F.x,F.y,F.z)||1;F.x/=e,F.y/=e,F.z/=e}yc(bc(Tc,wc,Ec)),yc(Sc(Ec,(1-Math.abs(x))*(e.rise?-1:1),Tc,x,el))}},me=t.x-r.x*te+Ec[0]*ee+r.x*N,he=t.y-r.y*te+Ec[1]*ee+r.y*N,ge=t.z-r.z*te+Ec[2]*ee+r.z*N;for(let t=0;t<=g;t++){let n=t/g;if(t){let e=w+(t>T?E:0),n=t===g?ne*I:ne;if(xc(wc,el,e),_>1&&xc(nl,el,e),D&&(yc(bc(Tc,wc,Ec)),xc(wc,Ec,D),xc(Tc,Ec,D),_>1&&xc(nl,Ec,D)),P){let e=P.fall/g;wc[1]=Math.max(0,wc[1])*(1-Math.min(1,2*e))+Math.min(0,wc[1])-e,yc(wc)}me+=wc[0]*n,he+=wc[1]*n,ge+=wc[2]*n,P&&pe(t,n)}yc(bc(el,wc,tl));let r=ie*(Math.sin(k+t*L)-Math.sin(k)),i=A*re*Math.cos(k+t*L),c=he-o*n*n+tl[1]*r,d=me+tl[0]*r,f=ge+tl[2]*r,p=1-s;if(_===1){let e=Tc[0]*wc[0]+Tc[1]*wc[1]+Tc[2]*wc[2];Math.abs(e)<.97&&(yc(Sc(Tc,1,wc,-e,nl)),bc(wc,nl,rl),Sc(nl,ae,rl,oe,nl))}if(l.r=ce,l.g=le,l.b=ue,l.tone=de,l.gloss=fe,se&&yc(Sc(wc,1,tl,i,l.lie)),se<.5)for(let e=0;e<3;e++)l.lie[e]*=se;if(C&&l.shade(1-C*(1-n)*(1-n)),O&&(l.v=Math.sin(k+t*L)),e.tint?.(l,n,M),e.card&&(l.lie[0]=0,l.lie[1]=M,l.lie[2]=n,l.mark=2+.1*(e.far??0)),t===g){u(d,c,f,F.x*p+nl[0]*s,F.y*p+nl[1]*s,F.z*p+nl[2]*s);break}let m=a*((1-n)**.65*(1-S)+(.5+.5*Math.sin(Math.PI*Math.min(1,.12+n)))*S),h=l.r,y=l.g,b=l.b,x=l.tone;bc(wc,nl,rl);for(let[t,n,r,i]of v){e.card&&(l.lie[0]=t);let a=n<0?R:1;l.r=h*a,l.g=y*a,l.b=b*a,l.tone=x*a,u(d+(rl[0]*t+nl[0]*n)*m,c+(rl[1]*t+nl[1]*n)*m,f+(rl[2]*t+nl[2]*n)*m,F.x*p+(rl[0]*r+nl[0]*i)*s,F.y*p+(rl[1]*r+nl[1]*i)*s,F.z*p+(rl[2]*r+nl[2]*i)*s)}}for(let t=0;t<g;t++)for(let n=+!!e.open,r=f+t*y;n<(_===3?3:y-1);n++){let e=(n+1)%y;t===g-1?d.push(r+n,r+e,f+g*y):d.push(r+n,r+e,r+y+n,r+e,r+y+e,r+y+n)}}let G=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};var al=class e{x=0;y=0;z=0;nx=0;ny=1;nz=0;tag=``;u=0;v=0;r=0;g=0;b=0;tone=.02;gloss=.3;age=0;lie=[0,0,0];mark=0;band=0;near=0;static memo=/* @__PURE__ */ new Map;col(t){let n=e.memo.get(t);return n||e.memo.set(t,n=new nn(t)),n}set(e,t,n=.3){let r=this.col(e);return this.r=r.r,this.g=r.g,this.b=r.b,this.tone=t,this.gloss=n,this}mix(e,t,n=this.tone,r=this.gloss){t=Math.min(1,Math.max(0,t));let i=this.col(e);return this.r+=(i.r-this.r)*t,this.g+=(i.g-this.g)*t,this.b+=(i.b-this.b)*t,this.tone+=(n-this.tone)*t,this.gloss+=(r-this.gloss)*t,this}shade(e){return this.r*=e,this.g*=e,this.b*=e,this.tone*=e,this}blob(e,t,n=.03){let r=typeof t==`number`?[t,t,t]:t,i=Math.min(...r),a=(Math.hypot((this.x-e[0])/r[0],(this.y-e[1])/r[1],(this.z-e[2])/r[2])-1)*i;return G(n,-n,a)}noise(e,t=e,n=e,r=0){return hc(this.x*e+r,this.y*t,this.z*n+r*.7)}};let ol=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function sl(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=new al,m=ol(7),h=1,g=e.shells.map(e=>ll(e.prims.filter(e=>!e.sub),t)),_={i:[0,0,0,0],w:[1,0,0,0],tag:``},v=[],y=[],b=(e,t,f,m,g,v)=>{n.push(e,t,f),r.push(m,g,v),i.push(p.r,p.g,p.b),a.push(p.tone,p.gloss,h),o.push(p.age),s.push(...p.lie,p.mark),c.push(p.band),l.push(p.near),u.push(..._.i),d.push(..._.w)},x=(e,t,n,r,i,a)=>{p.x=e,p.y=t,p.z=n,p.nx=r,p.ny=i,p.nz=a,p.tag=_.tag,p.age=p.mark=p.band=p.near=0,p.lie.fill(0)};e.shells.forEach((e,t)=>{let r=new _c(e.prims,e.res,e);v.push(r);let i=r.polygonise(),a=n.length/3,o=f.length,s=[0,0,0];for(let n=0;n<i.pos.length;n+=3){let a=i.pos[n],o=i.pos[n+1],c=i.pos[n+2];r.normal(a,o,c,s),g[t](a,o,c,_),x(a,o,c,s[0],s[1],s[2]),p.set(8421504,.02),e.paint?.(p),b(a,o,c,p.nx,p.ny,p.nz)}let c=e.open&&Array.from({length:i.pos.length/3},(t,n)=>e.open(i.pos[n*3],i.pos[n*3+1],i.pos[n*3+2]));for(let e=0;e<i.idx.length;e+=3){let[t,n,r]=[i.idx[e],i.idx[e+1],i.idx[e+2]];c?.[t]&&c[n]&&c[r]||f.push(t+a,n+a,r+a)}y.push({i0:o,i1:f.length,v0:a})}),y.forEach((t,i)=>cl(e.shells,v,i,t.v0*3,(y[i+1]?.v0??n.length/3)*3,n,r,a));for(let r of e.bands??[]){let e=r.shell??0,i=v[e],a=new L(...r.normal).normalize(),o=new L(0,0,1).addScaledVector(a,-a.z);o.lengthSq()<.01&&o.set(1,0,0),o.normalize();let s=a.clone().cross(o);s.y<0&&s.negate();let c=r.segments??48,l=r.thick??.008,u=n.length/3,d=new L,m=r.from??0,h=r.to??1,y=a.clone().dot(o.clone().cross(s))<0,S=r.rows??2,C=S+2,w=new Float64Array(C*3),T=new Float64Array(C),E=[0,0,0],D=e=>e===0?-1:e===C-1?1:-.88+1.76*(e-1)/(S-1),O=e=>{let t=m+(h-m)*e/c,n=t*Math.PI*2;return d.copy(o).multiplyScalar(Math.cos(n)).addScaledVector(s,Math.sin(n)),t},k=e=>typeof r.width==`number`?r.width:r.width(e),A=(e,t)=>{let n=D(t)*k(e)/2+(r.shift?.(e)??0);return[r.at[0]+a.x*n,r.at[1]+a.y*n,r.at[2]+a.z*n]},j=Array.from({length:c+1},(e,t)=>{let n=O(t);return Array.from({length:C},(e,t)=>{let r=A(n,t),a=i.exit(r,[d.x,d.y,d.z]);return(a[0]-r[0])*d.x+(a[1]-r[1])*d.y+(a[2]-r[2])*d.z})}),M=h-m>.999;for(let e=0;e<(r.calm??0);e++){let t=j.map(e=>[...e]);j.forEach((n,r)=>{let i=t[r?r-1:M?c-1:0],a=t[r<c?r+1:M?1:c];for(let t=1;t<C-1;t++)n[t]=e?(i[t]+2*n[t]+a[t])/4:Math.max(i[t],n[t],a[t])})}for(let n=0;n<=c;n++){let o=O(n),s=k(o);for(let e=0;e<C;e++){let t=A(o,e);w.set([t[0]+d.x*j[n][e],t[1]+d.y*j[n][e],t[2]+d.z*j[n][e]],e*3),T[e]=e%(C-1)?l+(r.fold?.(o,D(e))??0):-.6*l}r.shift&&E.splice(0,3,...i.exit(r.at,[d.x,d.y,d.z]));for(let n=0;n<C;n++){let i=w[n*3],c=w[n*3+1],l=w[n*3+2];r.shift?g[e](...E,_):g[e](i,c,l,_);let u=r.grip?.(o,D(n)).filter(e=>e[1]>0)??[];if(u.length){let e=4-u.length,n=u.reduce((e,t)=>e-t[1],1),r=_.w.slice(0,e).reduce((e,t)=>e+t,0);for(let t=0;t<e;t++)_.w[t]*=n/r;u.forEach(([n,r],i)=>{_.i[e+i]=t(n),_.w[e+i]=r})}_.tag=r.tag??`band`;let f=Math.max(1,n-1),m=Math.min(C-2,n+1),h=D(n)*.35-(n&&n<C-1?(T[m]-T[f])/Math.max(.001,(D(m)-D(f))*s/2):0);x(i+d.x*T[n],c+d.y*T[n],l+d.z*T[n],d.x+a.x*h,d.y+a.y*h,d.z+a.z*h),p.u=o,p.v=D(n),p.set(r.color,r.tone,r.gloss??.4),r.paint?.(p),b(p.x,p.y,p.z,p.nx,p.ny,p.nz)}if(n)for(let e=0;e<C-1;e++){let t=u+(n-1)*C+e;y?f.push(t,t+1,t+C,t+1,t+C+1,t+C):f.push(t,t+C,t+1,t+1,t+C,t+C+1)}}}for(let t of e.dots??[]){let e=t.shell??0,r=v[e],i=r.exit(t.from,t.dir),a=r.normal(i[0],i[1],i[2],[0,0,0]),o=new L(...a),s=t.along?new L(...t.along).projectOnPlane(o):new L(-a[1],a[0],0);s.lengthSq()<.01&&s.set(1,0,0),s.normalize();let c=o.clone().cross(s),l=n.length/3;t.along&&s.multiplyScalar(Math.hypot(...t.along)),g[e](...i,_),_.tag=`dot`;for(let e=0;e<7;e++){let n=e/6*Math.PI*2,o=e?t.r:0,u=i[0]+(s.x*Math.cos(n)+c.x*Math.sin(n))*o,d=i[1]+(s.y*Math.cos(n)+c.y*Math.sin(n))*o,m=i[2]+(s.z*Math.cos(n)+c.z*Math.sin(n))*o,h=.0012-r.at(u,d,m);x(u+a[0]*h,d+a[1]*h,m+a[2]*h,...a),p.set(t.color,t.tone,t.gloss??.3),b(p.x,p.y,p.z,p.nx,p.ny,p.nz),e&&f.push(l,l+e,l+e%6+1)}}let S={i:[0,0,0,0],w:[1,0,0,0],tag:``},C=new L,w=e=>{let t=_.i.indexOf(e);return t<0?0:_.w[t]};for(let t of e.fur??[]){let i=t.shell??0,o=e.shells[i],s=y[i],c=[],l=0,u=(e,t)=>n[f[e]*3+t];for(let e=s.i0;e<s.i1;e+=3){let n=u(e+1,0)-u(e,0),r=u(e+1,1)-u(e,1),i=u(e+1,2)-u(e,2),a=u(e+2,0)-u(e,0),o=u(e+2,1)-u(e,1),s=u(e+2,2)-u(e,2);(!t.within||t.within[0].every((n,r)=>u(e,r)>=n&&u(e,r)<=t.within[1][r]))&&(l+=Math.hypot(r*s-i*o,i*a-n*s,n*o-r*a)),c.push(l)}let d=new L,T=new L,E=new L,D=new L,O=(e,t,n,r,a,o)=>{Math.hypot(e-C.x,t-C.y,n-C.z)>.012&&(g[i](e,t,n,_),C.set(e,t,n)),b(e,t,n,r,a,o)};for(let e=0;e<t.count;e++){let u=(e+m())/t.count*l,y=0,k=c.length-1;for(;y<k;){let e=y+k>>1;c[e]<u?y=e+1:k=e}let A=f[s.i0+y*3+Math.floor(m()*3)]*3,j=a[A+2],M=n[A],ee=n[A+1],N=n[A+2];T.set(r[A],r[A+1],r[A+2]),g[i](M,ee,N,_),x(M,ee,N,T.x,T.y,T.z);let P=t.len(p);if(P<.004)continue;P*=.65+m()*.7,p.set(8421504,.02),(t.paint??o.paint)?.(p);let F=(t.relief??.5)*.7;p.shade(1+(m()-.5)*.3*F),h=j;let te=t.lay?t.lay(p):[-1,-.35,0],I=t.mess??.35;d.set(te[0]+(m()-.5)*I,te[1]+(m()-.5)*I,te[2]+(m()-.5)*I),d.addScaledVector(T,-d.dot(T)),d.lengthSq()<.02&&d.set(-T.x*T.y,-.999+T.y*T.y,-T.z*T.y),d.normalize().addScaledVector(T,t.lift??.3).normalize(),p.lie.some(Boolean)&&d.toArray(p.lie),E.crossVectors(d,T).normalize(),D.crossVectors(E,d).normalize();let ne=P*(t.width??.22),L=(t.droop??.15)*P,re=n.length/3;if(t.bend){let e=b;t.bend.follow&&(g[i](M+d.x*P,ee+d.y*P,N+d.z*P,S),S.i.some((e,t)=>Math.abs(S.w[t]-w(e))>.04)&&(C.set(M,ee,N),e=O)),il(t.bend,{x:M,y:ee,z:N},T,d,P,ne,L,t.relief??.5,m,p,e,f,re,v),h=1}else{for(let[e,t,n]of[[-.12,1,0],[.5,.75,.25]])for(let r=0;r<3;r++){let i=r/3*Math.PI*2+.5,a=Math.cos(i)*ne*t,o=Math.sin(i)*ne*t*.6;b(M+d.x*P*e+E.x*a+D.x*o,ee+d.y*P*e+E.y*a+D.y*o-L*n,N+d.z*P*e+E.z*a+D.z*o,T.x+E.x*Math.cos(i)*F,T.y+E.y*Math.cos(i)*F,T.z+E.z*Math.cos(i)*F)}b(M+d.x*P,ee+d.y*P-L,N+d.z*P,T.x+d.x*F*.6,T.y+d.y*F*.6,T.z+d.z*F*.6);for(let e=0;e<3;e++){let t=(e+1)%3;f.push(re+e,re+t,re+3+e,re+t,re+3+t,re+3+e,re+3+e,re+3+t,re+6)}h=1}}}for(let r of e.strips??[]){let e=new no(r.pts.map(e=>new L(e[0],e[1],e[2]))),i=(r.pts.length-1)*4,a=r.across&&new L(...r.across),o=new L,s=new L,c=new L,l=new L,u=typeof r.bones==`string`?[[r.bones,0]]:r.bones,d=n.length/3;for(let n=0;n<=i;n++){let m=n/i,h=Math.min(r.pts.length-2,Math.floor(n/4)),g=r.pts[h][3]+(r.pts[h+1][3]-r.pts[h][3])*(n/4-h);e.getPoint(m,l),e.getTangent(m,o),a?s.copy(a):s.set(-o.y,o.x,0),s.addScaledVector(o,-s.dot(o)).normalize(),c.crossVectors(o,s);let v=0;for(;v<u.length-2&&m>u[v+1][1];)v++;let y=u[Math.min(v+1,u.length-1)],S=u.length>1?G(u[v][1],y[1],m):0;_.i=[t(u[v][0]),t(y[0]),0,0],_.w=[1-S,S,0,0],_.tag=`strip`;for(let e of[1,-1])for(let t of[-1,0,1]){let n=(r.wave??0)*Math.sin(m*9+t*1.3)*m;x(l.x+s.x*g*t+c.x*n,l.y+s.y*g*t+c.y*n,l.z+s.z*g*t+c.z*n,c.x*e,c.y*e,c.z*e),p.u=m,p.v=t,p.set(r.color,r.tone,r.gloss??.3),r.paint?.(p),b(p.x+c.x*e*8e-4,p.y+c.y*e*8e-4,p.z+c.z*e*8e-4,p.nx+s.x*t*.4,p.ny+s.y*t*.4,p.nz+s.z*t*.4)}if(n)for(let e=0;e<2;e++){let t=d+(n-1)*6+e,r=t+6;f.push(t,r,t+1,t+1,r,r+1,t+3,t+4,r+3,t+4,r+4,r+3)}}}let T=new ti;return T.setAttribute(`position`,new mr(n,3)),T.setAttribute(`normal`,new mr(r,3)),T.setAttribute(`color`,new mr(i,3)),T.setAttribute(`aMat`,new mr(a,3)),o.some(Boolean)&&T.setAttribute(`aAge`,new mr(o,1)),l.some(Boolean)&&T.setAttribute(`aNear`,new mr(l,1)),s.some(Boolean)&&(T.setAttribute(`aLie`,new mr(s,4)),T.setAttribute(`aBand`,new mr(c,1))),T.setAttribute(`skinIndex`,new fr(u,4)),T.setAttribute(`skinWeight`,new mr(d,4)),T.setIndex(f),T.normalizeNormals(),T.computeBoundingSphere(),{geometry:T,fields:v}}function cl(e,t,n,r,i,a,o,s){let c=[],l=[];for(let u=r;u<i;u+=3){let r=a[u],i=a[u+1],d=a[u+2];c.length=l.length=0,t.forEach((t,a)=>{(a===n||t.at(r,i,d)>0)&&(c.push(t),l.push(a===n?1:e[a].cast??1))});let f=0,p=1;for(let e=1;e<=5;e++){let t=e*e*.0055,n=0;for(let e=0;e<c.length;e++)n=Math.max(n,l[e]*(t-Math.max(c[e].at(r+o[u]*t,i+o[u+1]*t,d+o[u+2]*t),-t))/t);f+=p*n,p*=.75}s[u+2]=1-Math.min(.75,f*.34)*(e[n].dim??1)}}function ll(e,t){let n=e.length,r=e.map(e=>typeof e.bones==`string`?[[t(e.bones),0]]:e.bones.map(([e,n])=>[t(e),n])),i=e.map(e=>e.soft??.03),a=new Float64Array(n),o=new Float64Array(1+Math.max(...r.flat().map(e=>e[0]))),s=[],c=(e,t)=>{t>0&&(o[e]||s.push(e),o[e]+=t)};return(t,l,u,d)=>{let f=1e9,p=``;for(let r=0;r<n;r++){let{min:n,max:o}=e[r],s=Math.max(n[0]-t,t-o[0],n[1]-l,l-o[1],n[2]-u,u-o[2]),c=a[r]=s>i[r]*4.6+.02?9:e[r].d(t,l,u);c<f&&(f=c,p=e[r].tag??``)}for(let o=0;o<n;o++){let n=(a[o]-f)/i[o];if(n>4.6)continue;let s=(Math.exp(-n)-.01)*(e[o].grip??1),d=r[o];if(d.length===1){c(d[0][0],s);continue}let p=e[o].along(t,l,u),m=0;for(;m<d.length-2&&p>d[m+1][1];)m++;let h=G(d[m][1],d[m+1][1],p);c(d[m][0],s*(1-h)),c(d[m+1][0],s*h)}let m=0;for(let e=0;e<4;e++){let t=-1;for(let e of s)o[e]>0&&(t<0||o[e]>o[t])&&(t=e);d.i[e]=Math.max(0,t),m+=d.w[e]=t<0?0:o[t],t>=0&&(o[t]=0)}for(let e=0;e<4;e++)d.w[e]/=m||1;for(let e of s)o[e]=0;s.length=0,d.tag=p}}let ul=[[`hips`,.24],[`chest`,.27],[`neck2`,.18],[`jaw`,.17],[`teeth`,.09],[`tail2`,.05],[`tail4`,.035],[`f2R`,.075],[`f4R`,.05],[`f2L`,.075],[`f4L`,.05],[`h2R`,.11],[`h4R`,.05],[`h2L`,.11],[`h4L`,.05]],dl=[0,1,1,2,2,3,3,4,0,5,5,6,1,7,7,8,1,9,9,10,0,11,11,12,0,13,13,14],fl=ul.length,pl=.62,ml=1.5,hl=new vr(new L,1),gl=new ti().setAttribute(`position`,new mr([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)).setIndex([0,1,2,0,2,3]),_l=()=>new uo({uniforms:{uInk:hs.uInk,uTime:hs.uTime,uPower:{value:0},uSpark:{value:0},uUnit:{value:1},uFloor:{value:0},uBox:{value:new ye},uZ:{value:-10},uP:{value:Array.from({length:fl},()=>new L)}},transparent:!0,depthWrite:!1,toneMapped:!1,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`uniform vec4 uBox; uniform float uZ; varying vec2 vP; void main(){ vP = uBox.xy + position.xy * uBox.zw; gl_Position = projectionMatrix * vec4(vP, uZ, 1.0); }`,fragmentShader:`uniform float uInk, uTime, uPower, uSpark, uUnit, uFloor; uniform vec4 uBox; uniform vec3 uP[${fl}]; varying vec2 vP;
    vec2 limb(vec3 a, vec3 b){ vec2 d = b.xy - a.xy, q = vP - a.xy; float t = clamp(dot(q, d) / max(1e-6, dot(d, d)), 0.0, 1.0), r = mix(a.z, b.z, t); q -= d * t; float n = dot(q, q), w = r + ${pl.toFixed(2)} * uUnit, k = max(0.0, 1.0 - n / (w * w)); r += 0.07 * uUnit; return vec2(exp(-n / (r * r)), k * k * k); }
    void main(){ vec2 s = vec2(0.0); ${Array.from({length:dl.length/2},(e,t)=>`s += limb(uP[${dl[t*2]}], uP[${dl[t*2+1]}]);`).join(` `)}
      float a = (0.55 * (1.0 - exp(-1.3 * s.x)) + 0.3 * (1.0 - exp(-0.6 * s.y))) * smoothstep(0.0, 0.34, (vP.y - uFloor) / uUnit) * uPower; // gone before the ground cuts it off in a straight line
      if (uSpark > 0.0) for (int i = 0; i < 11; i++) { float k = fract(float(i) * 0.618 + 0.13), up = fract(uTime * (0.045 + 0.03 * k) + k * 7.0); vec3 o = uP[int(k * ${fl}.0)]; vec2 q = vP - o.xy - vec2((k - 0.5) * 0.3 + 0.07 * sin(uTime * 0.6 + k * 40.0), 0.15 + up * ${ml.toFixed(2)}) * uUnit; float d = dot(q, q) / (uUnit * uUnit * (0.00005 + 0.00012 * k)); a += uSpark * sin(up * 3.1416) * (exp(-d) + 0.05 / (1.0 + d * 0.2)) * (0.75 + 0.25 * sin(uTime * 3.0 + k * 50.0)); }
      if (a < 0.002) discard;
      gl_FragColor = vec4(mix(vec3(1.0, 0.92, 0.74), vec3(1.0), uInk) * a, 0.0); }`}),vl=/* @__PURE__ */ new Map;var yl=class{body;rig;key;set;depth;veil;aura;at;v=new L;own;coat;constructor(e,t,n,r){this.body=e,this.rig=t,this.key=n,this.coat=e.material;let i=n=>{let r=new ga(e.geometry,n);return r.frustumCulled=!1,r.visible=!1,r.boundingSphere=hl,r.bind(t.skeleton,e.bindMatrix),r};this.set=vl.get(n)?.pop()??{solid:ys(r,!0),depth:Object.assign(ys(r,!0),{colorWrite:!1}),veil:Object.assign(ys(r,!0),{depthWrite:!1}),aura:_l()},this.own=[this.set.solid,this.set.depth,this.set.veil].map(e=>e.userData.light),this.aura=Object.assign(new ia(gl,this.set.aura),{boundingSphere:hl}),this.aura.frustumCulled=!1,this.aura.visible=!1,this.aura.renderOrder=1,this.depth=i(this.set.depth),this.veil=i(this.set.veil),this.depth.renderOrder=2,this.veil.renderOrder=3,e.parent.add(this.aura,this.depth,this.veil);let a=e=>t.i(e,!0),o={neck2:`neck`,jaw:`head`,teeth:`jaw`,tail2:`tail1`,tail4:`tail3`},s=e=>a(e)>=0?a(e):o[e]?s(o[e]):a(`hips`);this.at=a(`hips`)<0?[]:ul.map(([e])=>s(e)),this.aura.onBeforeRender=(e,t,n)=>this.place(n)}update(e,t,n,r,i=0){let{solid:a,depth:o,veil:s,aura:c}=this.set,l=e<=0&&t<=0&&n<=0;for(let r of this.own)r.uSpirit.value=e,r.uHalo.value=t,r.uYoung.value=n,r.uShut.value=i,l||r.uFoot.value.set(this.body.parent.parent.matrixWorld.elements[13],.9/this.size());r&&e<=0&&(this.own[1].uSpirit.value=this.own[2].uSpirit.value=1),this.body.parent.renderOrder=e>0?1+e:0,this.body.material=l?this.coat:a,this.body.renderOrder=l?0:3,this.body.visible=e<=0,this.depth.visible=this.veil.visible=e>0||r,o.depthFunc=e>0?3:0,s.depthFunc=3;let u=hs.uTime.value,d=Math.min(1,e/.45),f=Math.min(1,Math.max(0,(1-e)/.5)),p=Math.max(t*.5*(1-e)*(1+.08*Math.sin(u*.9)),d*d*(3-2*d)*f*f*(3-2*f)*.55);c.uniforms.uPower.value=p,c.uniforms.uSpark.value=G(.1,.35,e)*G(1,.8,e)*.8,this.aura.visible=this.at.length>0&&(p>.003||e>0||r)}size(){return this.rig.bind[this.rig.i(`hips`)*3+1]/.68*this.body.matrixWorld.getMaxScaleOnAxis()}place(e){let t=this.set.aura.uniforms,n=t.uP.value,{v:r,rig:i}=this,a=e.matrixWorldInverse,o=this.size(),s=r.setFromMatrixPosition(i.bones[i.i(`body`)].matrixWorld).applyMatrix4(a).z,c=1e9,l=-1e9,u=1e9,d=-1e9;for(let e=0;e<fl;e++){r.setFromMatrixPosition(i.bones[this.at[e]].matrixWorld).applyMatrix4(a);let t=s/r.z,f=r.x*t,p=r.y*t;n[e].set(f,p,ul[e][1]*o*.68),c=Math.min(c,f),l=Math.max(l,f),u=Math.min(u,p),d=Math.max(d,p)}let f=pl*o+.2*o;t.uZ.value=s,t.uUnit.value=o;{let e=this.body.parent.parent.matrixWorld.elements;r.set(e[12],e[13],e[14]).applyMatrix4(a),t.uFloor.value=r.y*s/r.z}if(t.uBox.value.set((c+l)/2,(u+d)/2,(l-c)/2+f,(d-u)/2+f),t.uSpark.value>0){let e=ml*o*.5;t.uBox.value.y+=e,t.uBox.value.w+=e}this.set.aura.uniformsNeedUpdate=!0}dispose(){let e=vl.get(this.key);e?e.push(this.set):vl.set(this.key,[this.set])}};let bl=Math.PI*2,K=(e,t,n)=>Math.min(n,Math.max(t,e)),q=(e,t,n)=>e+(t-e)*n,xl=e=>e-Math.floor(e),J=(e,t,n)=>{let r=K((n-e)/(t-e),0,1);return r*r*(3-2*r)},Y=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),Sl=e=>e-bl*Math.round(e/bl);var Cl=class{x;k;c;v=0;constructor(e=0,t=120,n=9){this.x=e,this.k=t,this.c=n}step(e,t,n=this.k,r=this.c){for(let i=Math.ceil(t/.012),a=t/i;i>0;i--)this.v+=((e-this.x)*n-this.v*r)*a,this.x+=this.v*a;return this.x}reset(e=0){this.x=e,this.v=0}},wl=class{defs;n;names;parent;bind;ox;oy;oz;rz;ry;rx;tx;ty;tz;sc;wx;wy;wa;size=1;bones;skeleton;map=/* @__PURE__ */ new Map;constructor(e){this.defs=e;let t=this.n=e.length,n=()=>new Float64Array(t);this.names=e.map(e=>e[0]),e.forEach((e,t)=>this.map.set(e[0],t)),this.parent=new Int16Array(t),this.bind=new Float64Array(t*3),[this.ox,this.oy,this.oz,this.rz,this.ry,this.rx,this.tx,this.ty,this.tz,this.wx,this.wy,this.wa]=Array.from({length:12},n),this.sc=new Float64Array(t*3).fill(1),this.bones=e.map(e=>{let t=new _a;return t.name=e[0],t}),e.forEach(([t,n,r],i)=>{let a=n?this.map.get(n):-1;if(a===void 0||a>=i)throw Error(`bone ${t}: parent ${n} must come first`);this.parent[i]=a,this.bind.set(r,i*3);let o=a<0?[0,0,0]:e[a][2];this.ox[i]=r[0]-o[0],this.oy[i]=r[1]-o[1],this.oz[i]=r[2]-o[2],a>=0&&this.bones[a].add(this.bones[i]),this.bones[i].rotation.order=`ZYX`}),this.skeleton=new xa(this.bones,e.map(e=>new xe().makeTranslation(-e[2][0],-e[2][1],-e[2][2]))),this.fk()}get root(){return this.bones[0]}i(e,t=!1){let n=this.map.get(e);if(n===void 0){if(t)return-1;throw Error(`no bone ${e}`)}return n}scale(e,t,n=t,r=t){this.sc[e*3]=t,this.sc[e*3+1]=n,this.sc[e*3+2]=r}fk(e=0,t=this.n-1){let{parent:n,ox:r,oy:i,tx:a,ty:o,wx:s,wy:c,wa:l,rz:u}=this;for(let d=e;d<=t;d++){let e=n[d],t=r[d]+a[d],f=i[d]+o[d];if(e<0)s[d]=t,c[d]=f,l[d]=u[d];else{let n=Math.cos(l[e]),r=Math.sin(l[e]);s[d]=s[e]+t*n-f*r,c[d]=c[e]+t*r+f*n,l[d]=l[e]+u[d]}}}down(e,t,n=!0){this.parent[e]<0?(t.x=t.z=0,t.y=-1):this.down(this.parent[e],t,n);let r=Math.cos(this.rz[e]),i=Math.sin(this.rz[e]),{x:a,y:o,z:s}=t;return t.x=a*r+o*i,t.y=o*r-a*i,this.ry[e]&&(r=Math.cos(this.ry[e]),i=Math.sin(this.ry[e]),a=t.x,t.x=a*r-s*i,t.z=a*i+s*r),n&&this.rx[e]&&(r=Math.cos(this.rx[e]),i=Math.sin(this.rx[e]),{y:o,z:s}=t,t.y=o*r+s*i,t.z=s*r-o*i),t}carry(e,t,n){for(let{bind:r}=this;e!==t&&e>=0;e=this.parent[e]){let t=e*3,i=Math.cos(this.rx[e]),a=Math.sin(this.rx[e]),o=Math.cos(this.ry[e]),s=Math.sin(this.ry[e]),c=Math.cos(this.rz[e]),l=Math.sin(this.rz[e]),u=n.x-r[t],d=n.y-r[t+1],f=n.z-r[t+2],p=d*i-f*a,m=d*a+f*i,h=u*o+m*s;n.x=h*c-p*l+r[t]+this.tx[e],n.y=h*l+p*c+r[t+1]+this.ty[e],n.z=m*o-u*s+r[t+2]+this.tz[e]}return n}point(e,t,n,r){let i=Math.cos(this.wa[e]),a=Math.sin(this.wa[e]),o=t-this.bind[e*3],s=n-this.bind[e*3+1];return r.x=this.wx[e]+o*i-s*a,r.y=this.wy[e]+o*a+s*i,r}reach(e,t,n,r,i,a=0,o=0){let s=this.bind,c=s[t*3]-s[e*3],l=s[t*3+1]-s[e*3+1],u=s[n*3]-s[t*3],d=s[n*3+1]-s[t*3+1],f=Math.hypot(c,l),p=Math.hypot(u,d),m=o||Math.sign(c*d-l*u)||1;this.fk(e,e);let h=this.wx[e],g=this.wy[e],_=r-h,v=i-g,y=Math.hypot(_,v)||1e-6,b=K(y,Math.abs(f-p)+.01,f+p-.002);_*=b/y,v*=b/y,y=b;let x=Math.atan2(v,_)-m*Math.acos(K((f*f+y*y-p*p)/(2*f*y),-1,1)),S=h+Math.cos(x)*f,C=g+Math.sin(x)*f,w=Math.atan2(g+v-C,h+_-S),T=this.parent[e],E=T<0?0:this.wa[T],D=x-Math.atan2(l,c),O=w-Math.atan2(d,u);this.rz[e]=Sl(D-E),this.rz[t]=Sl(O-D),this.rz[n]=Sl(a-O),this.wa[e]=D,this.wx[t]=S,this.wy[t]=C,this.wa[t]=O,this.wx[n]=h+_,this.wy[n]=g+v,this.wa[n]=a}apply(){let{bones:e,ox:t,oy:n,oz:r,tx:i,ty:a,tz:o,rx:s,ry:c,rz:l,sc:u}=this;for(let d=0;d<this.n;d++){let f=e[d];f.position.set(t[d]+i[d],n[d]+a[d],r[d]+o[d]),f.rotation.set(s[d],c[d],l[d],`ZYX`),f.scale.set(u[d*3],u[d*3+1],u[d*3+2])}}},Tl=class{r;b;dir;s;first;constructor(e,t=[]){this.r=e;let n=e.bind,r=(e,t)=>Math.atan2(n[t*3+1]-n[e*3+1],n[t*3]-n[e*3]);this.b=t.map(t=>e.i(t)),this.first=this.b.map(t=>!this.b.includes(e.parent[t])),this.s=this.b.map(()=>new Cl(0,110,6)),this.dir=this.b.map((t,n)=>{let i=this.b[n+1];return Sl((i!==void 0&&e.parent[i]===t?r(t,i):r(e.parent[t],t))-Math.PI)})}step(e,t,n,r=0,i=0){let a=this.r;for(let o=0;o<this.b.length;o++){let s=this.b[o],c=a.parent[s],l=this.first[o],u=Math.sin(e*(9+o*2.3)+o*2)*(.05+n*(l?.16:.34))+Math.sin(e*2.1+o)*.06;l&&a.fk(c,c),a.rz[s]=K(this.s[o].step(u+(l?-a.wa[c]*.85-this.dir[o]*Math.min(1,n*.9)-r*.5:-r*.3)+i,t),-1.7,1.5),a.ry[s]=Math.sin(e*(6+o)+o)*(.1+n*.2)+(l?K(-a.wa[c],0,1)*.9:0)}}};let El=/* @__PURE__ */ new Map,eu=/* @__PURE__ */ new Map,tu=/* @__PURE__ */ new Map,nu=(e,t)=>t&&El.get(e)?.length?`${e}:${t}`:e;function ru(e,t){El.set(e,t);for(let t of eu.keys())t.split(`:`)[0]===e&&eu.delete(t)}let iu=(e,t)=>{let n=El.get(e);if(!n)throw Error(`no creature ${e}`);return n(t)};function au(e,t=iu(e,``)){let n=new Map(t.bones.map((e,t)=>[e[0],t])),{geometry:r,fields:i}=sl(t.sculpt,t=>{let r=n.get(t);if(r===void 0)throw Error(`${e}: no bone ${t}`);return r}),a=t.eyes;if(!a)return{geometry:r,eyes:null};let o=t.bones[n.get(a.bone)][2],s=.05;return{geometry:r,eyes:xs([-1,1].map(e=>{let t=new L(a.dir[0],a.dir[1],a.dir[2]*e).normalize();return{p:new L(...i[a.shell??0].exit([a.from[0],a.from[1],a.from[2]*e],[t.x,t.y,t.z])).addScaledVector(t,a.out??0).sub(new L(...o)),dir:t}}),a.r,a.liner,a.snug?(e,t)=>{let n=[e.x+o[0]-t.x*s,e.y+o[1]-t.y*s,e.z+o[2]-t.z*s],r=i[a.shell??0].exit(n,[t.x,t.y,t.z],.1);return Math.max(-.02,Math.min(.02,(r[0]-n[0])*t.x+(r[1]-n[1])*t.y+(r[2]-n[2])*t.z-s))}:void 0,a.span,a.halo)}}let ou=e=>eu.has(e)||tu.has(e);function su(e,t){let n=nu(e,t),r=eu.get(n);if(r)return r;let i=iu(e,t);return r={spec:i,...tu.get(n)??au(e,i),coat:ys(i.coat)},tu.delete(n),eu.set(n,r),r}var cu=class{kind;object=new wt;rig;turn=new wt;anim;eye=null;yaw=NaN;spec;extras;at={x:0,y:0};reach;fresh=3;light=null;mesh;coat;constructor(e,t=``){this.kind=e;let n=su(e,t),r=this.spec=n.spec;this.rig=new wl(r.bones),this.rig.size=r.scale??1,this.anim=r.animate(this.rig),this.coat=n.coat.userData.light;let i=this.mesh=new ga(n.geometry,n.coat);if(i.frustumCulled=!1,this.turn.add(this.rig.root,i),i.bind(this.rig.skeleton,new xe),n.eyes){let e=new ia(n.eyes,this.eye=Ss(r.eyes));e.frustumCulled=!1,e.renderOrder=5,this.rig.bones[this.rig.i(r.eyes.bone)].add(e)}this.extras=(r.extras??[]).map(e=>{let t=e.make(),n=this.rig.i(e.bone),i=r.bones[n][2];return t.position.set(e.at[0]-i[0],e.at[1]-i[1],e.at[2]-i[2]),this.rig.bones[n].add(t),t}),this.reach=(n.geometry.boundingSphere?.radius??1)*(r.scale??1)*1.6+.8,this.turn.scale.setScalar(r.scale??1),this.object.add(this.turn),this.object.name=e}update(e,t){let n=this.object.position,r=this.fresh>0;if(r)this.fresh--;else{let e=this.object.parent?.matrixWorld.elements,r=Math.max(1,1-(n.z+(e?.[14]??0))/(t.viewH*2.1));if(this.turn.visible=Math.abs(n.x+(e?.[12]??0)-t.camX)<t.viewW/2*r+this.reach&&Math.abs(n.y+(e?.[13]??0)-t.camY)<t.viewH/2*r+this.reach,!this.turn.visible)return}let i=this.kind===`maui`||this.kind===`odin`?t.world?.dogs?.[this.kind]:null;if(i&&!t.film&&(i.linger||i.holds||i.fret)){let n=t.world.dogs[i.who===`maui`?`odin`:`maui`];e.fret=Math.min(1,i.fret*2,(1.8-i.fret)*5),e.look??={x:n.x-i.x,y:n.y+.4-(i.y+.5)}}let a=Math.min(t.dt,.1),o=e.facing>0?0:-Math.PI;Number.isNaN(this.yaw)&&(this.yaw=o);let s=a*(this.spec.turn??21);this.yaw+=K(o-this.yaw,-s,s),this.turn.rotation.y=this.yaw-e.facing*(this.spec.yaw??.12)*Math.cos(this.object.rotation.y),this.at.x=n.x,this.at.y=n.y,this.anim.update(e,t,a,this.at),this.rig.apply(),this.extras.length&&this.rig.fk(0),this.extras.forEach((n,r)=>{let i=this.spec.extras[r];i.update?.(n,e,t,this.rig.wa[this.rig.i(i.bone)])});let c=e.spirit??0,l=e.halo??0,u=e.young??0,d=this.eye?K(1.8-this.anim.face.lids*2.4,0,1):0;this.coat.uShut.value=d;let f=r&&(this.kind===`maui`||this.kind===`odin`);if((this.light||f||c>0||l>0||u>0)&&(this.light??=new yl(this.mesh,this.rig,this.kind,this.spec.coat)).update(c,l,u,f,d),c>=1&&(this.turn.visible=!1),this.eye){let e=this.eye.uniforms,t=this.anim.face;e.uLids.value.set(t.lids2??t.lids,t.lids),e.uPower.value=t.glow,e.uLook.value.set(t.lookX,t.lookY),e.uGone.value=G(_s,1,c)}}dispose(){this.rig.skeleton.dispose(),this.light?.dispose(),this.eye?.dispose();for(let e of this.extras)e.traverse(e=>{let t=e;t.geometry?.dispose();for(let e of[t.material??[]].flat())e.dispose()})}};let lu=(e,t,n=.5)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],uu=e=>{let[t,n]=[e.neck,e.head],r=n[0]-t[0],i=n[1]-t[1];return[[t[0]+r*.12-i*.74,t[1]+i*.12+r*.74],[n[0]+r*.02-i*.23,n[1]+i*.02+r*.23]]},du=e=>{let[t,n,r]=e.hind;return[[t[0]+(e.tail[0][0]-t[0])*.62,t[1]-(t[1]-n[1])*.1],[r[0]+(n[0]-r[0])*.1,r[1]+(n[1]-r[1])*.2]]};function fu(e){let t=(e,t=0)=>[e[0],e[1],t],n=[[`body`,``,t(e.body)],[`hips`,`body`,t(e.hips)],[`chest`,`body`,t(e.chest)],[`belly`,`body`,t(e.body)],[`rump`,`hips`,t(e.hips)],[`ribs`,`chest`,t(e.chest)],[`neck`,`chest`,t(e.neck)],[`neck2`,`neck`,t(lu(e.neck,e.head,.55))],[`head`,`neck2`,t(e.head)],[`poll`,`head`,t(uu(e)[1])],[`nape`,`chest`,t(uu(e)[0])],[`jaw`,`head`,t(e.jaw)]];e.tongue&&n.push([`tongue1`,`jaw`,t(e.tongue[0])],[`tongue2`,`tongue1`,t(e.tongue[1])],[`teeth`,`jaw`,t(e.tongue[1])]);for(let[r,i]of[[`R`,1],[`L`,-1]]){n.push([`ear${r}`,`head`,[e.ear[0],e.ear[1],e.ear[2]*i]]),e.earTip&&n.push([`earTip${r}`,`ear${r}`,[e.earTip[0],e.earTip[1],e.earTip[2]*i]]),e.fore.forEach((a,o)=>n.push([`f${o+1}${r}`,o?`f${o}${r}`:`chest`,t(a,e.foreZ*i)])),e.hind.forEach((a,o)=>n.push([`h${o+1}${r}`,o?`h${o}${r}`:`hips`,t(a,e.hindZ*i)]));let[a,o]=du(e);n.push([`heel${r}`,`h2${r}`,t(o,e.hindZ*i)],[`ham${r}`,`hips`,t(a,e.hindZ*i)],[`thigh${r}`,`hips`,t(e.hind[0],e.hindZ*i)])}return e.tail.slice(0,-1).forEach((e,r)=>n.push([`tail${r+1}`,r?`tail${r}`:`hips`,t(e)])),[...n,...e.extra??[]]}let pu=(e,t={})=>H([[`rump`,0],[`rump`,.25],[`belly`,.5],[`ribs`,.72]],e,{tag:`trunk`,soft:.06,box:2.15,cap:[.5,.42],...t}),mu=(e,t={})=>{let n=e.map(([t,n,r,,i],a)=>{let[o,s]=[e[Math.max(0,a-1)],e[Math.min(e.length-1,a+1)]],c=s[0]-o[0],l=s[1]-o[1],u=.7*r/Math.hypot(c,l);return[t-l*u,n+c*u,r*.3,r*.3,i*.6]});return[H([[`chest`,0],[`neck`,.35],[`neck2`,.68],[`head`,1]],e,{tag:`neck`,k:.07,soft:.04,...t}),H(`nape`,n,{tag:`neck`,k:.012,soft:.025,grip:3,cap:[1,.3]})]};function hu(e,t,n,[r,i,a]){let o=t+r*.3,s=[U(e,[t+r*.02,i*.55,n],[r*.42,i*.62,a*.86],{k:.025,tag:`paw`})];for(let[t,c,l]of[[-.72,-.14,.4],[-.26,.05,.47],[.26,.05,.47],[.72,-.14,.4]])s.push(U(e,[o+c*r,i*l,n+t*a],[r*.3,i*l,a*.3],{k:.01,tag:`toe`}));return s}function gu(e,t,n,r={}){let[i,a,o,s]=e.fore,c=e.foreZ,l=(r.bulk??1)*t,u=lu(i,a),d=lu(a,o),f=r.taper??0,p=lu(a,o,.76),m=(e,n)=>t*e*(1+f*n);return W(U(`ribs`,[i[0]-.05,i[1]+.03,c*1.05],[l*2.1,l*3.9,l*1.5],{e:[0,0,-.35],k:.1,tag:`trunk`,soft:.05}),H([[`chest`,0],[`f1R`,.25],[`f2R`,.48],[`f2R`,.72],[`f3R`,.88],[`f3R`,1]],[[i[0]-.015,i[1]+.03,l*2,l*2,l*1.1,c*.95],[u[0]-.01,u[1]+.01,l*1.85,l*1.95,l*1.28,c*.99],[a[0]+.007,a[1]-.005,t*1.33,t*1.5,m(1.18,.06),c],[d[0]+.002,d[1],m(1.1,.02),m(1.2,.02),m(1.04,.05),c],...f?[[p[0],p[1],m(1.03,-.13),m(1.06,-.13),m(.98,-.16),c]]:[],[o[0],o[1]+.008,t,t,t*.96,c],[s[0]-.002,s[1]+.006,t*.92,t*.88,t*.95,c]],{tag:`leg`,k:.045,soft:.018,folds:!0}),...hu(`f4R`,s[0]+.008,c,n))}function _u(e,t,n,r){let[i,a,o,s]=e.hind,c=e.hindZ,l=n,u=lu(a,o,.6),d=i[1]/.48,[f,p]=du(e),m=lu(f,p,.55);return W(H(`hamR`,[[f[0]+.02*d,f[1]+.07*d,l*.16,l*.16,l*.15,c*.85],[f[0],f[1],l*.2,l*.22,l*.19,c*.88],[m[0],m[1],l*.18,l*.16,l*.14,c*.94],[p[0],p[1],t*.8,t*1.05,t*.72,c]],{tag:`leg`,k:.05,soft:.03}),H([[`hips`,0],[`h1R`,.25],[`h2R`,.55],[`h2R`,.75],[`h3R`,.88],[`h3R`,1]],[[i[0],i[1]+.05*d,l*.41,l*.3,l*.19,c*.85],[i[0]+.018*d,i[1]-.058*d,l*.457,l*.36,l*.262,c*.9],[a[0]-l*.25,a[1]+.016,l*.353,l*.36,l*.228,c*.96],[u[0]-.019*d,u[1]+.014,l*.213,l*.24,l*.165,c],[o[0]+.004,o[1],t*.95,t*1.16,t*.92,c],[lu(o,s)[0],lu(o,s)[1],t*.86,t*.92,t*.85,c],[s[0],s[1]+.006,t*.86,t*.84,t*.87,c]],{tag:`leg`,k:.06,soft:.018,folds:!0}),...hu(`h4R`,s[0]+.01,c,r))}let vu=(e,t,n,r=0)=>{let[[i,a],,o,s]=e.hind,c=t,l=(e,t,r,o,s,l)=>[i+e*c,a+t*c,r*c,o*c,s*c,n+l*c-s*c];return W(H(`thighR`,[l(-.18,.13,.46,.44,.24,-.02),l(.18,-.02,.46,.42,.25,.14),l(.42,-.16,.38,.35,.22,.22),l(.6,-.26,.24,.23,.17,.22)],{tag:`leg`,cap:[.6,.9]}),...r?[H(`h3R`,[[o[0]+(o[0]-s[0])*.14,o[1]+(o[1]-s[1])*.14,r*.7,r*.84,r*.7,e.hindZ],[o[0]+.004,o[1]-.006,r*.84,r*1.02,r*.8,e.hindZ],[lu(o,s)[0],lu(o,s)[1],r*.77,r*.82,r*.76,e.hindZ],[s[0],s[1]+.014,r*.76,r*.74,r*.77,e.hindZ]],{tag:`leg`,cap:[.8,.8]})]:[])};function yu(e,t,n={}){let r=e.tail.length-1,i=e=>{let n=e/r*(t.length-1),i=Math.min(t.length-2,Math.floor(n));return t[i]+(t[i+1]-t[i])*(n-i)},[a,o]=e.tail,s=t[0]*1.7/Math.hypot(a[0]-o[0],a[1]-o[1]),c=[a[0]+(a[0]-o[0])*s,a[1]+(a[1]-o[1])*s*.45,t[0]*1.1,t[0]*1.3,t[0]*1.45];return H([[`hips`,0],...e.tail.slice(0,-1).map((e,t)=>[`tail${t+1}`,Math.min(1,(t+1.35)/(r+1))])],[c,...e.tail.map((e,t)=>[e[0],e[1],i(t),i(t),i(t)*(n.flat??1)])],{k:.07,tag:`tail`,soft:.04,...n})}let bu=.42;var xu=class{at;tilt;L;fit;c;s;constructor(e,t,n,r=[1,0,1]){this.at=e,this.tilt=t,this.L=n,this.fit=r,this.c=Math.cos(t)*n,this.s=Math.sin(t)*n}p(e,t,n=0){return[this.at[0]+e*this.c-t*this.s,this.at[1]+e*this.s+t*this.c,n*this.L]}p2(e,t){let n=this.p(e,t);return[n[0],n[1]]}m(e,t,n=0){let[r,i,a]=this.fit;return[e<bu?e:bu+(e-bu)*r,t+i,n*a]}mouth(e){return e.map(([e,t,n,r])=>{let[i,a,o]=this.m(e,t,r);return[i,a,a+n-t,o]})}r(e,t=e,n=e){return[e*this.L,t*this.L,n*this.L]}e(e=0,t=0,n=0){return[t,n,this.tilt+e]}uvw(e,t,n){let r=e-this.at[0],i=t-this.at[1],a=this.L*this.L;return[(r*this.c+i*this.s)/a,(i*this.c-r*this.s)/a,n/this.L]}tube(e,t,n={}){return H(e,t.map(([e,t,r,i,a=0])=>{let o=n.axis??(t+r)/2,s=this.p(e,o,a);return[s[0],s[1],(t-o)*this.L,(o-r)*this.L,i*this.L,s[2]]}),n)}ell(e,t,n,r={}){return U(e,this.p(...t),this.r(...n),{...r,e:this.e(...r.e??[])})}fine(e,t=-.05){let n=this.p(t,0),r=this.p(1.05,0),i=[this.p(1,-.45)[1],this.p(.3,.33)[1]];return[[0,n[0],r[0],e],[1,i[0],i[1],e]]}};let Su=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=[e[n],e[n+1]],a=Math.min(1,Math.max(0,(t-r[0])/(i[0]-r[0])));return r[1]+(i[1]-r[1])*a},Cu={rows:[[-.11,.085,-.22,.13],[.03,.135,-.34,.235],[.15,.152,-.41,.285],[.28,.17,-.425,.3],[.4,.17,-.42,.288],[.52,.158,-.405,.248],[.6,.134,-.39,.186],[.645,.1,-.37,.165],[.68,.04,-.34,.14]],muzzle:[[.5,.05,-.36,.168],[.64,.044,-.388,.168],[.74,.026,-.388,.162],[.84,.01,-.366,.154],[.92,-.004,-.325,.142],[.965,-.02,-.265,.125],[.99,-.05,-.21,.098]],lip:[[.56,-.435],[.63,-.43],[.7,-.41],[.77,-.393],[.85,-.365],[.92,-.33],[1,-.33]],nose:[[.972,-.068],[.054,.062,.09]],eye:[.62,-.02,.172],brows:.65},wu=(e,t=Cu)=>{let[n,r]=e.m(.88,-.31),[[i,a],[o]]=t.nose;return{mouth:e.p2(n,r),brow:e.p2(.55,.18),nose:e.p2(i+o,a)}};function Tu(e){let t=Cu.muzzle,n=e=>e[e.length-1][0],r=(n(e.muzzle)-bu)/(n(t)-bu),i=.875,a=bu+.455*r,o=(e,t)=>Su(e.map(e=>[e[0],e[3]]),t);return[r,Su(e.lip,a)-Su(Cu.lip,i),o(e.muzzle,a)/o(t,i)]}let Eu=(e,t,n=[.9,.1,1])=>{let[r,i,a]=t.eye,o=a*.6/n[2];return{from:e.p(r-n[0]*o,i-n[1]*o,a-n[2]*o),dir:n}};function ed(e,t){let n=t.cheeks??1,r=t.brows??1,i=t.flews??1,[[a,o],[s,c,l]]=t.nose,[u,d,f]=t.eye,p=t.muzzle,m=p[Math.floor(p.length/2)][3],h=Su(t.lip,.7);return[e.tube(`head`,t.rows,{tag:`head`,k:.035,box:2.35,cap:[1,.3],steps:8}),e.tube(`head`,p,{tag:`head`,k:.02,box:t.square??3.2,cap:[.5,.22],steps:8,axis:-.15}),e.tube([[`head`,.25],[`jaw`,.9]],e.mouth([[.16,-.2,-.38,.19],[.34,-.24,-.405,.19],[.48,-.26,-.405,.165],[.62,-.3,-.395,.13]]),{tag:`head`,k:.035,box:2.3}),...W(...n?[e.ell(`head`,[.38,-.2,.17],[.2,.17*n,.12*n],{k:.04,tag:`head`})]:[],...r?[e.ell(`head`,[u-.045,Math.min(d+.115,Su(t.rows.map(e=>[e[0],e[1]]),u-.045)-.03),f*.72],[.085,.04*r,.07*r],{k:.022,tag:`head`})]:[],e.ell(`head`,[u+.03,d-.005,f+.05],[.08,.055,.05],{k:.025,sub:!0}),...i?[e.ell(`head`,[.7,h+.12,m-.042],[.15,.125*i,.05],{k:.018,tag:`head`,e:[.1,0,.12]})]:[]),U(`head`,e.p(a,o),e.r(s*1.1,c*1.08,l*1.08),{e:e.e(-.12),k:.006,tag:`nose`}),...W(e.ell(`head`,[a+s*.98,o-c*.1,Math.max(l*.52,.024+l*.24)],[s*.5,c*.3,l*.24],{k:.006,sub:!0,tag:`nose`}))]}let td=(e,t=e.mouth([[.42,-.25,-.395,.145],[.6,-.262,-.405,.145],[.76,-.272,-.392,.13],[.875,-.276,-.36,.1]]))=>e.tube(`jaw`,t,{tag:`jaw`,box:2.4}),nd=(e,t=.75)=>[...W(oc(`teeth`,e.p(...e.m(.865,-.3,.075)),e.p(...e.m(.872,-.3+.075*t,.083)),.02*e.L,.008*e.L,{tag:`tooth`})),U(`teeth`,e.p(...e.m(.905,-.285)),e.r(.014,.026*t,.05),{e:e.e(),k:.004,tag:`tooth`})],rd=(e,t,n,r={})=>W(...fc([H([[`earR`,0],[`earR`,.35],[`earTipR`,.7]],n.map(([n,r,i,a,o,s])=>[e[0]+r*t,e[1]-n*t,i*t,a*t,o*t,e[2]+s*t]),{k:.012,tag:`ear`,cap:[.3,.6],steps:8,box:2.6,...r})],e,.55)),id=(e,t=1)=>{let n=(t,n,r,i)=>{let[a,o,s]=e.m(t,n,i),c=e.p(a,o);return[c[0],c[1],r*e.L,r*e.L,s*e.L]},r=.34*t;return H([[`tongue1`,0],[`tongue1`,.38],[`tongue2`,.62]],[n(.56,-.28,.022,.075),n(.74,-.268,.03,.098),n(.87,-.268,.032,.1),n(.94,-.312,.032,.112),n(.955,-.315-r*.35,.03,.135),n(.955,-.315-r*.68,.028,.15),n(.948,-.315-r*.9,.024,.128),n(.94,-.315-r,.016,.07)],{tag:`tongue`,cap:[.5,1.2]})},ad=e=>{let t=(t,n)=>{let[r,i]=e.m(t,n);return e.p2(r,i)};return[t(.6,-.28),t(.915,-.285)]};function od(e,t,n,r){if(e.tag===`tooth`){e.set(0xe9e2d0,.5,.6);return}if(e.tag===`tongue`){e.set(0xf29dab,.22,.6).shade(.62+.38*G(0,.05*t.L,Math.abs(e.z))).mix(0xb4505f,.5*G(t.p(0,-.36)[1],t.p(0,-.28)[1],e.y),.1);return}if(e.tag!==`head`&&e.tag!==`jaw`&&e.tag!==`nose`)return;let[i,a,o]=t.uvw(e.x,e.y,e.z),s=Math.abs(o),c=3806488,[[l,u],[d,f,p]]=n.nose,[m,h,g]=n.eye,_=Su(n.lip,i),v=n.lip[0][0],y=r.hole??328451;if(e.tag===`jaw`)e.mix(r.lips,G(-.375,-.34,a)*G(.96,.88,i),r.lipTone,.5).mix(c,G(.3,.7,e.ny)*G(-.32,-.285,a),.01,.5);else if(i>v-.06&&a<-.12){let t=.024+.08*G(v+.2,v+.02,i);e.mix(r.lips,G(t,t*.45,a-_)*G(v-.05,v+.02,i),r.lipTone,.55).mix(c,G(-.8,-.95,e.ny)*G(v,v+.08,i)*G(.95,.9,i),.01,.5)}if(i>l-d*2&&a>u-f*3.4){let t=(a-u)/f,n=s/(p*(1+.16*Math.max(-1,t))),o=Math.max(0,l-d*.35-i)/d;e.mix(r.nose,G(1.3,1.12,(Math.abs(t)**2.6+n**2.6)**(1/2.6)+o*o*.7),r.noseTone,.9);let c=G(.3,.75,n)*.32;e.mix(y,G(1.25,.75,Math.hypot((t+.08+c)/.36,(s-p*.58)/(p*.36)))*G(l-d*.6,l+d*.1,i),.004,.3).mix(r.lips,.75*G(.016,.006,s)*G(l-.02,l,i)*G(-.95,-1.15,t)*G(-3.2,-2.6,t),r.lipTone)}r.rim!==void 0&&e.mix(r.rim,.62*G(1.25,.75,Math.hypot((i-m)/.076,(a-h+.2*(i-m))/.052))*G(g*.4,g*.7,s),r.lipTone)}let sd=(e,t,n,r=.0125,i=.0075)=>[{res:r,fine:[...e.fine(i),[1,0,.07,i*1.2],[2,-.13,.13,i*1.2]],paint:t,prims:n.body},{res:i*1.1,paint:t,prims:n.jaw??[td(e)]},{res:i*.8,paint:t,prims:n.ears,cast:.4},{res:i*.9,paint:t,prims:[id(e,n.tongue??1)]},{res:.0036,paint:t,prims:nd(e)}];function cd(e,t,n,r,i=1){let a=t*e.nx+n*e.ny+r*e.nz;t-=e.nx*a,n-=e.ny*a,r-=e.nz*a;let o=(Math.hypot(t,n,r)||1)/(.55+.45*i);return e.lie[0]=t/o,e.lie[1]=n/o,e.lie[2]=r/o,e}function ld(e,t,n,r,i=1){let a=Math.hypot(t[0],t[1],t[2])||1,o=t[0]/a,s=t[1]/a,c=t[2]/a,l=n*Math.sin((e.x*o+e.y*s+e.z*c)*6.283/r+5*e.noise(15,15,15));return cd(e,o+(e.ny*c-e.nz*s)*l,s+(e.nz*o-e.nx*c)*l,c+(e.nx*s-e.ny*o)*l,i)}let ud=(e,t,n=!1)=>{e.band=(n?5.2:4)+Math.min(1,Math.max(0,t))},dd=e=>(e.lie.fill(0),e),fd=(e,t,n,r=.007,i=.009)=>(e.mark=3,e.band=t,e.lie[0]=e.v*n,e.lie[1]=n,e.lie[2]=r+ +!!i,e),pd,md;function hd(){if(pd)return pd;let e=/* @__PURE__ */ new Uint8Array(262144),t=91;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f|0,e[n]=t>>>13&255;return pd=e}function gd(e,t,n){let r=hd();e=e*64-.5,t=t*64-.5,n=n*64-.5;let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=(e,t,n)=>r[(o+n&63)*64*64+(a+t&63)*64+(i+e&63)]/255,d=(e,t)=>u(0,e,t)*(1-s)+u(1,e,t)*s;return(d(0,0)*(1-c)+d(1,0)*c)*(1-l)+(d(0,1)*(1-c)+d(1,1)*c)*l}function _d(e,t,n){let{x:r,y:i,z:a}=e,o=e.band+(gd(r*.16,i*.16,a*.16)-.5)*.06+(gd(r*.55+.5,i*.55+.5,a*.55+.5)-.5)*.018,s=i*.12,c=a*.12+r*.04,l=.7/64,u=o*t*2.6/64+.4;return G(-.05,.07,gd(o*t/64,s,c)*.56+(gd(u-l,s*1.9+.2,c*1.9+.6)+gd(u+l,s*1.9+.2,c*1.9+.6))*.22-1+n)}function vd(){return md||(md=new be(hd(),64,64,64),Object.assign(md,{format:1028,type:a,wrapS:e,wrapT:e,wrapR:e,minFilter:1007,magFilter:i,generateMipmaps:!0,unpackAlignment:1,needsUpdate:!0}),md)}let yd=`
vec3 pSpan = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))) + normalize(vNormal) + outgoingLight; if (any(equal(floatBitsToUint(pSpan) & 0x7f800000u, uvec3(0x7f800000u))) || any(greaterThan(abs(vColor.rgb - .5), vec3(1.5))) || abs(vOcc - .5) > 1.5) discard; // a splinter of a triangle, seen on its edge: its values are no numbers or far out of range, and it would stay behind as one black or gaudy pixel
outgoingLight -= reflectedLight.directSpecular * uMatt * pFur;
if (uSoft > 0.) outgoingLight += diffuseColor.rgb * dot(reflectedLight.indirectDiffuse, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333))) * vec3(1.08, 1., .88) * uSoft * pFur * (1. - smoothstep(.02, .4, dot(reflectedLight.directDiffuse, vec3(.333))));
outgoingLight -= ${gs} * uHaze.r * (1. - pBlack) * smoothstep(.12, .02, dot(diffuseColor.rgb, vec3(.333)));`,bd=e=>()=>{let t=e=>new nn(e),n=e=>new L(...e),[r,i,a,o]=e.stripe??[0,0,60,0],[s,c,l,u,d]=e.mark??[0xffffff,.5,[.8,.74,.66]];return{head:`
varying vec4 vLie; varying float vBand; uniform mediump sampler3D uFuzz; uniform vec3 uHairs, uLocks, uDeep, uTip, uMarkC, uMarkDeep, uStripeC, uCurl; uniform vec4 uStripe, uCard; uniform vec4 uMarkT; uniform float uSoft, uMarkMelt, uMatt;
float fz(vec3 p, float lod) { return textureLod(uFuzz, p, lod).r; }
// noise smeared out along d, about -1..1: hairs. k = cells per metre across, length in metres; px = metres per pixel. Each hair is a little brighter towards its tip.
float smear(vec3 p, vec3 d, vec2 k, float px) { float lod = log2(max(px * k.x, 1e-4)), s = 0., n = uMarkT.z > .5 ? 12. : 8.; p *= k.x / 64.; d *= k.x * k.y / 64.; for (int i = 0; i < 12; i++) { if (float(i) >= n) break; float a = float(i) / (n - 1.); s += fz(p + d * (a - .5), lod) * (.4 + 1.2 * a); } return clamp((s / n - .5) * (uMarkT.z > .5 ? 7.5 : 6.5), -1.2, 1.2); }`,colour:`
float pMuch = length(vLie.xyz), pFur = smoothstep(.12, .5, pMuch), pHair = 0., pLock = 0., pBlack = 1. - uMarkT.y; float pMore = max(1., (pMuch - .55) / .45); pMuch = smoothstep(.55, .9, pMuch);
if (vLie.w > 2.5) { // webbing, vLie = (metres from its middle, half width, edge + 1 with stitches)
  float px = max(hf, 1e-5), rim = vLie.y - abs(vLie.x), e = fract(vLie.z), far = smoothstep(.0045, .0015, px), s = fract(vBand / .009), q = px / .009;
  float weave = (.5 + .5 * sin(vBand * 2600.)) * (.5 + .5 * sin(vLie.x * 2600. + 3.1416 * floor(vBand * 414.))) * smoothstep(.0012, .0004, px), black = smoothstep(e + px * .6, e - px * .6, rim);
  float line = vLie.z > 1. ? smoothstep(.0011 + px * .7, .0011 - px * .3, abs(rim - e - .0035)) * mix(.2, smoothstep(.12 - q, .12 + q, s) * smoothstep(.72 + q, .72 - q, s), far) : 0.;
  pFur = 0.; diffuseColor.rgb = mix(mix(vColor.rgb * (.86 + .3 * weave), vec3(.0045, .004, .005) * (1. + .8 * weave), black), vec3(.78, .75, .8), line * (1. - black)) * mix(.35, 1., vOcc); tone = mix(mix(tone, .012, black), .45, line * (1. - black)); hair = 0.;
} else if (vLie.w > 1.5) { // a lock of long hair on a card, vLie = (across, its number, root 0 .. 1 end): every hair is as long as it likes, so that the lock runs out into single hairs
  float x = vLie.x * .5 + .5, s = vLie.y * 61., z = vLie.z, px = fwidth(vLie.x) * .5; x += uCard.z * z * (fz(vec3(z * .03, s, .5), 0.) - .5);
  float fine = fz(vec3(x * uCard.x / 64., s, z * .03), log2(max(px * uCard.x, 1e-4))) - .5, wisp = fz(vec3(x * uCard.y / 64. + .37, s + .5, z * .02), log2(max(px * uCard.y, 1e-4))) - .5;
  if (z > (uCard.w + fine * .5 + wisp * .9 - .7 * vLie.x * vLie.x) * (vBand > .5 && vBand < 1.5 ? smoothstep(.6, .2, abs(normalize(vNormal).z)) : 1.)) discard; // band 1: only where the skin below turns away from the eye, for soft outlines; 1.2: and lit like that skin, or it lies there in grey scraps when one looks down on a back
  if (vBand > 6.5 && z < .24 + fine * .5 + wisp * .6 + .16 * vLie.x * vLie.x) discard; // band 7: the root runs out into hairs as well, for strands that lie on other hair; 7 .. 8 = how dark their flanks are; 8 .. 9 = they hang free as well and the light shines through them, so much
  pHair = clamp(fine * 3., -1.2, 1.2); pLock = clamp(wisp * 3., -1.2, 1.2); pFur = 1.; float pTuft = pHair * uHairs.x + pLock * uLocks.x;
  diffuseColor.rgb = vColor.rgb * mix(vec3(1.), uDeep, clamp(-pTuft, 0., 1.)) * mix(vec3(1.), uTip, clamp(pTuft, 0., 1.)) * mix(vBand > 6.5 ? .6 : .35, 1., vOcc) * (1. - (vBand > 7.99 ? .25 : max(0., vBand - 7.)) * vLie.x * vLie.x); hair = pTuft * .4;
} else if (pFur > 0.) {
  vec3 pDir = normalize(vLie.xyz), pAt = vBind + (vec3(fz(vBind * .4, 0.), fz(vBind * .4 + .31, 0.), fz(vBind * .4 + .67, 0.)) - .5) * uCurl.x, pC = vColor.rgb;
  pHair = smear(pAt, pDir, uHairs.yz, hf) * pFur; if (uLocks.x > 0.) pLock = smear(pAt, pDir, uLocks.yz, hf) * (uMarkT.z > .5 ? pMuch * pMore : pFur); float pTuft = pHair * uHairs.x + pLock * uLocks.x; if (vBand > 4.2 && uStripe.w < .5) {
    if (vBand < 5.1) { if (vBand - 4. > .55 + pLock * .4 + pHair * .1) discard; } // band 4 .. 5: the edge of an ear, cut into hairs
    else if (vBand > 5.26) { float x = dot(vBind.xy, vec2(.8, -.6)), e = x * uLocks.y * .32 + (fz(vec3(x * .8, 3., sign(vBind.z)), 0.) - .5) * 3., w = abs(fract(e) * 2. - 1.); if (!gl_FrontFacing || vBand > 6.17 || vBand - 5.2 > .06 + (.3 + .5 * fract(sin(floor(e) * 12.9898) * 43758.5)) * sqrt(1. - w) + (fz(vec3(x * .3, 7., sign(vBind.z)), 0.) - .5) * .5 + pLock * .12 + pHair * .1) discard; } // 5.2 .. 6.2: feathers of a long coat, pointed locks that hang down and back; nobody sees that there is a second side
  }
  pC *= mix(vec3(1.), uDeep, clamp(-pTuft, 0., 1.)) * mix(vec3(1.), uTip, clamp(pTuft, 0., 1.));
  if (uStripe.w > 0.) { // lines of equal band, bent and broken by noise that is stretched along them: broad bands for the distance, fine ones in between, their edges made of hair
    float s = vBand + (fz(vBind * .16, 0.) - .5) * .06 + (fz(vBind * .55 + .5, 0.) - .5) * .018, lod = log2(max(hf * uStripe.y, 1e-4)); vec3 q = vec3(0., vBind.y * .12, vBind.z * .12 + vBind.x * .04);
    float n = fz(q + vec3(s * uStripe.y / 64., 0., 0.), lod) * .56 + fz(q * 1.9 + vec3(s * uStripe.y * 2.6 / 64. + .4, .2, .6), lod + 1.4) * .44;
    float line = smoothstep(-.08, .1, n - 1. + uStripe.z + pHair * uHairs.x * .3); line = clamp(line - .7 * smoothstep(-.35, -.85, pHair) + .45 * smoothstep(.55, .95, pHair), 0., 1.) * uStripe.w * pMuch; pC = mix(pC, uStripeC * (1. + .8 * pHair), line); // dark hairs in the brown, brown ones in the black tone = mix(tone, uStripe.x, line);
  }
  float edge = smoothstep(0., .15, vLie.w) * smoothstep(1., .85, vLie.w), pMelt = .1 + uMarkMelt * (.2 * smoothstep(.15, .7, hf * uHairs.y) + .1 * smoothstep(.15, .7, hf * uLocks.y)), mark = smoothstep(.5 - pMelt, .5 + pMelt, vLie.w + (pHair * .22 + pLock * .14) * edge); pC = mix(pC, uMarkC * mix(vec3(1.), uMarkDeep, clamp(-pTuft, 0., 1.)), mark); tone = mix(tone, uMarkT.x, mark) * (1. + pTuft * .3); pBlack = mix(pBlack, 1. - uMarkT.w, mark);
  hair = mix(hair, pTuft * .4, pFur); diffuseColor.rgb = mix(diffuseColor.rgb, pC * mix(.35, 1., vOcc), pFur);
}`,form:`
if (vLie.w > 1.5 || vBand > 1.5 && vBand < 3.5 && uStripe.w < .5) normal = normalize(normalize(vNormal) + (vLie.w > 2.5 ? vec3(0.) : vBand > 1.5 && vBand < 3.5 ? vec3(0., .5, .6) * min(1., vBand - 2.) : vBand > 7.99 ? vec3(0., .5, .6) * min(1., vBand - 8.) : vec3(0., 0., vBand > 6.5 || vBand > 1.1 && vBand < 1.3 ? 0. : .5))); // hair that hangs free (cards, and locks with band 2 at the root .. 3 at the end) is lit through, also where its skin looks down
else { float h = pHair * uCurl.y * (uMarkT.z > .5 ? smoothstep(.5, .2, hf * uHairs.y) : 1.) + pLock * uCurl.z * (uMarkT.z > .5 ? smoothstep(.35, .12, hf * uLocks.y) : 1.); vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), r = cross(b, normal), q = cross(normal, a); float k = dot(a, r); h *= smoothstep(.1, .45, dot(normalize(vNormal), normalize(vViewPosition))); /* seen edge on, single hairs would run along the outline like a dotted seam */ normal = normalize(abs(k) * normal - sign(k) * (dFdx(h) * r + dFdy(h) * q)); }`,light:yd,cards:!!e.card,uniforms:{uFuzz:{value:vd()},uHairs:{value:n(e.hair??[.4,620,.014])},uLocks:{value:n(e.lock??[0,90,.05])},uCard:{value:new ye(...e.card??[24,6,.3,.8])},uCurl:{value:n([e.wave??0,...e.relief??[.0012,0]])},uDeep:{value:n(e.deep??[.5,.45,.4])},uTip:{value:n(e.tip??[1.25,1.25,1.2])},uStripeC:{value:t(r)},uStripe:{value:new ye(i,a,o,+(o>0))},uMarkC:{value:t(s)},uMarkT:{value:new ye(c,Number(e.warm??0),+!!e.fine,u??0)},uMarkDeep:{value:n(l)},uSoft:{value:e.soft??0},uMatt:{value:e.matt??0},uMarkMelt:{value:d??0}}}},xd=/* @__PURE__ */ new Map,Sd=e=>{let t=xd.get(e.constructor);return t||xd.set(e.constructor,t=Object.keys(e)),t};var Cd=class{copy(e){let t=this,n=e;for(let e of Sd(this)){let r=n[e];typeof r==`number`?t[e]=r:t[e].set(r)}return this}blend(e,t){let n=this,r=e;for(let e of Sd(this)){let i=r[e];if(typeof i==`number`)n[e]=n[e]+(i-n[e])*t;else{let r=n[e];for(let e=0;e<r.length;e++)r[e]+=(i[e]-r[e])*t}}return this}},wd=class{tmp;list;lasting=!1;w;v;on;live=[];constructor(e,t,n){this.tmp=n,this.list=[...e.map(e=>t?.find(t=>t.name===e.name)??e),...(t??[]).filter(t=>!e.some(e=>e.name===t.name))],this.w=this.list.map(()=>0),this.v=this.list.map(()=>0),this.on=this.list.map(()=>0)}run(e,t,n,r){for(let i=0;i<this.list.length;i++){let a=this.list[i],o=K(a.want(t,n),0,1),s=o>this.w[i]?a.rate??12:a.out??a.rate??12;if(a.soft){let e=1.7*s,t=this.w[i]-o,n=this.v[i]+e*t,a=Math.exp(-e*r);this.w[i]=K(o+(t+n*r)*a,0,1),this.v[i]=(this.v[i]-e*n*r)*a}else this.w[i]=Y(this.w[i],o,s,r);let c=o>.02;(c?!this.live[i]:!this.lasting)&&(this.on[i]=0),(c||this.lasting)&&(this.on[i]+=r),this.live[i]=c,this.w[i]<.004&&!o?this.w[i]=this.v[i]=0:(n.on=this.on[i],a.pose(this.tmp.copy(e),n),e.blend(this.tmp,this.w[i]))}}};let Td=()=>/* @__PURE__ */ new Float64Array(9),Ed=Td(),ef=Td(),tf=Td(),nf=(e,t,n,r)=>{let i=Math.cos(t),a=Math.sin(t),o=Math.cos(n),s=Math.sin(n),c=Math.cos(r),l=Math.sin(r);return e[0]=i*o,e[1]=i*s*l-a*c,e[2]=i*s*c+a*l,e[3]=a*o,e[4]=a*s*l+i*c,e[5]=a*s*c-i*l,e[6]=-s,e[7]=o*l,e[8]=o*c,e},rf=(e,t,n)=>{for(let r=0;r<9;r+=3)for(let i=0;i<3;i++)e[r+i]=t[r]*n[i]+t[r+1]*n[i+3]+t[r+2]*n[i+6];return e};var af=class{r;W=Td();P=Td();constructor(e){this.r=e}world(e,t){let n=this.r;nf(t,n.rz[e],n.ry[e],n.rx[e]);for(let r=n.parent[e];r>=0;r=n.parent[r])rf(tf,nf(Ed,n.rz[r],n.ry[r],n.rx[r]),t),t.set(tf);return t}aim(e,t,n,r=0){let i=this.r,a=rf(this.W,nf(Ed,0,n,0),nf(ef,t,0,r)),o=this.world(i.parent[e],this.P),s=(e,t)=>o[e]*a[t]+o[e+3]*a[t+3]+o[e+6]*a[t+6];i.ry[e]=-Math.asin(K(s(2,0),-1,1)),i.rx[e]=Math.atan2(s(2,1),s(2,2)),i.rz[e]=Math.atan2(s(1,0),s(0,0))}};function of(e,t){if(!t)return;let n=Math.cos(t),r=Math.sin(t),i=e.ox[0]+e.tx[0],a=e.oy[0]+e.ty[0];e.tx[0]=i*n-a*r-e.ox[0],e.ty[0]=i*r+a*n-e.oy[0],e.rz[0]+=t}function sf(e,t,n,r){let i=n>0?4:0;e.rx[t[i]]+=n*r,e.rx[t[i+8]]+=n*r}function cf(e,t,[n,r],i,a=-.006){e.fk(t,t);let o=t*3,s=e.wy[t],c=e.sc[o+1],l=Math.cos(e.wa[t]),u=s+r*c*l,d=i*e.wx[t]-a;if(s-n*c*l>d)return;let f=Math.max(.5*c,(u-d)/(n+r)/l);e.ty[t]+=(d+n*f*l-s)*l,e.sc[o+1]=f,e.sc[o+2]*=1+.55*(c/f-1)}var lf=class{r;bones;kink;thick;up;side;long=[];beats=0;born=!0;turns;constructor(e,t,n=[-1,0],r=.03){this.r=e,this.bones=t,this.kink=n,this.thick=r;let i=e.bind;this.turns=new af(e),t.forEach((e,n)=>{let r=t[Math.min(n+1,t.length-1)],a=r===e?t[n-1]:e;this.long.push(Math.abs(i[r*3]-i[a*3]))}),this.up=t.map((e,t)=>new Cl(0,120-t*8,15-t*.8)),this.side=t.map((e,t)=>new Cl(0,105-t*7,14-t*.7))}start(e){this.beats=e}step(e,t,n){let{r,bones:i,up:a,side:o,long:s,turns:c}=this,l=i.length-1,u=i[0],d=t.facing;this.beats+=e.beat*n,r.fk(u,u);let f=r.wx[u],p=r.wy[u],m=e.rise,h=e.round,g=n*(1+e.swift),_=t.grounded?0:K(-t.vy/r.size,-5,5)*.08,v=t.grounded?t.slope*d:0,y=t.grounded?this.thick:-9;i.forEach((t,n)=>{let r=n/l,i=e.lash*q(.35+.65*r,r**1.7,e.tip),u=this.beats-n*.6;n&&(m+=e.arc*(1-r)+e.hook*r+(n===this.kink[0]?this.kink[1]:0),h=Math.min(3.05,h+e.wrap));let b=a[n],x=o[n],S=m+.6*i*Math.sin(u)+_*(.4+r),C=d*h+.7*i*Math.cos(u*.5+.6);this.born&&(b.reset(S),x.reset(C));let w=b.step(S,g),T=x.step(C,g),E=s[n],D=y+v*(f-E);if(p+E*Math.sin(w)<D){let e=Math.asin(K((D-p)/E,-1,1));w<e&&(w=e,b.x=q(b.x,e,.4))}p+=E*Math.sin(w),f-=E*Math.cos(w)*Math.cos(T),c.aim(t,-w,T)}),this.born=!1}},uf=class extends Cd{x=0;y=0;pitch=0;flex=0;roll=0;lean=0;neck=0;head=0;yaw=0;tilt=0;aside=0;jaw=0;tongue=0;pant=0;tail=0;curl=0;wag=0;swirl=0;ear=0;lids=1;squash=1;bend=0;sag=0;splay=0;chin=0;fx=/* @__PURE__ */ new Float64Array(4);fy=/* @__PURE__ */ new Float64Array(4);fc=/* @__PURE__ */ new Float64Array(4);fp=/* @__PURE__ */ new Float64Array(4);loose=0;slack=/* @__PURE__ */ new Float64Array(12);aim=0;mx=0;my=0;wall=0};let df=[[.75,.25,.5,0],[1,.5,.5,0],[.6,.46,.14,0]],ff=[.66,.48,.3],pf=[-.015,.075,-.06,.07],mf=(e,t)=>t<=1?q(e[0],e[1],t):q(e[1],e[2],t-1),hf=(e,t)=>t<=1?q(df[0][e],df[1][e],t):q(df[1][e],df[2][e],t-1),gf=(e,t)=>Math.sin(e*.53+t)*Math.sin(e*.31+2.1*t),_f=(e,t,n)=>Array.from({length:e},()=>new Cl(0,t,n));var vf=class{r;face={lids:1,glow:1,lookX:0,lookY:0};K=new uf;layers;c;B;L;tendons;tails=[];tailLen;tailDir;ears;tips;cloth;scarf;flesh;bob=new Cl(0,260,17);rock=new Cl(0,130,13);lean=new Cl(0,90,14);look=new Cl(0,60,14);lookYaw=new Cl(0,50,13);tongueS=new Cl(0,160,9);cornerS=new Cl(0,90,8);spinS=new Cl(0,60,8);tailS;earS=_f(2,150,9);earX=_f(2,130,9);slackS=_f(12,70,6);phase=.1;spd=0;pace=0;wasVy=0;wasGround=!0;blink=2;heat=0;ran=0;wasHead=0;wasPitch=0;wagP=0;wag=0;firm=1;seed;space=1;breath=0;twitch=3;alive=1;shift=0;lie=0;stroll=0;nosey=0;bowed=0;turned=0;thigh;wasX=NaN;flop=0;flip=-1;flow=0;pullX=0;rise=0;lift=0;liftAt=-9;sway=new Cl(0,40,9);pt={x:0,y:0};g={x:0,y:-1,z:0};v={x:0,y:0,z:0};d={x:0,y:0,z:0};rect={x0:0,x1:0,y0:0,y1:0};T;len=/* @__PURE__ */ new Float64Array(4);hipY=0;shY=0;span=0;constructor(e,t){this.r=e;let n=t.h,[r,i]=t.mouth,a=e.bind,o=(t,n=!1)=>e.i(t,n),s=(...e)=>e.map(e=>o(e,!0)).filter(e=>e>=0);this.T={whole:.7,shift:0,low:n*.62,speeds:[1.3,3,5.4],strides:[+n,n*1.75,n*2.75],crouch:n*.3,squash:.9,thick:n*.25,bounce:n*.045,flex:.3,lift:n*.13,neck:0,head:0,tail:0,curl:0,swirl:0,tailRun:.25,curlRun:.02,wag:1,smile:0,shut:0,peep:0,fangs:1,tuck:.14,loft:.12,loll:.8,neckRun:-.3,carry:0,brow:[r-n*.12,i+n*.24],nose:[r+n*.06,i+n*.12],sitAfter:4,lieAfter:0,elbow:0,ham:0,sniff:0,pant:.6,floppy:1,meek:0,mate:1,faces:!1,...t},this.seed=this.T.w*41+n*17,this.wagP=this.seed*5,this.thigh=[o(`thighR`,!0),o(`thighL`,!0)],this.B={body:o(`body`),hips:o(`hips`),chest:o(`chest`),neck:o(`neck`),neck2:o(`neck2`,!0),head:o(`head`),jaw:o(`jaw`,!0),t1:o(`tongue1`,!0),t2:o(`tongue2`,!0),teeth:o(`teeth`,!0)},this.L=Int16Array.from([`f?R`,`f?L`,`h?R`,`h?L`].flatMap(e=>[1,2,3,4].map(t=>o(e.replace(`?`,`${t}`))))),this.tendons=s(`nape`,`hamR`,`hamL`),this.ears=s(`earR`,`earL`),this.tips=s(`earTipR`,`earTipL`),this.flesh=s(`ribs`,`belly`,`rump`);for(let e=1;o(`tail${e}`,!0)>=0;e++)this.tails.push(o(`tail${e}`));let c=(e,t)=>[a[t*3]-a[e*3],a[t*3+1]-a[e*3+1]],l=this.tails.map((e,t)=>c(...t<this.tails.length-1?[e,this.tails[t+1]]:[this.tails[Math.max(0,t-1)],e]));this.tailLen=l.map(e=>Math.hypot(e[0],e[1])),this.tailDir=l.map(e=>Math.atan2(e[1],e[0])),this.cloth=new Tl(e,t.cloth),this.scarf=(t.scarf??[]).map(e=>o(e)),this.tailS=this.tails.map((e,t)=>new Cl(0,95-t*12,9-t*.7));let u=/* @__PURE__ */ new Float64Array(4);for(let e=0;e<4;e++){let t=(t,n)=>a[this.L[e*4+t]*3+n];u[e]=t(3,0);for(let n=0;n<3;n++)this.len[e]+=Math.hypot(t(n+1,0)-t(n,0),t(n+1,1)-t(n,1))}this.hipY=a[this.L[8]*3+1],this.shY=a[this.L[0]*3+1],this.span=a[this.L[0]*3]-a[this.L[8]*3],this.layers=new wd(xf,t.layers,new uf),this.c={p:null,t:0,dt:0,v:0,move:0,phase:0,rest:u,q:this,on:0,slope:0,sway:0,drift:0,lie:0}}get tune(){return this.T}joint(e,t){let n=this.r.bind,r=this.B.body,i=t<2?this.B.chest:this.B.hips,a=this.L[t*4],o=e.pitch,s=o+(t<2?-e.flex*.8:e.flex),c=n[i*3]-n[r*3],l=n[i*3+1]-n[r*3+1],u=n[a*3]-n[i*3],d=n[a*3+1]-n[i*3+1];return this.pt.x=n[r*3]+e.x+c*Math.cos(o)-l*Math.sin(o)+u*Math.cos(s)-d*Math.sin(s),this.pt.y=n[r*3+1]+e.y+c*Math.sin(o)+l*Math.cos(o)+u*Math.sin(s)+d*Math.cos(s),this.pt}leg(e,t,n,r,i=n*.6,a=i){let o=this.joint(e,t),s=this.len[t]*r;e.fx[t]=o.x+Math.sin(n)*s,e.fy[t]=o.y-Math.cos(n)*s-this.pawY(t),e.fc[t]=i,e.fp[t]=a}seat(e,t,n){let r=this.joint(e,2);e.x+=t-r.x,e.y+=n-r.y}forearm(e,t,n){let r=this.r.bind,i=this.L[t*4]*3,a=this.L[t*4+1]*3,o=this.L[t*4+2]*3,s=this.L[t*4+3]*3,c=Math.cos(e.fc[t]),l=Math.sin(e.fc[t]),u=r[o]-r[s],d=r[o+1]-r[s+1],f=this.joint(e,t),p=f.y-n,m=r[s+1]+u*l+d*c-n,h=f.x-Math.sqrt(Math.max(0,(r[a]-r[i])**2+(r[a+1]-r[i+1])**2-p*p))+Math.sqrt(Math.max(0,(r[o]-r[a])**2+(r[o+1]-r[a+1])**2-m*m))-u*c+d*l;return h+K((h-r[s])/3,-.07,.07)}pawY(e){return this.r.bind[this.L[e*4+3]*3+1]}bindX(e){return this.r.bind[this.L[e*4]*3]}side={hip:0,hipTurn:0,chest:0,chestTurn:0,over:0,swing:0,at:0};gait(e,t){let n=this.T,[r,i,a]=n.speeds,o=this.spd,s=o<i?J(r*1.15,i*.92,o):1+J(i*1.05,a*.8,o),c=this.pace=n.shift?this.pace+K(s-this.pace,-n.shift*t.dt,n.shift*t.dt):s,l=K(1-c,0,1),u=t.p.young??0,d=gf(t.t,this.seed),f=gf(t.t*.8+40,this.seed),p=n.bounce*(1+.8*u),m=(o<r?q(n.strides[0]*.65,n.strides[0],o/r):o<i?q(n.strides[0],n.strides[1],(o-r)/(i-r)):q(n.strides[1],n.strides[2],Math.min(1.15,(o-i)/(a-i))))*(1+.05*d*l);this.phase=xl(this.phase+t.v*t.dt/m);let h=t.phase=this.phase,g=t.move,_=K(c-1,0,1),v=1-Math.abs(c-1),y=mf(ff,c),b=y*m/2,x=n.lift*(.5+.35*c)*(1+.35*u),S=(e,t=1)=>Math.cos((h-e)*t*bl);e.x=0,e.y=(-n.h*.012+.47*p*S(0,2)*v+.14*p*S(.2,2)*l)*g*(1-_)+_*(p*S(.47,2)-n.h*.035),e.pitch=(.014*v*S(.125,2)+.02*l*S(.08,2))*g+_*.1*S(.42),e.flex=_*n.flex*(S(.97)*.85+.12),e.roll=e.lean=e.aside=0,e.neck=n.neck+.07*u+q(-n.carry*g*(1-u),n.neckRun,J(r,a,o))+_*.07*S(.7)+l*g*(.05*f-.045*S(.19,2)),e.head=n.head+.03*g*S(.21,2)+_*.05*S(.6),e.yaw=.16*(1-g)+l*g*(n.mate*.4*J(.42,.8,d)+.16*J(.4,.8,-d)),e.tilt=0,e.jaw=e.tongue=e.pant=0,e.tail=q(n.tail,n.tailRun,J(.4,a,o))+_*.12*S(.3)+.25*u,e.curl=q(n.curl,n.curlRun,J(.4,a,o)),e.wag=.1,e.ear=(_*(.3+.5*S(.1))+v*.12*S(.1,2)+l*.07*S(.2,2))*g,e.lids=e.squash=1,e.loose=e.aim=e.wall=e.bend=e.sag=e.swirl=e.splay=e.chin=0,e.mx=n.w*.6,e.my=n.h*.82;let C=g*(c<1?q(1,.5,c):q(.5,.12,c-1)),w=hf(2,c),T=hf(0,c),E=y/2,D=this.side;D.hip=C*.055*S(w+.5+E),D.hipTurn=C*.07*S(w),D.chest=C*.045*S(T+.5+E),D.chestTurn=C*.05*S(T),D.over=C*n.h*.009*(S(w+E)+S(T+E)),D.swing=C*.24,D.at=w+.3;for(let r=0;r<4;r++){let i=r<2,a=xl(h-hf(r,c)+2),o=i?-.01:_*.1*n.h,s,l=0,u,d=0;if(a<y){let e=a/y,t=J(.72,1,e);s=q(b,-b,e),d=-t*.55,l=t*.018,u=s/this.shY+t*(i?-.1:-.25)}else{let e=(a-y)/(1-y),t=e*e,n=t*e,r=-m*(1-y)*.75,o=Math.sin(Math.PI*e**.8),f=Math.sin(Math.PI*Math.min(1,e*1.15)),p=(1-e)*(1-e);s=-b*(2*n-3*t+1)+r*(n-2*t+e)+b*(3*t-2*n)+r*(n-t),l=o*x+.018*(1-e),u=s/this.shY-p*(i?.1:.25)-f*(i?.75+.5*c:.35+.2*c),d=(u-f*.35)*Math.sin(Math.PI*e)-.55*p}e.fx[r]=t.rest[r]+(s+o)*g+pf[r]*n.h*(1-g),e.fy[r]=l*g,e.fc[r]=u*(i?.9:.65)*g+pf[r]*1.2*(1-g),e.fp[r]=d*g}}update(e,t,n,r){let i=this.r,a=this.T,o=this.B,s=this.K,c=this.c,l=i.size,u=e.facing,d=t.t,f=e.state===`dead`,p=e.state===`swing`,m=Math.abs(e.vx)/l,h=(m-this.spd)*12;if(c.p=e,c.t=d,c.dt=n,c.v=e.vx*u/l,this.ground(e,t,r,u,n),this.spd=Y(this.spd,m,12,n),c.move=J(.05,a.whole,this.spd),c.lie=this.lie=Y(this.lie,f&&(e.grounded||e.clock>.7)?1:0,f?11:40,n),this.feel(r,e,n),e.state===`roll`&&!this.flop&&(this.flip=Math.cos((i.root.parent?.parent?.rotation.y??0)+(i.root.parent?.rotation.y??0)+e.angle)<0?1:-1),this.flop=K(this.flop+(e.state===`roll`?n:-n)/(.72*(a.h*l/.8)**.4),0,1),this.gait(s,c),e.grounded&&!this.wasGround){let e=K(this.wasVy/l,-14,0);this.bob.v+=e*.16,this.rock.v+=e*.12}this.wasGround=e.grounded,e.grounded||(this.wasVy=e.vy),this.idle(s,c,f||p),this.layers.run(s,e,c,n),this.keep(s),this.lean.step(f?0:K(h,-4,4)*.016*!!e.grounded,n),s.pitch+=this.lean.x+this.rock.step(0,n),s.x-=this.lean.x*.3,s.y+=Math.max(-a.h*.22,this.bob.step(0,n));let g=Math.atan(c.slope)*(1-s.loose),_=Math.cos(g),v=Math.sin(g),y=o.body,b=i.bind[y*3]+s.x,x=i.bind[y*3+1]+s.y,S=s.lean,C=1-s.loose,w=this.side,T=this.firm=Y(this.firm,e.grounded&&!e.swim&&!f&&!p?1:0,10,n);this.wagP+=n*(4.6+15*K(s.wag,0,1))*(.92+.16*xl(this.seed*3.7));let E=this.wag=K(s.wag,0,1.2)**.7*a.wag,D=Math.sin(this.wagP),O=w.hipTurn*T-D*E*E*.12,k=w.chestTurn*T;i.tx[y]=b*_-x*v*.6-i.bind[y*3],i.ty[y]=b*v+x*Math.cos(S)-i.bind[y*3+1]+this.rise*C,i.rz[y]=s.pitch+g*.92,i.rx[y]=s.roll+S*Math.cos(i.rz[y]),i.ry[y]=-S*Math.sin(i.rz[y]),i.tz[y]=w.over*T+x*Math.sin(S),i.rz[o.hips]=s.flex,i.rx[o.hips]=w.hip*T+D*E*E*.06,i.ry[o.hips]=O+u*s.bend,i.rz[o.chest]=-s.flex*.8,i.rx[o.chest]=w.chest*T,i.ry[o.chest]=k-u*s.bend*.7,this.trunk(),this.headAndNeck(s,e,n,u,r,t,p);let A=i.wa[o.chest];for(let e=0;e<4;e++){let t=this.L[e*4],r=this.L[e*4+1],l=this.L[e*4+2],d=this.L[e*4+3],f=i.bind,p=e<2,m=p?o.chest:o.hips,h=f[t*3+2],_=p?k:O,v=S+i.rx[m],b=s.fx[e]-h*_*C,x=this.pawY(e)+s.fy[e]+this.rise+c.slope*s.fx[e]+h*v*C,w=s.fc[e]+g*.4,E=f[l*3]-f[d*3],D=f[l*3+1]-f[d*3+1];if(i.tx[t]=p?K((b-c.rest[e])*.25,-.07,.07)*C:0,i.reach(t,r,l,b+E*Math.cos(w)-D*Math.sin(w),x+E*Math.sin(w)+D*Math.cos(w),w),i.rz[d]=s.fp[e]+g-w,s.loose>.01)for(let t=0;t<3;t++){let r=e*3+t,a=t?s.slack[r-1]:p?i.wa[o.chest]:i.wa[o.hips],c=this.slackS[r],l=this.L[e*4+t];c.step(s.slack[r]-a+this.spinS.x*(.35+t*.2)*(e%2?.7:1),n),i.rz[l]=q(i.rz[l],c.x,s.loose),t===2&&(i.rz[d]=q(i.rz[d],-.5,s.loose))}else for(let t=0;t<3;t++)this.slackS[e*3+t].reset(i.rz[this.L[e*4+t]]);let A=Math.max(a.h*.1,i.wy[t]-x),j=((i.tz[y]-(i.wy[y]-i.wy[t])*S-(i.wy[m]-i.wy[t])*i.rx[m]+Math.sign(h)*a.h*.022*c.move*T)/A-v)*C,M=-_*C,ee=i.wa[t],N=Math.cos(ee),P=Math.sin(ee);if(i.rx[t]=j*N+M*P,i.ry[t]=M*N-j*P,!p){let n=s.splay*C*Math.sign(h),r=Math.atan2(i.wy[l]-i.wy[t],i.wx[l]-i.wx[t]);i.rx[t]+=n*Math.cos(r-ee),i.ry[t]+=n*Math.sin(r-ee),i.rx[l]=-n*Math.cos(r-i.wa[l]),i.ry[l]=-n*Math.sin(r-i.wa[l]);let a=this.thigh[e-2],o=s.sag*C;a>=0&&(i.scale(a,q(.45,1,o)),i.tz[a]=(o-1)*h*.5,this.T.ham&&(i.rz[a]=i.wa[t]-i.wa[m]-this.T.ham))}e%2==+(u>0)&&(i.rx[t]-=u*.42*c.lie)}for(let e of this.tendons)this.stretch(e,e-1);f&&(i.fk(y),i.ty[y]+=Math.max(0,-this.under(s.roll)-this.above(t,r)),of(i,Math.atan(c.slope)*c.lie),i.fk(y)),this.trailing(s,e,n,A,d,f),this.breath+=n*(2.2+this.heat*15);let j=Math.sin(this.breath)*this.alive*(.016+this.heat*.022);this.flesh.forEach((e,t)=>{let n=1+j*[1,.7,.15][t],r=t?s.sag*(t===1?.32:.22):0;i.scale(e,1,s.squash*n+r,n*(1+(1-s.squash)*.5)),t&&(i.ty[e]=-r*(a.h-i.bind[e*3+1]))}),this.wasPitch=A,this.eyes(s,n,d,f)}stretch(e,t){let n=this.r,r=n.bind;n.fk(t-4,e);let i=n.wx[t]-n.wx[e],a=n.wy[t]-n.wy[e],o=r[t*3]-r[e*3],s=r[t*3+1]-r[e*3+1],c=Math.abs(o)>Math.abs(s),[l,u]=c?[o,s]:[s,o],d=Math.max(.35,Math.sqrt(Math.max(0,i*i+a*a-u*u))/Math.abs(l));n.scale(e,c?d:1,c?1:d,1),n.rz[e]=Sl(Math.atan2(a,i)-Math.atan2(c?s:s*d,c?o*d:o)-n.wa[n.parent[e]]),n.fk(e,e)}trunk(){let{r:e,B:t}=this;e.fk(t.body,t.body),e.fk(t.hips,t.hips),e.fk(t.chest,t.chest)}ground(e,t,n,r,i){let a=this.c,o=this.r.size,s=e.slope*r,c=a.rest[0]*o,l=a.rest[2]*o,u=e.state===`dead`,d=e.grounded?s:0,f=0,p=u?30:9;if(e.grounded&&!e.swim&&!u&&!this.r.root.parent?.parent?.rotation.y&&t.world&&`groundBelow`in t.world&&Math.abs(this.below(t,n,0))<.03){let e=this.footing(t,n,c,r,s);d=(e-this.footing(t,n,l,r,s))/(c-l),f=e-d*c,p=24}a.slope=Y(a.slope,d,p,i),this.rise=Y(this.rise,f/o,p,i)}below(e,t,n){return e.world.groundBelow(t.x+n,t.y+.5,t.y+.02)-t.y}footing(e,t,n,r,i){let a=this.below(e,t,r*n);return Math.abs(a)<.75*Math.abs(n)&&(i||Math.abs(a)<.004||Math.abs(a-this.below(e,t,r*n*.9))>.002)?a:i*n}rising(e){let t=K((e.p.grounded?this.wasVy:e.p.vy)/this.r.size/8,-1,1);return this.lift=e.t-this.liftAt>.1?t:Y(this.lift,t,16,e.dt),this.liftAt=e.t,this.lift}feel(e,t,n){let r=this.c,i=Math.max(n,.001),a=(e.x-this.wasX)/i;if(this.wasX=e.x,!(Math.abs(a)<30))return;let o=this.flow;this.flow=Y(this.flow,a,18,i),this.pullX=Y(this.pullX,(this.flow-o)/i,9,i),r.drift=this.flow*t.facing/this.r.size,r.sway=this.sway.step(t.state===`swing`?K(Math.atan2(-this.pullX,20),-.8,.8)*t.facing:0,n)}idle(e,t,n){let r=this.T,i=t.p,{dt:a,t:o}=t,s=this.spd>2,c=1-t.move;if(this.heat=Y(this.heat,i.excited>.3?.9:this.spd>4?1:s?.5:0,s||i.excited>.3?.35:.12,a),this.ran=Y(this.ran,+(this.spd>3.4),this.spd>3.4?.3:.07,a),n)return;let l=K(Math.max(this.heat*1.3-.25,i.excited),0,1)*r.pant*+!i.bite,u=Math.sin(o*21);e.jaw+=l*(.36+r.smile+.05*u),e.pant=l,e.tongue=Math.max(e.tongue,J(.15,.5,l)),e.lids*=1-.5*l*r.smile,e.head+=l*.012*u,e.neck+=Math.sin(o*1.3)*.012,e.wag=Math.max(e.wag*(1-t.move*.5),i.excited*(1-.4*t.move)),e.tail+=i.excited*.5,this.shift=Y(this.shift,+(Math.sin(o*.31)>.3),2,a),e.x+=(this.shift-.5)*.02*c,e.y-=this.shift*.006*c,this.stroll=this.spd>.4&&this.spd<2.2?this.stroll+a:0;let d=i.bite||i.excited>.2||!i.grounded||i.crouch||i.swim||i.push||i.strain||i.hurt||i.bark>0||i.young||i.halo||i.spirit,f=d?0:r.sniff*Math.max(+(this.stroll>.7&&Math.sin(o*.8)>-.4),+(i.idle>1.4&&i.idle<3.2)),p=this.nosey=Y(this.nosey,f,d||this.spd>2.2?9:4,a);if(i.fret&&!i.swim){let t=i.fret*c,n=Math.sin(o*8.5),a=n>0?0:1,s=Math.abs(n)*t,l=s/(1-.6*i.crouch);e.fy[a]+=l*.14*r.h,e.fp[a]-=l*.8,e.fc[a]-=s*.2,e.fx[a]+=l*.03*r.h,e.y-=s*.012*r.h,e.x+=n*t*.012,e.neck+=t*.1,e.ear-=t*.25,e.tail-=t*.25,e.wag=Math.max(e.wag,t*.3)}if(p>.01&&(e.neck-=p*1.12,e.head-=p*(.55+.05*Math.sin(o*17)),e.pitch-=p*.06,e.y-=p*.03*r.h,e.yaw*=1-p,e.x+=p*.02*Math.sin(o*3)),i.hurt>0&&i.grounded&&i.crouch<.5){let n=J(0,.6,i.hurt)*J(4.95,4.5,i.hurt),a=n*(1-.5*t.move);e.fx[0]=q(e.fx[0],t.rest[0]+.03*r.h,a),e.fy[0]=q(e.fy[0],.21*r.h,a),e.fc[0]=q(e.fc[0],-.95,a),e.fp[0]=q(e.fp[0],-1.5,a),e.fx[1]-=.03*r.h*a,e.neck-=n*.36,e.head-=n*.16,e.tail-=n*.6,e.ear-=n*.3,e.pitch-=n*.03,e.wag*=1-n,e.y-=n*.03*r.h*(1+Math.sin(this.phase*bl)*t.move)}}headAndNeck(e,t,n,r,i,a,o){let s=this.r,c=this.B,l=this.T,u=s.size,d=c.neck,f=c.head,p=c.body,m=this.pt,h=e.loose,g=(1-h)*(1-e.aim)*(1-e.wall),_=J(.3,.8,e.lids),v=0,y=0;if(t.look&&g>.5&&!this.flop){let e=t.look.x*r,n=Math.hypot(t.look.x,t.look.y)||1,i=_*(1-J(1.5,4,this.spd)*.65);v=i*K(Math.atan2(t.look.y-l.h*u*.45,Math.max(.6,Math.abs(t.look.x))),t.state===`lean`?-.4:-.75,.7)*Math.min(1,n),y=i*(e<0?1.15*J(0,.6,-e):0);let a=1-J(.25,.8,Math.abs(e));a>0&&n<1.3&&(y+=((l.beside&&!t.look.x&&!t.look.y?l.beside[+(t.state===`sit`||t.state===`lean`)]:.95)*(t.angle?Math.sign(t.angle)*r:l.mate)-y)*a*i,v+=(K((.79-l.h)*2.6,-.2,.2)*i-v)*a),y*=1-.5*K(-t.slope*r,0,.6)-.35*J(.12,.55,-v)}let b=a.world,x=this.rect,S=1;if(b?.free&&g>.3&&!o){let e=i.x+r*l.w*u*.5,t=i.y+l.h*u*.75;for(let n=1;n<=3;n++){let i=e+r*.13*n;if(x.x0=Math.min(e,i),x.x1=Math.max(e,i),x.y0=t,x.y1=t+l.h*u*.45,!b.free(x)){S=(n-1)/3;break}}}this.space=Y(this.space,S,14,n);let C=(1-this.space)*g*(1-t.crouch),w=1-C;this.look.step(v*w,n),this.lookYaw.step(y*w,n);let T=q(.42,3,J(.3,.7,Math.abs(Math.sin(s.root.parent?.parent?.rotation.y??0)))),E=e.yaw+this.lookYaw.x+C*.85,D=this.turned=(E<-T&&!this.flop?(E+T)*.15-T:E)*(l.faces?K(1.6*Math.cos(s.root.parent?.parent?.rotation.y??0),-1,1):1),O=e.neck+this.look.x*.45+C*.75,k=e.head+this.look.x*.75+C*.12,A=s.wa[c.chest],j=A*q(.35,1,h),M=c.neck2,ee=q(.55,.42,e.chin),N=k+j*q(.5,1,h),P=e=>{this.bowed=e,s.rz[d]=M<0?e:e*ee,M>=0&&(s.rz[M]=e*(1-ee)),s.rz[f]=N-A-e,s.fk(d,f)};s.tx[d]=0,P(O+j-A);let F=(e,t)=>{s.tx[p]+=e,s.ty[p]+=t,this.trunk(),s.fk(d,f)};if(e.wall>.01){let t=-9;for(let e of[l.brow,l.nose])t=Math.max(t,s.point(f,e[0],e[1],m).x);F(K(l.w*.5+.012-t,-l.w*.3,l.w*.12)*e.wall,0)}let te=(e,t)=>{for(let n=0;n<4;n++)s.point(f,l.mouth[0],l.mouth[1],m),P(K(this.bowed+K((e-m.y)*t/Math.max(.08,s.wx[f]-s.wx[d]),-.5,.5)*.8,-1.5,1.2))};if(e.chin>.01&&te(l.h*.13+this.rise+this.c.slope*m.x,e.chin),e.aim>.01){if(h>.5)s.point(f,l.mouth[0],l.mouth[1],m),F((e.mx-m.x)*e.aim,(e.my-m.y)*e.aim);else{te(e.my,e.aim),s.point(f,l.mouth[0],l.mouth[1],m);let t=(e.mx-m.x)*e.aim,n=K(t,-.08,.08),r=s.wa[c.chest];Math.abs(t)>.08&&F(t-n,0),s.tx[d]=n*Math.cos(r),s.fk(d,f)}}let I=this.c.lie,ne=.95+9*Math.abs(e.aside),L=K(D,-ne,ne),re=(D-L)*r*(M<0?1:.6),ie=e.aside*.55-this.side.chest*this.firm*.85,R=this.side.chestTurn*this.firm*.85+re,ae=s.wa[d],oe=s.wa[f];s.rx[d]=ie*Math.cos(ae)-R*Math.sin(ae),s.ry[d]=-r*(I*.5+L*.35)-ie*Math.sin(ae)-R*Math.cos(ae),M>=0&&(s.rx[M]=-re*Math.sin(s.wa[M])/1.5,s.ry[M]=-re*Math.cos(s.wa[M])/1.5),s.ry[f]=r*(I*.12-L*.65)-e.aside*.45*Math.sin(oe),s.rx[f]=r*e.tilt+e.aside*.45*Math.cos(oe);let se=s.down(f,this.g,!1),ce=Math.atan2(se.z,-se.y);if(s.rx[f]-=(ce-K(ce,-.1,.1))*(1-h)*J(.3,.7,-se.y),c.jaw>=0&&(s.rz[c.jaw]=l.shut*(1-J(0,.12,e.jaw))-Math.max(0,e.jaw)),this.flop>0){let t=s.bind,n=J(1.5,2.1,Math.abs(e.roll)),r=Math.cos(e.roll),i=Math.sin(e.roll),[a,o]=l.brow,u=l.nose[0]-a,p=o-l.nose[1],m=Math.hypot(u,p)*.5,h=Math.max(.05,Math.hypot(s.wx[f]-s.wx[d],s.wy[f]-s.wy[d]));F(0,Math.max(0,l.h*.024-Math.min(this.deepest(c.chest,t[d*3],l.h*1.01,1.25*l.thick),this.deepest(c.hips,t[c.hips*3],l.h,l.thick))));for(let e=0;e<6;e++){let e=l.h*.02-Math.min(this.deepest(f,a,o,m),this.deepest(f,l.crown?l.crown[0]:a-u*.7,l.crown?l.crown[1]:o+p*.12,m));e*=.9/h*(e>0?1:n),s.ry[d]=K(s.ry[d]+e*i,-.9,.9),P(K(this.bowed+e*r,-2,1.2))}}}deepest(e,t,n,r){let i=this.v,a=9;for(let o=-1;o<2;o++)i.x=t,i.y=o?n-r*.4:n,i.z=o*r,this.r.carry(e,-1,i),a=Math.min(a,i.y-this.c.slope*i.x);return a}above(e,t){let n=e.world,r=this.rect;if(this.c.p.grounded)return 0;if(!n?.free)return Math.max(0,t.y);r.x0=t.x-.15,r.x1=t.x+.15,r.y1=t.y+.1;for(let e=0;e<.8;e+=.1)if(r.y0=t.y-e-.1,!n.free(r))return e;return 9}keep(e){let t=this.r.root.parent?.parent?.userData.ledge;if(!t||t[0]<-.59&&t[1]>.59)return;let n=this.T.h,r=this.r.size,i=t[0]/r+n*.06,a=t[1]/r-n*.1,o=n*.15,s=e.fc[0]>1,c=0;if(Math.max(e.fx[0],e.fx[1])<=a&&Math.min(e.fx[2],e.fx[3])>=i)return;let l=Math.min(0,a-Math.min(e.fx[0],e.fx[1],this.joint(e,0).x-o)),u=Math.max(0,i-Math.max(e.fx[2],e.fx[3],this.joint(e,2).x+o));c=l&&u?(l+u)/2:l+u,e.x+=c;for(let t=0;t<4;t++)t>1||!s?e.fx[t]=K(e.fx[t]+c,i+(t&1)*n*.04,a-(t&1)*n*.04):e.fx[t]+=c}under(e){let{r:t,B:n,T:r}=this,i=n.body,a=Math.cos(e),o=Math.sin(e),s=t.wa[i],c=Math.cos(s),l=Math.sin(s),u=1e9,d=(e,n,r=t.bind[e*3+2])=>{let s=t.wx[e]-t.wx[i],d=t.wy[e]-t.wy[i],f=s*c+d*l,p=d*c-s*l;u=Math.min(u,t.wy[i]+f*l+(p*a-r*o)*c-n)};d(n.chest,r.thick),d(n.hips,r.thick*.95),d(n.head,r.thick*.35,0);for(let e=0;e<4;e++)for(let t=1;t<4;t++)d(this.L[e*4+t],r.h*.05);return u}buried(e,t,n){let{v:r,d:i,r:a,B:o}=this,s=this.T.collar.wide,c=o.neck;r.x=t[0],r.y=t[1],r.z=-n*t[2],a.carry(e,c,r),i.x=i.z=0;let l=K(s(r.x,r.y)+n*r.z,0,q(.16,.025,J(.1,.6,-n*(a.ry[o.head]+a.ry[o.neck]*.5))));if(!l)return;i.x=t[0]+1,i.y=t[1],i.z=-n*t[2],a.carry(e,c,i);let u=Math.max(0,n*(r.z-i.z));i.x=t[0],i.y=t[1],i.z=-n*(t[2]+1),a.carry(e,c,i);let d=Math.max(.3,n*(r.z-i.z)),f=l;for(let e=0;e<l;e+=.008)if(s(r.x+(i.x-r.x)*e,r.y+(i.y-r.y)*e)<=Math.abs(r.z+(i.z-r.z)*e)){f=e;break}i.x=f*u,i.z=f*d}trailing(e,t,n,r,i,a){let o=this.r,s=this.B,c=this.T,l=n||1/60,u=c.floppy,d=o.size,f=K((o.wy[s.head]-this.wasHead)/l,-6,6),p=K((r-this.wasPitch)/l,-8,8),m=K(this.spd/6,0,1.2)*(t.grounded?1:.8),h=t.grounded||a?0:K(-t.vy/d/9,-.7,1.3),g=o.down(s.head,this.g),_=-Math.atan2(g.x,-g.y),v=Math.asin(K(g.z,-1,1))*(1-this.lie),y=J(.4,1,this.flop);this.wasHead=o.wy[s.head],this.spinS.step(a?K(-p*.12,-.9,.9):0,n),this.twitch-=n,this.twitch<0&&(this.twitch=2+xl(i*7.3)*5,this.earS[Math.floor(xl(i*3.7)*2)].v-=4*u),this.ears.forEach((t,r)=>{let i=this.earS[r],a=this.earX[r],l=r?1:-1,d=this.tips[r],p=d===void 0,g=-l*v,b=c.collar?0:.3*Math.max(0,l*(o.ry[s.head]+o.ry[s.neck]*.5)-.1);i.step((-_*.75-m*.55-e.ear*.55+f*.1-h*.25)*u*(1-y),n,150+r*25),a.step(y>.5?p?.3:1.4:(-f*.12+h*.75+m*.2+e.ear*.5+(p?.75:.35)*g+(p?1:.4)*b)*u,n,130+r*20);let x=p?.45:.4,S=K(-l*e.aside*2.6,0,1),C=a.x<x?Math.max(-.1,a.x):x+(1-(p?.6:.8)*u)*Math.min(1.05,a.x-x),w=y>.5?a.x:q(C,Math.min(C,.08),S),T=K(i.x,-1.9,.9),E=p?T*(1-.6*u*J(.4,.8,w)):q(T,T/Math.hypot(1,T/.45),u);if(o.rz[t]=E,o.rx[t]=l*w,d!==void 0&&(o.rz[d]=K((T-E)*.9-i.v*.05,-1.1,.8),o.rx[d]=l*K((1.1*b+.5*Math.max(0,g))*u-a.v*.05,-.5,Math.max(0,q(1.4,.9,u)-w))*(1-S),c.collar)){let{tip:e,corner:n}=c.collar,r=this.d,i=.35/(o.bind[t*3+1]-e[1]),a=.65/(o.bind[d*3+1]-e[1]);this.buried(d,e,l),r.z*=Math.min(1,Math.max(0,.46-l*(o.rx[t]+o.rx[d]))/Math.max(1e-6,r.z*(i+a))),o.rx[t]+=l*r.z*i,o.rx[d]+=l*r.z*a,o.rz[t]+=r.x*i,o.rz[d]+=r.x*a,o.ry[t]=o.tx[t]=0,this.buried(t,n,l);let s=Math.min(.25,r.z/(o.bind[t*3]-n[0]));o.ry[t]=-l*s,o.tx[t]=-.1*s}});let b=this.wag,x=this.wagP,S=this.side.swing*this.firm*(1-K(b*1.5,0,1)),C=t.grounded&&!t.swim&&!a,w=o.wa[s.hips];if(this.tails.forEach((r,i)=>{let l=this.tailS[i];if(l.step((i?-e.curl:-e.tail+(a?0:w*.25)-w)+K(-p*.05+(t.grounded?0:t.vy*.03),-.5,.5)*(.5+i*.25)*u,n),o.rz[r]=l.x+b*.17*Math.sin(x*2-i*.8),o.ry[r]=Math.sin(x-i*.55)*b*(i?.3:.7)+Math.cos((this.phase-this.side.at-i*.07)*bl)*S*(i?.45:1)+t.facing*e.bend*.8+e.swirl*(i?1:.6),C){o.fk(r,r);let e=o.wa[r]+this.tailDir[i],t=this.tailLen[i],n=c.h*.045+this.rise+this.c.slope*o.wx[r],a=y?2*o.wy[s.body]-n:n;(y?y>.5&&o.wy[r]+t*Math.sin(e)>a:o.wy[r]+t*Math.sin(e)<a)&&(o.rz[r]+=Sl(Math.PI-Math.asin(K((a-o.wy[r])/t,-1,1))-e),o.fk(r,r))}}),s.t1>=0){let r=K(Math.max(e.tongue,c.peep?J(.01,.1,e.jaw)*(1-e.aim):0),0,1),a=1-(c.peep&&1-J(.05,.2,this.ran)),l=1-c.peep*(1-J(.2,.75,this.ran));o.scale(s.t1,(.12+.88*r)*(1-c.tuck*(1-a)),.06+.94*r,(.6+.4*r)*(c.peep?1.1:1)),o.rz[s.t1]=r*c.loft,o.rz[s.t2]=this.tongueS.step(r*(-_-o.rz[s.jaw]-o.rz[s.t1]-m*.55+f*.1)*J(.1,.8,l),n);let u=-t.facing*r*(1-J(.2,.95,Math.abs(this.turned)))*J(.3,.9,l);o.ry[s.t2]=c.loll*u,o.rx[s.t2]=u*.22+.04*r*Math.sin(i*21),o.scale(s.t2,1,l,c.peep?.78+.22*J(.1,.6,this.ran):1)}if(s.teeth>=0){let t=c.peep?J(.16,.4,e.jaw):J(.03,.12,e.jaw);o.scale(s.teeth,t,t*c.fangs,t)}this.cloth.step(i,n,m,h,f*.12),this.scarf[0]>=0&&this.wrap(n,i,m,h)}wrap(e,t,n,r){let i=this.r,[a,o]=this.scarf,s=this.B.neck,c=i.parent[a],l=i.bind,u=l[a*3]-l[s*3],d=l[a*3+1]-l[s*3+1],f=Math.hypot(u,d);i.fk(c,c);let p=i.wa[c],m=i.wa[this.B.neck2>=0?this.B.neck2:s]-p,h=Math.max(0,-m),g=Math.max(0,m),_=Math.cos(g),v=Math.sin(g);i.tx[a]=.55*(u*_-d*v-u)-.07*f*Math.min(1,h*2),i.ty[a]=.55*(u*v+d*_-d)-.29*f*h,i.tz[a]=.55*(d*Math.sin(i.rx[s])-u*Math.sin(i.ry[s])),i.rz[a]=.3*g-Math.min(.45,.5*h),i.ry[a]=.55*i.ry[s],i.rz[o]=Math.max(0,this.cornerS.step(.1-p*.8+.5*Math.max(0,r)+n*.09*Math.sin(t*13),e))-i.rz[a],i.rx[o]=.05*n*Math.sin(t*9.1),i.ry[o]=-.6*i.ry[a],i.tz[o]=-.3*i.tz[a]}eyes(e,t,n,r){let i=this.face;this.blink-=t,this.blink<-.13&&(this.blink=1.6+xl(Math.sin(n*91.7)*4375.5)*4.5);let a=this.blink<0?1-Math.abs(this.blink+.065)/.065:0;this.alive=Y(this.alive,+!r,r?2.2:20,t),i.lids=r?K(this.alive*1.15-.15,0,1):e.lids*(1-a),i.glow=(.25+.75*this.alive)*(1-this.T.meek*J(.3,.9,this.turned)),i.lookX=K(this.lookYaw.x,-.4,.4),i.lookY=K(this.look.x*1.4,-.7,.7)}};let yf=(e,...t)=>+!!t.includes(e.state),bf=(e,t,n)=>n&&e.idle>n&&e.grounded&&!e.bite&&!e.swim&&e.crouch<.5&&e.bark<.01&&!e.hurt&&e.state===`free`?1-J(.1,.6,Math.abs(t.v)):0,xf=[{name:`crouch`,want:e=>e.grounded?e.crouch:0,rate:16,pose(e,t){let n=t.q.tune;e.y-=n.crouch+e.y*.5,e.squash=n.squash,e.pitch=.03*Math.sin(t.phase*bl)*t.move,e.flex*=.3,e.neck=n.neck-1.02,e.head=n.head+.05+.3*(e.head-n.head),e.tail-=.25,e.ear-=.25,e.my=n.low*.6;for(let r=0;r<4;r++)e.fx[r]=t.rest[r]+(e.fx[r]-t.rest[r])*.55+(r<2?.1:.06)*n.h,e.fy[r]*=.4,e.fc[r]=e.fc[r]*.5+(r<2?.25:-.55),e.fp[r]*=.4}},{name:`sit`,want:(e,t)=>Math.max(yf(e,`sit`,`lean`),bf(e,t,t.q.tune.sitAfter)),rate:2.4,out:11,soft:!0,pose(e,t){let n=t.q,r=n.tune,i=r.h*.205,a=n.shY*.99-i;e.flex=.22,e.pitch=Math.asin(K(a/n.span,0,.9)),n.seat(e,0,i);let o=n.joint(e,0).x;e.x+=n.bindX(0)+.01-o;let s=n.joint(e,2).x;for(let n=0;n<4;n++)e.fy[n]=0,e.fp[n]=0,n<2?(e.fx[n]=t.rest[n]+(n?.03:-.01)*r.h,e.fc[n]=.04):(e.fx[n]=s+r.h*(n===2?.195:.16),e.fc[n]=1.38);e.splay=.42,e.neck=r.neck+.12,e.head=r.head+.02,e.tail=r.tail-.75,e.curl=.05,e.yaw+=.14,e.swirl=-r.swirl*(Math.abs(t.p.angle)>.05?Math.sign(t.p.angle):r.mate*t.p.facing)}},{name:`lean`,want:e=>yf(e,`lean`),rate:2.2,out:5,pose(e,t){let n=K(t.p.angle,-1,1),r=Math.abs(n),i=Math.sin(t.t*.9+t.q.span*9)*.006;e.lean=n*(.13+i),e.aside=n*(.42+i*2),e.neck-=.1*r,e.head-=.06*r,e.yaw=n*.55*K((t.q.tune.h-.72)/.14,0,1),e.ear-=.1*r}},{name:`bow`,want:e=>yf(e,`bow`),rate:9,pose(e,t){let n=t.q.tune;e.pitch=-.42,e.y-=n.h*.2,e.flex=-.12,e.neck+=.35,e.head+=.2,e.tail+=.5,e.wag=1,e.x-=.04;for(let r=0;r<2;r++)e.fx[r]=t.rest[r]+n.h*.3,e.fc[r]=1}},{name:`lie`,want:(e,t)=>Math.max(yf(e,`sleep`,`lie`,`boxed`,`happy`),bf(e,t,t.q.tune.lieAfter)),rate:4,out:9,soft:!0,pose(e,t){let n=t.q,r=n.tune,i=t.p,a=i.state===`free`?i.idle-r.lieAfter:0,o=i.state===`sleep`?1:i.state===`free`?J(6,9,a):0;e.pitch=.14-.1*o,e.flex=.2+.1*o,e.y=-(r.h-n.shY)*.1-n.shY*.62-n.span*.02-r.h*.055*o+Math.sin(t.t*1.6)*.004*r.h,e.neck=r.neck+.1-1.2*o,e.head=r.head-.06*o,e.tail=-.7,e.curl=-.12,e.lids=1-o,e.ear-=.1,e.wag*=1-o,e.yaw=q(e.yaw,.3,o),e.bend=.12+.26*o,e.sag=1,e.chin=o;let s=n.joint(e,2).x;for(let t=0;t<4;t++)e.fy[t]=0,e.fp[t]=0,t<2?(e.fc[t]=1.35,e.fx[t]=r.elbow?n.forearm(e,t,r.elbow)-t*.04*r.h:n.bindX(t)+r.h*.42):(e.fx[t]=s+r.h*(t===2?.235:.2),e.fc[t]=1.45);e.splay=.3}},{name:`roll`,want:(e,t)=>J(0,.55,t.q.flop),rate:60,pose(e,t){let n=t.q,r=n.tune,i=t.t+r.w*40,a=n.r.bind[n.r.i(`body`)*3+1],o=J(.2,1,n.flop),s=Math.sin(o*Math.PI),c=(e,t=0)=>Math.sin((i/e+t)*bl);e.roll=n.flip*o*(Math.PI-.3-.3*c(1.9)-.1*c(.7)),e.x=0,e.y=Math.hypot((r.h-a)*Math.cos(e.roll),1.2*r.thick*Math.sin(e.roll))-a+r.h*(.042+.06*s),e.pitch=-.04*o,e.flex=.06+.05*c(.95),e.bend=.2*o*c(.95,.2),e.neck=r.neck-.8*o,e.head=.3*o,e.yaw=-.6*o,e.tilt=n.flip*.75*o,e.jaw=.3,e.tongue=1,e.lids=.7,e.tail=.6*o,e.curl=0,e.wag=.8,e.ear=0,e.splay=.55,e.sag=e.chin=e.aside=e.lean=e.swirl=0;for(let t=0;t<4;t++)n.leg(e,t,(t<2?.3:-.1)+.3*c(.8,t*.29),.32+.28*o-.12*s+.08*o*c(.95,t*.37),t<2?-.9:.5,t<2?-1.7:.1)}},{name:`stalk`,want:e=>yf(e,`stalk`,`prowl`,`alert`,`wiggle`),rate:8,pose(e,t){let n=t.q.tune;e.y-=n.h*.1,e.neck-=.55,e.head+=.12,e.ear-=.2,e.tail-=.1}},{name:`eat`,want:e=>yf(e,`eat`),rate:7,pose(e,t){e.pitch=-.1,e.y-=.03,e.neck=-1.25,e.head=-.75+.1*Math.sin(t.t*9),e.jaw=.18+.15*Math.sin(t.t*9),e.tail+=.1,e.wag=.3}},{name:`dig`,want:e=>+(e.dig>0),rate:14,pose(e,t){let n=t.q.tune,r=t.t*3.4,i=Math.sin(r*2*bl),a=Math.sin(r*bl);e.pitch=-.27+.015*a,e.y-=n.h*(.1+.008*i),e.x-=.05*n.h,e.flex=.1+.03*a,e.lean=.04*a,e.neck=n.neck-1.06,e.head=n.head-.8+.03*i,e.yaw=.12*Math.sin(t.t*5),e.tail+=.7,e.wag=.8,e.ear+=.12*i,e.jaw=.04,e.tongue=0;for(let i=0;i<2;i++){let a=xl(r+i/2),o=a<.52,s=o?J(0,.52,a):J(.52,1,a),c=o?0:Math.sin(s*Math.PI);e.fx[i]=t.rest[i]+n.h*(o?q(.31,-.14,s):q(-.14,.31,s)),e.fy[i]=n.h*(.012+.12*c),e.fc[i]=(o?q(.7,-.3,s):q(-.3,.7,s))-.45*c,e.fp[i]=(o?q(.05,-.4,s):q(-.4,.05,s))-.8*c}e.fx[2]+=.02,e.fx[3]-=.08}},{name:`push`,want:(e,t)=>e.pulling||e.bite?0:e.push*e.facing>0?1:+(e.strain>0&&Math.abs(t.v)<.6),rate:13,pose(e,t){let n=t.q.tune,r=+(t.p.strain>0),i=r*Math.sin(t.t*47);if(e.y-=n.h*(.06+.03*r),e.x=i*.004,e.pitch=-.1-.05*r+e.pitch*.5,e.flex=.06,e.neck=n.neck-.5-.1*r,e.head=-.92-.12*r+i*.012,e.wall=1,e.yaw=0,e.jaw=.03,e.tongue=0,e.tail=n.tail+.1,e.ear=-.2,e.lids=1-.5*r,r)for(let r=0;r<4;r++){let i=xl(t.t*1.5+[0,.5,.5,0][r]);e.fx[r]=t.rest[r]+n.h*(i<.8?q(.1,-.2,J(0,.8,i)):q(-.2,.1,J(.8,1,i))),e.fy[r]=i>.8?.03*Math.sin((i-.8)/.2*Math.PI):0,e.fc[r]=-.25}for(let t=0;t<4;t++)e.fx[t]-=n.h*(t<2?.1:.24),e.fc[t]-=t<2?.12:.3}},{name:`pull`,want:e=>e.pulling||e.bite&&(e.push!==0||e.strain>0)?1:0,rate:12,pose(e,t){let n=t.q.tune,r=+(t.p.strain>0);e.y-=n.h*(.12+.03*r),e.x-=n.w*.1+r*Math.sin(t.t*41)*.005,e.pitch=.16+e.pitch*.5,e.flex=.16,e.neck=n.neck-.6,e.head=.1,e.jaw=.16,e.tail+=.1,e.ear-=.25,e.aim=1,e.mx=n.w*.5+.06,e.my=n.h*.8,e.tongue=0,e.lids=1-.4*r,e.yaw=0;for(let t=0;t<4;t++)e.fx[t]+=n.h*(t<2?.16:.04),e.fc[t]+=t<2?.3:.1}},{name:`bite`,want:e=>e.bite&&!e.pulling&&e.push===0&&!e.strain&&e.state===`free`?1:0,rate:14,pose(e){e.aim=1,e.jaw=.17,e.head=.1,e.tongue=0,e.tail+=.15,e.yaw=.05}},{name:`swim`,want:e=>e.swim,rate:9,pose(e,t){let n=t.q,r=n.tune,i=t.t*(7+Math.min(4,Math.abs(t.v))*1.3);e.pitch=.17+.02*Math.sin(t.t*2.3),e.y=-r.h*.19+.012*Math.sin(i*2)+.01*Math.sin(t.t*2),e.x=0,e.flex=0,e.neck=r.neck-.1,e.head=.12,e.tail=.12,e.curl=0,e.wag=.25,e.jaw=Math.max(e.jaw*.6,.04),e.ear+=.1,e.yaw=.1;for(let t=0;t<4;t++){let r=i+[0,Math.PI,Math.PI*.6,Math.PI*1.6][t];n.leg(e,t,(t<2?.55:-.15)+.62*Math.cos(r),.72-.17*Math.sin(r),(t<2?.2:-.5)+.7*Math.cos(r-.9)-(t<2?.45:0))}}},{name:`air`,want:e=>+(!e.grounded&&!e.swim&&e.state!==`swing`&&e.state!==`dead`),rate:17,out:14,pose(e,t){let n=t.q,r=n.rising(t),i=J(0,.9,r),a=J(0,.9,-r),o=1-i-a,s=Math.sin(t.t*9)*.05*a,c=(e,t,n)=>e*i+t*o+n*a;e.x=e.y=0,e.pitch=c(.42,.04,-.26),e.flex=c(-.18,.1,.12),e.neck=n.tune.neck+c(-.14,-.24,.2),e.head=c(.06,.04,-.12),e.tail=c(.1,.25,.6),e.curl=.04,e.ear+=.2*o,e.yaw=.05;for(let t=0;t<4;t++){let r=t%2;t<2?n.leg(e,t,c(.72+r*.35,1.18-r*.3,.62-r*.26)+s,c(.62,.84,.95),c(-1.05,.1,.35),c(-1.5,-.45,.1)):n.leg(e,t,c(-.78+r*.2,-.62+r*.4,.34-r*.3)-s,c(.96,.8,.74),c(-.75,-.95,-.1),c(-1.35,-1.3,-.3))}}},{name:`lunge`,want:e=>+(e.lunge>.02||e.state===`leap`||e.state===`pounce`),rate:30,out:13,pose(e,t){let n=t.q;e.pitch=.04,e.y=-.02,e.flex=-.14,e.x=.05,e.neck=-.5,e.head=.16,e.jaw=.5,e.tongue=0,e.tail=.25,e.curl=0,e.ear=.5;for(let t=0;t<4;t++)t<2?n.leg(e,t,1.2-t*.25,.95,.9,.5):n.leg(e,t,-1.15+(t-2)*.25,.97,-1.1,-1.7)}},{name:`bark`,want:e=>+(e.bark>0),rate:40,out:14,pose(e,t){let n=K(1-t.p.bark/.35,0,1),r=Math.sin(Math.PI*Math.min(1,n*1.35)),i=Math.exp(-n*5)*Math.sin(n*20);e.neck+=.06+.16*r,e.head+=.12+.24*r,e.jaw=.1+.5*r,e.tongue=Math.max(.3*e.tongue,t.q.tune.peep?.95*r:0),e.x+=(.055*r-.02)*t.q.tune.h,e.pitch+=.06*i+.07*r,e.y-=.02*r*t.q.tune.h,e.fy[0]=Math.max(e.fy[0],.03*r),e.ear+=.4*r,e.tail+=.35,e.lids=1-.3*r,e.yaw*=.4}},{name:`flinch`,want:e=>J(4.35,4.75,e.hurt),rate:40,out:8,pose(e){e.flex+=.3,e.pitch+=.16,e.neck+=.2,e.head-=.35,e.jaw=.4,e.ear-=.6,e.tail-=.9,e.lids=.1,e.curl=-.1}},{name:`swing`,want:e=>yf(e,`swing`),rate:16,pose(e,t){let n=t.q.tune,r=K(t.drift*.05,-.4,.4);e.pitch=1.3+t.sway-r*.5,e.flex=.04-r*.3,e.neck=-.62+r*.2,e.head=-.2+r*.2,e.jaw=.12,e.tongue=0,e.aim=1,e.mx=0,e.my=n.h+.15,e.loose=1,e.yaw=0,e.tail=-e.pitch*.85,e.curl=0,e.ear=0,e.wag=0;for(let n=0;n<4;n++){let i=n<2,a=Math.sin(t.t*4.3+n*1.7)*.1+(n%2?.16:0)+t.sway*.7,o=n*3;e.slack[o]=(i?.42:.12)-r*.9+a,e.slack[o+1]=(i?.1:-.3)-r*1.3+a,e.slack[o+2]=(i?-.35:-.1)-r*1.6+a}}},{name:`dead`,want:e=>yf(e,`dead`),rate:13,pose(e,t){let n=t.q,r=n.tune,i=t.p,a=n.r.bind[n.r.i(`body`)*3+1],o=t.lie,s=K(i.angle*i.facing*.35,-.6,.6)*(1-o),c=(1-o)*.45;e.pitch=s,e.roll=i.facing*1.4*o,e.x=0,e.y=q(r.h*.42,r.thick,o)-a,e.flex=.1,e.neck=-.42,e.head=-.62,e.jaw=.05,e.tongue=0,e.tail=-.25,e.curl=-.05,e.ear=0,e.wag=0,e.lids=0,e.yaw=0,e.tilt=0,e.loose=1,e.squash=1,e.aim=e.wall=0;for(let t=0;t<4;t++){let n=t<2,r=t%2?-.25:.15,i=t*3,a=(t,n)=>{e.slack[i+t]=q(s+n+r,0,c)};a(0,n?.85:-.5),a(1,n?1.15:-.35),a(2,n?.6:-.8)}}}],Sf=(e,t,n,r)=>[t[0]+n*e.noise(r,r,r,1),t[1]+n*e.noise(r,r,r,5),t[2]+n*e.noise(r,r,r,9)],Cf=(e,t,n,r,i,a)=>{let o=[e.p(t,n),e.p(t,i),e.p(r,n),e.p(r,i)],s=o.map(e=>e[0]),c=o.map(e=>e[1]);return[[Math.min(...s),Math.min(...c),-a*e.L],[Math.max(...s),Math.max(...c),a*e.L]]},wf=e=>({...e,nose:[[3,3],e.nose[1]]});function Tf(e,t,n=0,r=1){let[[i,a],[o,s,c]]=t.nose,l=e.L/.163,u={tag:`nose`},d={sub:!0,tag:`nose`},f=n;return[U(`head`,e.p(i,a),e.r(o*1.12,s*1.02,c*(1.06-.12*f)),{e:e.e(-.12),k:.004*l,...u}),U(`head`,e.p(i-o*.2,a+s*.38),e.r(o*.95,s*.62,c*(.9+.14*f)),{e:e.e(-.2),k:.006*l,...u}),...W(e.ell(`head`,[i+o*.12,a-s*.38,c*(.5-.08*f)],[o*.95,s*.55,c*(.48-.06*f)],{k:.005*l,...u})),...W(e.ell(`head`,[i+o*1.02,a-s*.24,c*(.52+.06*(r-1))],[o*.6*r,s*.38*r,c*.31*r],{k:.0025*l,...d})),oc(`head`,e.p(i+o*1.12,a-s*.38),e.p(i+o*.75,a-s*1.05),.0011*l,.0016*l,{k:.0015*l,...d})]}function Ef(e,t,n){let[[r,i],[a,o,s]]=n.nose,[c,l,u]=t.uvw(e.x,e.y,e.z),d=(c-r)/a,f=(l-i)/o,p=Math.abs(u)/s;e.mix(131329,G(.99,.87,Math.hypot(d/1.12,f,p/1.02)),.003,.05).mix(262658,.9*G(1.2,.7,Math.hypot((f+.42-.5*Math.max(0,p-.8))/.1,(p-.86)/.22))*G(0,.3,d),.005,.1).mix(262658,.8*G(.09,.03,p)*G(-.25,-.5,f)*G(0,.3,d),.005,.2)}let ep=(e,t)=>G(-.3,.32,hc(e.x*t[0]+3,e.y*t[1],e.z*t[2]+5)),tp=(e,t,n,r)=>{let i=[e.x*r[0]+3,e.y*r[1],e.z*r[2]+5],a=hc(i[0],i[1],i[2]),o=.25;return t.map((e,t)=>{i[t]+=o;let r=hc(i[0],i[1],i[2]);return i[t]-=o,e+n*(r-a)/o})},np=(e,t,n,r)=>Math.hypot((t-e.nose[0][0])/e.nose[1][0],(n-e.nose[0][1])/e.nose[1][1],r/e.nose[1][2])-1.2,rp=e=>t=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*Math.max(0,Math.min(1,(t-r)/(a-r)))},ip=e=>rp(e.lip);function ap(e,t=1,n=.1*t,r=.018){let i=(t,n,r)=>e.p(...e.m(t,n,r)),a=e.L/.163*t,o={tag:`tooth`};return W(oc(`teeth`,i(.862,-.3,.084),i(.862+r,-.3+n,.09),.0026*a,.0011*a,{k:.001,...o}),...[.0105,.0315,.0525].map(e=>oc(`teeth`,i(.9-e*.25,-.3,e),i(.906-e*.25,-.274,e),.0019*a,.0016*a,{k:2e-4,...o})))}let op=(e,t=0)=>H([[`tongue1`,0],[`tongue1`,1]],[[.5,-.3,.02,.07],[.68,-.272,.028,.092],[.8,-.258,.03,.094],[.875,-.266,.024,.074]].map(([n,r,i,a])=>{let[o,s,c]=e.m(n,r,a),l=e.p(o,s);return[l[0],l[1],(i+t)*e.L,i*e.L,c*e.L]}),{tag:`tongue`,cap:[.5,.8]});function sp(e,t=0){if(e.userData.hair)return e.userData.hair;let n=e.index.array,r=e.attributes.aLie.array,i=r.length/4,a=e=>r[e*4+3],o=e=>a(e)>1.5&&a(e)<2.5,s=[],c=[],l=e.attributes.aBand.array,u=(e,t)=>l[e]>6.5?Math.round(.22*t):0,d=0,f=0,p=0,m=0;for(let e=0;e<i;e++)if(o(e)){let t=e;for(;r[t*4+2]<1;)t+=2;let n=(t-e)/2;a(e)>2.35?p+=6*n-3:f+=6*n-3,a(e)>1.95&&a(e)<2.05?p+=6*(1+(n>>1))-3:a(e)>2&&a(e)<2.35&&s.length%2==0&&(p+=6*(n-u(e,n))-3,d+=2*n+1),s.push(e),c.push(n),e=t}for(let e=0;e<n.length;e+=3)o(n[e])||(m+=3);let h=new Uint32Array(f+m+p),g=s.length,_=(e,t,n,r)=>(h[e]=t,h[e+1]=n,h[e+2]=r,e+3),v=Object.entries(e.attributes).map(([t,n])=>{let r=new n.array.constructor(n.array.length+d*n.itemSize);return r.set(n.array),e.setAttribute(t,new dr(r,n.itemSize)),{d:r,s:n.itemSize}}),y=e.attributes.position.array,b=e.attributes.normal.array,x=e.attributes.color.array,S=e.attributes.aLie.array,C=e.attributes.aBand.array,w=0,T=f,E=i;for(let e=0;e<n.length;e+=3)o(n[e])||(T=_(T,n[e],n[e+1],n[e+2]));let D=(e,t,n,r)=>{let i=t;for(let a=1+(n-2)%r;a<n;a+=r){let n=t+2*a;e=_(_(e,i,i+1,n),i+1,n+1,n),i=n}return _(e,i,i+1,t+2*n)},O=(e,t)=>t?O(t,e%t):e,k=Math.round(g*.618);for(;O(k,g)>1;)k++;for(let e=0,n=0;e<g;e++,n=(n+k)%g){let e=s[n],r=c[n],i=(a(e)-2)*10;if(i>3.5){T=D(T,e,r,1);continue}if(w=D(w,e,r,1),i<-.5)continue;if(i<.5){T=D(T,e,r,2);continue}if(n%2)continue;for(let{d:t,s:n}of v)t.copyWithin(E*n,e*n,(e+2*r+1)*n);let o=u(e,r),l=(E+2*(r>>1))*3,d=x[E*3]<.1&&x[l]<1.5*x[l+2]?o?.25:.5:0;T=D(T,E+2*o,r-o,1);for(let e=E;e<E+2*r+1;e++){if(S[e*4+2]-=10,o&&(C[e]=0),d)for(let t=0;t<3;t++)x[e*3+t]+=d*(x[E*3+t]-x[e*3+t]);if((e-E)%2||e===E+2*r)continue;let n=i*(1-t*G(0,1,(e-E)/(2*r)));for(let t=e*3;t<e*3+3;t++){let e=(y[t]+y[t+3])/2,r=(y[t]-y[t+3])/2*n;y[t]=e+r,y[t+3]=e-r,b[t]=b[t+3]=(b[t]+b[t+3])/2}}E+=2*r+1}e.setIndex(new dr(h,1));let A=[f,m,p];return e.userData.hair=A,A}function cp(e,t){let n=t&&e.bones[e.i(`head`)].children.map(e=>e.material?.uniforms).find(e=>e?.uSkin2),r=n?.uPupil.value,i=n?.uSkin2.value.clone(),a=e.root.parent?.children.find(e=>e.isSkinnedMesh);if(!a)return!1;let o=a.geometry,[s,c,l]=sp(o,t?.thin);return a.onBeforeRender=(e,u,d)=>{let f=a.matrixWorld.elements,p=d.matrixWorldInverse.elements,m=d.projectionMatrix.elements,h=m[11]*(p[2]*f[12]+p[6]*f[13]+p[10]*f[14]+p[14])+m[15],g=m[5]*(e.getRenderTarget()?.height??e.domElement.height)/2/h,_=Math.min(1,Math.max(0,(360-g)/160)),v=3*Math.floor(_*s/3),y=Math.min(1,Math.max(.4,.4+.6*(g-60)/100));o.setDrawRange(v,s-v+c+3*Math.floor(_*y*l/3)),n&&(n.uPupil.value=r+(t.pupil-r)*_,n.uSkin2.value.set(i.x+(t.above-i.x)*_,i.y+(t.below-i.y)*_))},!0}let lp={x:0,y:0,z:0},up=e=>({name:`bark`,want:e=>+(e.bark>0),rate:60,out:14,pose(t,n){let r=.35-n.p.bark,i=n.q.tune.h,a=dp(r),o=G(0,.04,r)*G(.1,.05,r),s=n.p.state===`free`||n.p.state===`idle`?1-n.move:0;t.jaw=fp(e,r),t.tongue*=.3,t.wag=Math.max(t.wag,.5),t.lids*=1-.25*a,t.ear+=.45*a,t.tail+=.2,t.yaw*=1-.5*a,t.neck+=.2*a-.12*o,t.head+=.26*a-.1*o,t.x+=(.05*a-.02*o)*i,t.y+=(.012*a-.03*o)*i,t.pitch+=(.1*a-.05*o)*(.3+.7*s);for(let e=0;e<2;e++)t.fy[e]+=.045*a*i*s*(e?.7:1)}}),dp=e=>G(.05,.1,e)*G(.33,.17,e),fp=(e,t)=>q(e*(1-.9*G(0,.035,t)*G(.085,.055,t)),Math.max(.9,e+.2),dp(t)),pp=(e,t)=>({name:`bow`,want:e=>+(e.state===`bow`),rate:8,out:7,pose(n,r){let i=r.q,a=i.tune,o=Math.sin(r.t*13)*.008*a.h,s=i.joint(n,2),c=s.x-.03*a.h,l=s.y+o;n.flex=-.12,n.pitch=-Math.asin(K((l-t-.9*e)/i.span,0,.78)),i.seat(n,c,l);for(let e=0;e<2;e++)n.fy[e]=n.fp[e]=0,n.fc[e]=1.35,n.fx[e]=i.forearm(n,e,t)-e*.06*a.h;n.neck+=.42,n.head+=.2,n.tail+=.5,n.wag=1,n.ear+=.12}});var mp=class extends vf{back;afar;slide;t1;jaw;hair=!1;tag;swing=new Cl(0,160,5);turner;heading=NaN;lead=new Cl(0,240,24);constructor(e,t,n,r=0,i,a=0,o=[0,0],s=.07*t.h){super(e,{...t,faces:!0,layers:[{name:`smile`,want:e=>e.bite?0:e.state===`sleep`?.22:1,rate:5,pose(e,{p:t}){e.jaw=t.bark>0?fp(n,.35-t.bark):Math.max(e.jaw,n)}},up(n),pp(Math.hypot(e.bind[e.i(`f2R`)*3]-e.bind[e.i(`f1R`)*3],e.bind[e.i(`f2R`)*3+1]-e.bind[e.i(`f1R`)*3+1]),s),{name:`face`,want:e=>e.bite||e.state===`sleep`||e.look&&e.look.x*e.facing<0?0:Math.abs(e.vx)>2?.4:1,rate:4,pose(e){e.yaw+=.22}},{name:`seat`,want:e=>+(e.state===`sit`),rate:5.5,out:11,pose(e,{q:t,slope:n}){e.pitch+=o[0],e.fx[0]+=o[1],e.fx[1]+=o[1];let r=t.joint(e,2),i=r.x,a=r.y;e.flex+=o[2]??0,e.pitch-=.6*n,t.seat(e,i,a)}}]}),this.back=r,this.afar=i,this.slide=a,this.t1=e.i(`tongue1`),this.jaw=e.i(`jaw`),this.tag=e.i(`tag`,!0),this.turner=[`chest`,`neck`,`head`].map(t=>e.i(t))}update(...e){let{r:t,t1:n}=this,r=e[0],i=e[2],a=t.root.parent,o=a?a.rotation.y+(a.parent?.rotation.y??0):0,s=o-this.heading,c=s-2*Math.PI*Math.round(s/2/Math.PI),l=i>0&&Math.abs(c)<1?K(c/i,-9,9):0,u=.22*this.tune.w*Math.abs(l),d=r.vx;this.heading=o,r.grounded&&Math.abs(d)<u&&(r.vx=r.facing*u),super.update(...e),r.vx=d;let f=this.lead.step(.11*l,i);this.turner.forEach((e,n)=>{t.ry[e]+=f*[.25,.4,.5][n]});let p=G(.04,.26,-t.rz[this.jaw]);if(t.scale(n,1-this.back*(1-p),.1+.9*p,1),t.rz[n]=.05*p,t.tx[this.jaw]=-this.slide*(1-p),t.root.rotation.y=-.12*e[0].facing*Math.cos(t.root.parent?.parent?.rotation.y??0),this.tag>=0){let n=t.down(t.parent[this.tag],lp);t.rz[this.tag]=K(this.swing.step(Math.max(Math.atan2(n.x,-n.y),-.2),e[2]),-.25,2.6)}this.hair||=cp(t,this.afar)}};let hp={rows:[[-.1,.125,-.22,.17],[.03,.235,-.34,.295],[.15,.322,-.39,.36],[.28,.36,-.4,.385],[.39,.348,-.4,.383],[.47,.3,-.395,.36],[.525,.22,-.39,.315],[.565,.112,-.38,.25],[.605,.022,-.365,.21],[.65,-.035,-.33,.17]],muzzle:[[.46,0,-.37,.205],[.6,-.03,-.365,.2],[.7,-.045,-.34,.19],[.78,-.068,-.31,.177],[.85,-.09,-.28,.158],[.895,-.112,-.25,.133],[.92,-.135,-.22,.1]],lip:[[.45,-.325],[.55,-.352],[.65,-.35],[.73,-.33],[.8,-.3],[.87,-.268],[.95,-.262]],nose:[[.893,-.15],[.064,.1,.128]],eye:[.525,.112,.213],cheeks:.9,brows:.3,flews:.5},gp=.163,_p=Tu(hp),vp=new xu([.1158,.42],-.12,gp,_p),yp=vp.p(.06,.152,.3),[bp,xp,Sp]=hp.eye,[[,Cp],[,wp,Tp]]=hp.nose,Ep={body:[-.0325,.255],hips:[-.115,.277],chest:[.033,.273],neck:[.078,.298],head:vp.at,jaw:vp.p2(.45,-.25),tongue:ad(vp),fore:[[.088,.24],[.06,.1622],[.064,.0649],[.07,.0165]],foreZ:.06,hind:[[-.145,.255],[-.103,.1632],[-.173,.0892],[-.163,.0165]],hindZ:.047,tail:[[-.183,.298],[-.21,.327],[-.225,.36],[-.227,.393],[-.217,.423]],ear:yp,earTip:[yp[0]-.003,yp[1]-.17*gp,yp[2]+.3*gp],extra:[[`tag`,`ribs`,[.1485,.258,-.034]]]},em=ip(hp),tm=wf(hp),nm=0xfdf2e8,rm=0xcdb089,im=e=>vp.uvw(e.x,e.y,e.z),am=e=>{let[t,n,r]=im(e);return e.tag===`head`?G(1.4,.7,Math.hypot((n-xp-.13)/.085,(Math.abs(r)-.11)/.06))*G(.34,.42,t):0},om=e=>G(yp[2]+.24*gp,yp[2]+.06*gp,Math.abs(e.z))*G(yp[1]-.2*gp,yp[1]-.08*gp,e.y),sm=e=>G(0,-.35,e.nz*Math.sign(e.z));function cm(e){if(e.tag===`ear`)return 1;let[t,n,r]=im(e),i=Math.abs(r),a=.1*e.noise(40,40,40,3)+.85*G(1.3,.5,Math.hypot((t+.06)/.21,(n-.02)/.35,(i-.3)/.2));return e.tag===`head`||e.tag===`jaw`?a+.06+.6*am(e)+.45*G(.18,.32,i)*G(.75,.5,t):a+(e.tag===`tail`?.06:e.tag===`leg`?.05:.02+.14*G(0,.9,e.ny)-.02*G(.4,.9,e.nx))}let lm=e=>{let[t,n,r]=im(e);return e.tag===`head`?G(.38,.45,t)*G(1.3,.45,Math.hypot((Math.abs(r)-Sp-.018)/.115,(n-xp-.018+.22*(Math.abs(r)-Sp))/.078)+.18*e.noise(130,130,130,4)):0},um=e=>{e.age=-.72*lm(e)},dm=e=>{let[t,n,r]=im(e);return e.tag===`head`?G(1.2,.7,Math.hypot(((Math.abs(r)-Sp)*.82-(t-bp)*.58-.008)/.045,(n-xp)/.034)):0},fm=e=>_p[1]-.302-im(e)[1];function pm(e){if(e.tag===`tail`)return .5;if(e.tag===`trunk`||e.tag===`neck`||e.tag===`leg`)return 1-.75*G(.35,.8,e.nx)*G(.05,.02,Math.abs(e.z))*G(.175,.225,e.y);if(e.tag!==`head`&&e.tag!==`throat`&&e.tag!==`jaw`)return 0;let[t,n,r]=im(e);return Math.min(1,.9*G(.22,.34,Math.abs(r))*G(.3,.05,n)*G(.72,.55,t)+G(-.22,-.36,n)*G(.6,.45,t))}function mm(e){let t=e.tag===`leg`||e.tag===`tail`;if(!t&&e.tag!==`trunk`&&e.tag!==`neck`)return 0;let n=t?0:G(.9,.5,e.nx),r=1-.26*n,i=.65*n;return G(-.05,.2,hc((r*e.x-i*e.y)*36+3,(r*e.y+i*e.x)*10,e.z*36+8))}function hm(e){if(e.tag!==`nose`&&e.tag!==`tooth`&&e.tag!==`tongue`){let t=e.tag===`head`||e.tag===`jaw`?Ch(e):[-.4+e.noise(45,45,45,1),-1,e.noise(45,45,45,6)];cd(e,t[0],t[1],t[2],0);for(let t=0;t<3;t++)e.lie[t]*=.52}let t=_m.test(e.tag);if(e.set(t?0xe3d3b8:0xe3c6a2,t?.58:.62,.1).mix(t?0xf2e6d2:0xf3dcc0,.5+.5*e.noise(120),t?.7:.74).mix(t?0xa88a62:0xb98f5c,Math.max(.6*pm(e),.85*mm(e)),.62),e.tag===`ear`&&e.set(0xc58f58,.14,.12).mix(0xdcae78,sm(e),.2).mix(0xe8d3ae,om(e),.6),e.tag===`head`&&(e.mix(0xefd7b9,.7*G(.5,.62,im(e)[0]),.72).mix(8215613,.8*G(.1,.7,lm(e)),.24).mix(3351578,.85*G(.55,1,lm(e)),.13).mix(rm,.9*dm(e),.5),um(e)),e.tag===`head`){let[t,n,r]=im(e);e.mix(3351836,.8*G(.12,.05,Math.abs(r))*G(.8,.86,t)*G(Cp-.02,Cp-.06,n),.05).mix(328451,G(1.05,.9,Math.hypot((n-Cp)/wp,r/Tp))*G(.78,.83,t),.01)}if(od(e,vp,e.tag===`nose`?hp:tm,{lips:1314316,lipTone:.02,nose:2498851,noseTone:.024,rim:1182730}),e.tag===`nose`&&Ef(e,vp,hp),e.tag===`tooth`&&e.set(0xfbf6ea,.6,.5),e.tag===`tongue`){let[t]=im(e);e.mix(0xa84c54,.85,.24).mix(3936784,.92*G(.83,.68,t),.04)}if(e.tag===`jaw`){let t=Math.max(G(.018,.032,fm(e)),G(.56,.5,im(e)[0]));e.mix(591108,1,.015,.35).mix(0xd8c3a0,t,.6,.1),t<.5&&dd(e)}if(e.tag===`head`){let[t,n]=im(e),r=n-em(t);r<0&&t>.5&&dd(e),e.mix(8019779,G(-.004,.008,r)*G(.06,.03,r)*G(.5,.58,t)*G(-.9,-.6,e.ny),.2,.1).mix(0xc8ab80,G(.62,.55,t)*G(.006,.02,r)*G(-.12,-.18,n),.58,.1)}}let gm=e=>e.tag===`neck`||e.tag===`trunk`||e.tag===`throat`?G(-.012,.03,nh(e))*G(0,.04,rh(e))*(.75+.5*e.noise(60,60,60,4)):0,_m=/^(trunk|neck|leg|tail|paw|toe)$/,vm=e=>{cd(e,0,-1,0).set(nm,.98,.18).mix(0xf2dcb9,_m.test(e.tag)?.2:0,.48).mix(0xe0b27a,cm(e),.62).mix(0xe2bd88,.1*pm(e),.92).mix(0xb08a5e,.4*mm(e),.86),e.mix(9859140,.72*gm(e),.57),e.mix(7031856,.8*G(.15,.7,lm(e)),.26).mix(2825234,.85*G(.5,.9,lm(e)),.12),um(e)},ym=(e,t,n)=>{n>.8?e.mix(0xd3ad7c,(n-.8)*2.5,.62):e.mix(0xfffcf4,.5*G(.2,.9,t)*(1-n)*G(.12,.6,e.b),1.05)},bm=(e,t,n)=>{n>.58?e.mix(0xb98b57,Math.min(.75,(n-.58)*2.6),.6):ym(e,t,n)},xm={joints:6,turn:.5,end:.9,flat:.85,wave:.9,waves:1,sides:1,roll:.6,blunt:.85,deep:.5,spread:.004,card:!0,tint:ym},Sm=e=>G(.06,.1,e.x)*G(.3,.27,e.y)*G(.15,.18,e.y),Cm={...xm,joints:7,far:1.2,end:1.3,sync:44,roll:.5,tint:(e,t,n)=>{let r=.84-.3*Sm(e);n>r?e.mix(0xb98f5e,Math.min(.75,(n-r)*2.5),.58):ym(e,t,n)}},wm={at:[.102,.342,0],normal:[.89,.456,0]},[[Tm,Em],[eh,th]]=[wm.at,wm.normal],nh=e=>((e.x-Tm)*eh+(e.y-Em)*th)/Math.sqrt(Math.max(.15,1-(e.nx*eh+e.ny*th)**2)),rh=e=>th*(e.x-Tm)-eh*(e.y-Em),ih=(e,t)=>{let n=nh(e),r=rh(e);return Math.abs(n)<.0087&&r>.03?.004:n>0&&n<.06&&e.noise(70,70,70,7)<.36-1.36*G(.035,0,r)?Math.min(t,.003+.95*n):t},ah=e=>Math.abs((e.x-.085)*.7+(e.y-.323)*.714),oh=(e,t)=>ah(e)<.0085?0:ih(e,t),sh=Ep.extra[0][2],ch=e=>e.tag!==`head`&&e.tag!==`nose`,lh=(e,t=1)=>(n,r,i)=>{let a=ep(n,e);n.mix(0xc99f6a,t*(.6*(1-a)*(1-.5*r)+.2*G(.3,0,r)),.62).mix(0xfffaf0,.5*a*G(.1,.6,r)*(.3+.7*i)*G(.12,.6,n.b),1.05)},uh=[44,16,44],dh=(e,t,n)=>({...e,count:t,width:e.width*n,bend:{...e.bend,far:4}}),fh=(e,t)=>({...e,count:t,width:.3,lift:.14,droop:0,mess:.3,relief:.1,bend:{...e.bend,joints:3,turn:.2,end:0,wave:.2,spread:0,far:-1,tint:void 0},paint:e=>{vm(e),e.mix(0x9c7a4e,.62+.3*e.noise(90,60,90,3),.5),e.band=7.2},len:t=>.8*e.len(t)}),ph=(e,t,n)=>({...e,count:t,width:n,lift:.55,droop:.14,mess:.18,relief:.24,bend:{...e.bend,joints:7,turn:.95,end:1.5,wave:.35,waves:1,sync:40,blunt:.8,far:-1,tint:lh(uh,1)},paint:vm,lay:t=>tp(t,e.lay(t),.26,uh)}),mh=e=>(1-.22*G(.22,.185,e.y)*G(.03,.07,e.x)*G(.06,.04,Math.abs(e.z)))*(1-.55*G(1.35,.8,Math.hypot((e.y-sh[1]+.017)/.02,(e.z-sh[2])/.024))*G(.1,.125,e.x)),hh=e=>1+.3*G(.45,.85,Math.abs(e.nz))*G(-.02,.05,e.x)*G(.18,.23,e.y),gh={count:3400,within:[[-.215,.165,-.2],[.2,.365,.2]],width:.045,lift:.46,droop:.12,mess:.4,relief:.35,bend:{...Cm,far:1.65},paint:vm,lay:e=>Sf(e,[-.7,-.75+.3*e.ny,.6*e.nz],1,62),len:e=>ch(e)&&e.tag!==`tail`&&e.tag!==`neck`?oh(e,.038*mh(e)*hh(e)*(1+.3*e.noise(75,75,75,2))):0},_h={count:1100,within:[[-.255,.02,-.2],[.2,.455,.2]],width:.022,lift:.62,droop:.12,mess:.4,relief:.3,bend:{...Cm,joints:9,wave:.9,waves:1.3,end:2.4,sync:36,blunt:.6,far:-1,tint:(e,t,n)=>{n>.8?e.mix(0xc79f6c,.5,.6):e.mix(0xfffcf4,.6*G(.1,.6,t)*G(.12,.6,e.b),1.05)}},paint:vm,lay:e=>Sf(e,[-.65,-.8+.3*e.ny,.6*e.nz],.8,40),len:e=>(e.tag===`trunk`||e.tag===`neck`||e.tag===`leg`||e.tag===`tail`)&&e.y>.03?oh(e,.042*mh(e)*hh(e)*(1+.3*e.noise(75,75,75,2))):0},vh={count:2400,within:[[-.02,.255,-.1],[.17,.47,.1]],width:.06,lift:.55,droop:.2,mess:.36,relief:.35,bend:{...Cm,tint:bm},paint:vm,lay:e=>Sf(e,[-.6,-1,.7*e.nz],.8,62),len:e=>e.tag===`neck`||e.tag===`throat`?oh(e,.05*mh(e)*(1+.25*e.noise(75,75,75,2))):0},yh={...vh,count:2700,within:[[0,.24,-.1],[.175,.41,.1]],len:e=>ch(e)&&ah(e)<.0115?ih(e,.045*mh(e)*(1+.25*e.noise(75,75,75,2))):0},bh={count:2700,within:[[-.215,.02,-.2],[.13,.19,.2]],width:.072,lift:.46,droop:.12,mess:.45,relief:.35,bend:{...Cm,spread:.002},paint:vm,lay:e=>Sf(e,[.25*e.nx-.1,-1,.5*e.nz],.9,62),len:e=>.036*G(.01,.03,e.y)},xh={count:700,within:[[-.215,.003,-.1],[.13,.036,.1]],width:.1,lift:.55,droop:.1,mess:.6,relief:.35,bend:{...xm,joints:4,waves:.7,spread:.0015},paint:vm,lay:e=>Sf(e,[.7+e.nx,-.8,1.2*e.nz],.5,90),len:e=>e.y>.004?.017:0},Sh={count:620,within:[[-.255,.295,-.05],[-.18,.455,.05]],width:.04,lift:.5,droop:.3,mess:.4,relief:.35,bend:{...Cm,far:1.8},paint:vm,lay:e=>Sf(e,[-.3+.4*e.nx,.8,0],.4,50),len:e=>e.tag===`tail`?.044:0},Ch=(e,t=.2)=>{let[n,r,i]=im(e),a=Math.abs(i),o=Math.sign(i),s=Math.max(-1,Math.min(1,i/.05)),c=G(xp-.05,xp+.06,r),l=G(.56,.66,n),u=G(-.02,-.2,r),d=G(.12,.26,a),f=-.35-.2*l*(1-.8*u),p=c*(.75-.85*Math.min(1,a/.1)-.3*d)+(1-c)*(l*(.3-1.1*Math.max(u,d))-(1-l)*(1-.9*(1-d))),m=c*s+(1-c)*(1.15*s*l+.4*o*(1-l));return Sf(e,[f,p,m],t,60)},wh=(e,t)=>{let[n,r,i]=im(e),a=Math.abs(i),o=Math.hypot(n-bp,r-xp,a-Sp+.01)*gp;return o<.0105?0:r<xp+.17&&r>xp-.22&&a<Sp+.14&&n>bp-.09?Math.min(t,.003+(o-.0105)*.75):t},Th=(e,t)=>{let[n,r,i]=im(e),a=Math.abs(i),o=Math.hypot(n-bp,r-xp,a-Sp)*gp;return n>.24&&a<Sp+.15?Math.min(t,.006+(a>.07?.85:.95)*Math.max(0,o-.017)):t},Eh=e=>Math.sign(e||1)*Math.min(1,.35+Math.abs(e)/.06),eg=e=>e.tag===`head`||e.tag===`throat`,tg={...xm,joints:9,turn:.35,end:.6,wave:.75,waves:1.1,sync:22,roll:.35,spread:.003,deep:.3,far:1.25},ng=[1,-1].map(e=>({at:vp.p(bp,xp+.005,e*(Sp+.015)),out:[.78,.1,.62*e],r:.0155})),rg=(e,t,n=[0,2])=>({over:n,by:e,fall:t,round:ng}),ig=e=>{vm(e),e.band=7.25},ag=[66,26,22],og=[50,62,34],sg=[62,15,62],cg=[66,34,30],lg=[60,14,60],ug=[60,14,60],dg=(e,t,n,r=1.5)=>({...e,count:t,width:n,lift:(e.lift??.3)*r,mess:(e.mess??0)+.2,bend:{...e.bend,roll:.8,far:-1}}),fg=e=>1-.42*G(.26,.1,e),pg={count:1500,within:Cf(vp,-.55,-.1,.52,.5,.5),width:.075,lift:.26,droop:0,mess:.14,relief:.22,bend:{...tg,joints:11,turn:.2,drape:rg(.007,1.2),tint:lh(ag)},paint:ig,lay:e=>{let[t,,n]=im(e);return tp(e,Sf(e,[-.25+.5*(t-.3),-.1-1.6*G(.18,.36,Math.abs(n))-1.4*G(0,-.3,t),Eh(n)],.2,26),.45,ag)},len:e=>{let[t,n]=im(e);return eg(e)?Th(e,.062*G(-.02,.1,n)*G(.5,.42,t)*fg(t)):0}},mg={count:460,within:Cf(vp,-.55,0,.5,.55,.3),width:.07,lift:.35,droop:0,mess:.25,relief:.22,bend:{...tg,turn:.2,end:.3,wave:.6,drape:rg(.009,1),tint:lh(ag)},paint:ig,lay:e=>{let[t,,n]=im(e),r=n/.05+3.5*e.noise(320,320,320,9);return Sf(e,[-.4*G(.45,.25,t),.1-1.1*G(0,-.25,t),Math.sign(r||1)*Math.max(.5,Math.min(1,Math.abs(r)))],.2,55)},len:e=>{let[t,n,r]=im(e);return eg(e)?.055*fg(t)*G(.3,.17,Math.abs(r))*Math.max(G(.2,.34,n),G(.02,.16,n)*G(0,-.15,t))*G(.42,.32,t):0}},hg={...vh,count:420,within:Cf(vp,-.6,-.4,.1,.25,.34),len:e=>{let[t,n,r]=im(e);return e.tag===`head`&&t<.08&&Math.abs(r)<.32?.042*G(.17,.02,n)*(1+.25*e.noise(75,75,75,2)):0}},gg={count:760,within:Cf(vp,.3,.08,.66,.46,.38),width:.095,lift:.32,droop:0,mess:.12,relief:.22,bend:{...tg,joints:10,turn:.2,drape:rg(.005,1),tint:lh(og)},paint:ig,lay:e=>{let[,,t]=im(e);return tp(e,Sf(e,[-.1,.5-1.3*G(.12,.3,Math.abs(t)),Eh(t)],.16,40),.35,og)},len:e=>{let[t,n,r]=im(e),i=Math.abs(r);return eg(e)&&t>.34&&n>xp+.05+.2*G(.12,.19,i)?Th(e,wh(e,.054*G(xp+.05,xp+.11,n)*(.4+.6*G(.02,.08,i)))):0}},_g={count:2200,within:Cf(vp,.4,-.14,.8,.4,.36),width:.05,lift:.3,droop:0,mess:.18,relief:.2,bend:{...tg,joints:7,wave:.4,waves:.7,end:0,drape:rg(.004,.25),spread:.003,far:1.6,tint:lh(og,.6)},paint:vm,lay:e=>tp(e,Ch(e,.12),.3,og),len:e=>{let[t,n,r]=im(e);return e.tag===`head`&&n>-.1&&n<xp+.3&&t>.4&&(t<.76&&Math.abs(r)<.15||Math.hypot(t-bp,n-xp,Math.abs(r)-Sp)<.2)?wh(e,.028*(1-.45*G(.2,.3,n))):0}},vg={count:3600,within:Cf(vp,.34,-.06,.72,.3,.34),width:.045,lift:.22,droop:0,mess:.4,relief:.3,bend:{joints:3,turn:.6,flat:.7,sides:1,roll:.5,blunt:.2,spread:.001},paint:e=>{cd(e,0,-1,0).set(3483163,.12,.2).mix(0xb5926a,G(.8,.25,lm(e)),.36).mix(rm,dm(e),.5),um(e)},lay:e=>{if(dm(e)>.4)return[-.2,-1,.3*Math.sign(e.z)];let[,t,n]=im(e),r=Math.sign(n);return[-.3,(t-xp)*6,r*(Math.abs(n)-Sp+.02)*6]},len:e=>dm(e)>.4?.0036:lm(e)>.3?Math.min(.0055,wh(e,1)):0},yg={count:1e3,within:Cf(vp,-.4,-.62,.62,.24,.46),width:.08,lift:.3,droop:0,mess:.12,relief:.22,bend:{...tg,joints:11,waves:1.4,drape:rg(.008,.9),tint:lh(sg)},paint:ig,lay:e=>tp(e,Sf(e,[-.15,-1,.15*Math.sign(e.z)],.2,30),.4,sg),len:e=>{let[t,n,r]=im(e),i=(n-em(t))*gp,a=.06+.94*G(-.85,-.45,e.ny);return!eg(e)||Math.abs(r)<.2&&n>-.3?0:t<.46?n>xp+.04?Th(e,.07*a):wh(e,.07*a):i>.001?wh(e,Math.min(.046*G(.62,.5,t),.002+i*.5)):i<-.006?.03*a:0}},bg={count:950,within:Cf(vp,.5,-.42,.96,.1,.27),width:.105,lift:.36,droop:0,mess:.08,relief:.22,bend:{...tg,joints:10,wave:.6,waves:1,drape:rg(.006,.9,[0]),sync:26,spread:.002,tint:lh(cg,.8)},paint:ig,lay:e=>tp(e,Ch(e,.1),.35,cg),len:e=>{if(e.tag!==`head`)return 0;let[t,n,r]=im(e),i=np(hp,t,n,r),a=(n-em(t))*gp;return i<0||e.ny<-.75||a<.001?0:wh(e,Math.min(.046,.009+i*.034,.004+a*(.55+.7*G(.68,.8,t))))}},xg={count:1100,within:Cf(vp,.4,-.3,.74,.1,.4),width:.055,lift:.3,droop:0,mess:.1,relief:.2,bend:{...tg,joints:7,wave:.5,waves:.8,end:.2,drape:rg(.004,.4,[0]),spread:.002,tint:lh(sg,.7)},paint:ig,lay:e=>tp(e,Sf(e,[-.2,-1,.5*Math.sign(e.z)],.16,40),.3,sg),len:e=>{let[t,n,r]=im(e);return e.tag===`head`&&Math.abs(r)>.13&&n<xp-.03&&n-em(t)>.03?wh(e,t<.55?.024:Math.min(.024,.0015+.8*(n-em(t))*gp)):0}},Sg={count:560,within:Cf(vp,.62,-.3,.92,0,.27),width:.085,lift:.9,droop:.4,mess:.16,relief:.22,bend:{...tg,joints:8,turn:.25,wave:.6,waves:.8,hug:0,spread:.002,tint:lh(cg,.8)},paint:ig,lay:e=>tp(e,Sf(e,[-.25,-.75,0],.16,40),.3,cg),len:e=>{if(e.tag!==`head`||Math.abs(e.nz)<.55)return 0;let[t,n,r]=im(e),i=(n-em(t))*gp;return i>.009&&np(hp,t,n,r)>-.05?wh(e,Math.min(.026*G(.64,.76,t),.003+i)):0}},Cg={count:1500,within:Cf(vp,.74,-.4,.98,-.04,.22),width:.085,lift:.4,droop:.1,mess:.4,relief:.3,bend:{...xm,joints:4,wave:.4,waves:.5,end:0,spread:.001,lit:[.8,.5,1.1]},paint:e=>{vm(e),e.mix(7232328,.85*wg(e),.2)},lay:e=>Sf(e,[0,-.7,3*e.nz],.3,120),len:e=>{let[t,n,r]=im(e);return e.tag===`head`&&Math.abs(r)>.008&&np(hp,t,n,r)>-.12&&n<Cp+.5*wp&&(n-em(t))*gp>8e-4?.0105:0}},wg=e=>{let[t,n,r]=im(e);return G(.12,.03,Math.abs(r))*G(.78,.86,t)*G(Cp-.02,Cp-.08,n)},Tg={count:1300,within:Cf(vp,.8,-.16,.96,.06,.13),width:.09,lift:.2,droop:.1,mess:.3,relief:.3,bend:{...xm,joints:4,turn:.4,end:.5,wave:.3,waves:.5,hug:.4,spread:8e-4},paint:vm,lay:e=>[.8,-.35+3*Math.abs(im(e)[2]),9*im(e)[2]],len:e=>{let[t,n,r]=im(e),i=np(hp,t,n,r);return e.tag===`head`&&n>Cp+.4*wp&&i>-.12&&i<.35?.0095:0}},Eg={count:1500,within:Cf(vp,.76,-.36,1,-.16,.2),width:.085,lift:.3,droop:.3,mess:.22,relief:.35,bend:{...tg,joints:6,wave:.5,waves:.7,hug:.6,spread:.0015,lit:[.8,.5,1.1]},paint:e=>{vm(e),e.mix(0xfffaf0,.6,1.02)},lay:e=>Sf(e,[.15,-1,.3*Math.sign(e.z)],.2,90),len:e=>{let[t,n,r]=im(e),i=Math.abs(r),a=(n-em(t))*gp;return e.tag===`head`&&a>5e-4&&a<.0055&&e.ny>-.9&&np(hp,t,n,r)>-.08?.0135*G(-.02,.05,i):0}},e_={count:520,within:Cf(vp,-.12,.04,.42,.5,.5),width:.07,lift:.4,droop:0,mess:.12,relief:.22,bend:{...tg,joints:12,waves:1.3,drape:rg(.007,1.8),tint:lh(sg)},paint:ig,lay:e=>tp(e,Sf(e,[.1,-.6,.9*Math.sign(e.z)],.2,30),.25,sg),len:e=>{let[t,n,r]=im(e);return eg(e)?Th(e,.07*(1-.35*G(.22,.08,t))*G(.1,.18,Math.abs(r))*G(.12,.22,n)):0}},t_=e=>{e.band=8.5,cd(e,0,-1,0).set(0xc98d52,.15,.2).mix(nm,.1+.4*e.noise(150,90,150),.32).mix(nm,.55*om(e),.62)},n_=e=>G(yp[2]-.18*gp,yp[2]-.1*gp,Math.abs(e.z)),r_=e=>e.nz*Math.sign(e.z)>-.1,i_={shell:2,count:1500,width:.11,lift:.16,droop:.3,mess:.2,relief:.12,lay:e=>Sf(e,[-.05,-1,.05*Math.sign(e.z)],.25,60),len:e=>r_(e)?(.016-.0055*om(e))*n_(e):0,bend:{...tg,joints:5,turn:.2,end:.2,wave:.4,waves:.7,hug:.8,spread:.0015},paint:t_},a_={shell:2,count:620,width:.06,lift:.12,droop:.5,mess:.12,relief:.45,lay:e=>tp(e,Sf(e,[-.05,-1,-.15*Math.sign(e.z)],.2,30),.35,ug),len:e=>r_(e)?.07*G(yp[1]-.12*gp,yp[1]-.3*gp,e.y)*G(-.25,.3,e.nz*Math.sign(e.z)):0,bend:{...tg,joints:10,turn:.2,end:.4,waves:1.3,spread:.0015},paint:t_},o_={shell:2,count:620,width:.075,lift:.26,droop:0,mess:.2,relief:.22,bend:{...tg,joints:8,turn:.2,end:.3,wave:.6,drape:rg(.0035,2),spread:.0015,tint:lh(ag,.8)},lay:e=>Sf(e,[-.15,-.5,Math.sign(e.z)],.3,40),len:e=>e.ny>-.2?.034*G(yp[2]-.2*gp,yp[2]-.1*gp,Math.abs(e.z))*G(yp[2]+.1*gp,yp[2],Math.abs(e.z)):0,paint:e=>{t_(e),e.mix(nm,.85,.9),e.band=7.35}},s_=e=>G(.2,.7,e.ny),c_={shell:2,count:1900,width:.055,lift:.2,droop:.4,mess:.28,relief:.35,lay:e=>Sf(e,s_(e)>.3?[-.8,-.6,.6*Math.sign(e.z)]:[.35,-1,-.8*Math.sign(e.z)],.3,60),len:e=>.031*n_(e)*(1-.45*G(yp[1]-.36*gp,yp[1]-.24*gp,e.y))*Math.max(sm(e)*(1-.6*G(.25,-.2,e.nx)),.55*G(-.3,-.6,e.nx),.75*s_(e)),bend:{...xm,joints:5,turn:.2,end:.15,wave:.5,waves:.8,hug:.6,spread:.0015},paint:e=>{t_(e),e.mix(0xeab678,.7*sm(e),.24),e.band=8.9}},l_=e=>G(.03,.016,fm(e)),u_=e=>{vm(e),e.mix(2759700,l_(e),.08,.3)},d_={shell:1,count:1500,width:.095,lift:.3,droop:.2,mess:.18,relief:.4,lay:e=>tp(e,Sf(e,[.28,-.95,.6*e.nz],.25,40),.35,lg),len:e=>e.ny<.4&&fm(e)>-.012&&im(e)[0]>.5?Math.max(.0042,.036*(1-l_(e))*G(.52,.64,im(e)[0])*(1+.25*e.noise(75,75,75,2))):0,bend:{...tg,spread:.002,lit:[.75,.6,1.2],tint:lh(lg,.7)},paint:e=>{u_(e),e.mix(0xc6a27a,.4,.6),e.band=7.35}},f_={shell:1,count:1500,width:.022,lift:1.5,droop:.12,mess:.5,relief:.3,lay:e=>[.1,-.7,6*im(e)[2]],len:e=>e.ny<.35&&Math.abs(fm(e)-.012)<.018?Math.abs(im(e)[2])>.03&&e.noise(900,900,900,5)>-.2?.033+.008*e.noise(500,500,500,6):.0042:0,bend:{joints:11,turn:3.3,end:1,flat:.4,wave:.2,waves:.7,sides:1,roll:.3},paint:e=>cd(e,0,-1,0).set(4861983,.05,.4)};function p_(e){let t=e.u*26,n=Math.floor(t),r=hc(n*7.3,1.7,.3),i=Math.hypot(t-n-.5,e.v*.62-.25*r);e.set(5073484,.1,.4).mix(r>.25?0xdb7a68:r>-.2?5614756:0xeedfc0,G(.46,.32,i),r>.25||r>-.2?.2:.5).mix(0xf3e6c4,G(.16,.08,i),.5).mix(0xc9a240,G(.9,.97,Math.abs(e.v)),.25,.8);let a=Math.abs(e.z-.004);e.x>.12&&a<.021&&(e.set(0xc79a35,.3,.95),a<.017&&a>.0045&&Math.abs(e.v)<.5&&e.set(2767660,.04,.5))}let m_=e=>{e.tag===`steel`?e.set(0xa9a497,.4,.95):e.set(0xb9923a,.3,.95).mix(7229984,e.tag===`bone`?.55*G(.25,.6,e.noise(200,420,420,3)):0,.18).mix(0xe8cb7c,.6*G(.93,.6,Math.abs(e.nx)),.45)};function h_(){let[e,t,n]=sh,r=(e,t,r,i,a,o,s,c)=>Array.from({length:12},(l,u)=>{let d=e=>{let t=e/12*Math.PI*2;return[r-c*Math.cos(t),i+a*Math.cos(t),n+o*Math.sin(t)]};return oc(e,d(u),d(u+1),s,s,{k:3e-4,tag:t})}),i=[[0,.0056],[.0075,.0059],[.0105,.0098],[.0148,.0108],[.0185,.0078],[.0172,.0028]],a=[...i,...i.slice(1).reverse().map(([e,t])=>[e,-t]),[0,-.0056]],o=[e+.0035,t-.0215,n];return[...r(`ribs`,`gold`,e-.0035,t+.006,.0085,.0065,.0012,.003),...r(`tag`,`steel`,e+.001,t-.0045,.0068,.0068,.001,.001),cc(`tag`,o,[...a,...a.slice(1,-1).reverse().map(([e,t])=>[-e,t])],.0036,{e:[0,Math.PI/2,0],k:5e-4,tag:`bone`}),oc(`tag`,[o[0],o[1]+.0095,n],[o[0],o[1]+.004,n],.0016,.0026,{k:.002,tag:`bone`})]}let g_=()=>ed(vp,hp).filter(e=>e.tag!==`nose`).map((e,t)=>({...t?e:vp.tube(`head`,hp.rows,{tag:`head`,box:2.35,cap:[1,.3],steps:8,axis:-.1}),k:(e.k??.03)*.45})),__=()=>{let e=rd(yp,gp,[[.08,.02,.07,.07,.04,-.24],[.02,.02,.1,.1,.045,-.13],[0,.01,.135,.13,.045,-.02],[.02,0,.15,.145,.04,.07],[.065,-.015,.16,.16,.036,.15],[.13,-.03,.155,.16,.032,.215],[.215,-.04,.13,.115,.029,.205],[.32,-.045,.09,.07,.025,.17],[.42,-.05,.05,.04,.02,.135]]),t=sd(vp,hm,{ears:e,body:[pu([[-.18,.28,.034,.03,.036],[-.155,.272,.053,.05,.051],[-.1109,.266,.062,.06,.059],[-.0421,.259,.068,.069,.066],[.0266,.254,.075,.077,.072],[.073,.255,.077,.075,.069],[.103,.259,.067,.064,.061],[.12,.262,.052,.05,.05]],{cap:[.45,.5],k:.02}),...mu([[.045,.262,.064,.062,.05],[.078,.298,.055,.058,.047],[.1035,.3545,.05,.051,.047],[.1268,.402,.038,.042,.043]],{cap:[1,.35],k:.03}),...g_(),...gu(Ep,.0165,[.05,.022,.0225]),..._u(Ep,.016,.118,[.047,.021,.021]),yu(Ep,[.012,.0105,.009,.0075],{k:.02})]},.0085,.0034);return t[0].prims=t[0].prims.map(e=>({...e,soft:(e.soft??.03)*.45})),t[2].prims=t[2].prims.map(e=>({...e,soft:.012})),t[2].dim=0,t[0].res=.0095,t[0].fine=[...vp.fine(.0042),[1,0,.045,.0055],[2,-.08,.08,.0055],[0,-.245,-.187,.0065]],t[1].dim=.2,t[1].prims=[td(vp,vp.mouth([[.42,-.262,-.395,.145],[.6,-.262,-.405,.17],[.76,-.272,-.392,.138],[.875,-.276,-.362,.106]]))],t[3].prims=[op(vp,.008)],t[4]={res:.001,dim:0,paint:hm,prims:ap(vp,1,.09)},t.push({res:.0016,paint:hm,prims:Tf(vp,hp,1,1.2)},{res:.001,paint:m_,prims:h_()}),{scale:.92,bones:fu(Ep),sculpt:{shells:t,bands:[{...wm,width:e=>.0158+.0055*Math.sin(e*2*Math.PI),thick:.0065,rows:8,segments:264,fold:e=>-.02*G(-.5,-.15,Math.sin(e*2*Math.PI)),color:2111018,tone:.03,paint:p_}],fur:[fh(gh,1500),ph(gh,5400,.029),dh(gh,2100,1.75),ph(vh,3e3,.027),dh(vh,1200,1.2),fh(bh,900),ph(bh,4e3,.033),dh(bh,1350,1.2),xh,Sh,bg,dg(bg,700,.02),xg,Tg,Cg,Eg,pg,dg(pg,900,.012,1.8),gg,dg(gg,260,.018),_g,vg,yg,dg(yg,600,.013),e_,i_,a_,dg(a_,400,.012),d_,dg(d_,700,.018),f_,c_,_h,Sg,yh,mg,hg,o_]},eyes:{bone:`head`,...Eu(vp,hp,[1.2,.08,.85]),r:.0212,span:.47,skin:[1.95,-.46,1.57,-.14,.3,.3,.24],lash:.7,iris:5387017,pupilSize:.4,full:.86,glow:0,round:1.16,glint:.28,far:0,slant:.05,sky:.16,lid:1182471,out:-.0085},coat:{youth:[rm,.5],rim:.35,form:.65,edge:.45,hair:.25,pelt:bd({fine:!0,warm:.9,soft:.8,card:[9,3,.35,.76],hair:[2.6,900,.013],lock:[1.2,260,.03],wave:.02,relief:[2e-4,0],deep:[.74,.65,.54],tip:[1.12,1.13,1.16]})},yaw:0,turn:9.5,animate:e=>new mp(e,{crown:[.17,.478],w:.405,h:.345,thick:.06,crouch:.0892,head:-.16,shift:6,...wu(vp,hp)},.58,0,{pupil:.48,above:.75,below:.9,thin:.9},.012,[0,0,.3])}},v_={rows:[[-.1,.12,-.22,.14],[.03,.2,-.34,.235],[.15,.24,-.39,.275],[.28,.245,-.4,.285],[.38,.225,-.385,.27],[.46,.18,-.355,.24],[.52,.13,-.325,.205],[.57,.075,-.3,.18],[.62,.03,-.265,.16]],muzzle:[[.42,.085,-.31,.2],[.544,.06,-.305,.205],[.644,.03,-.3,.205],[.736,0,-.275,.195],[.803,-.025,-.24,.188],[.841,-.045,-.205,.165],[.862,-.08,-.18,.128]],lip:[[.51,-.35],[.577,-.342],[.644,-.32],[.703,-.303],[.761,-.275],[.82,-.238],[.887,-.226]],nose:[[.84,-.095],[.052,.074,.106]],eye:[.475,.11,.185],brows:.6,flews:.8},y_=.41,b_=Tu(v_),x_=new xu([.325,1.135],-.1,y_,b_),S_=x_.p(.08,.15,.36),C_=wf(v_),w_=ip(v_),[T_,E_,e1]=v_.eye,[[,t1],[,n1,r1]]=v_.nose,i1={body:[-.02,.73],hips:[-.2,.8],chest:[.1,.79],neck:[.215,.9],head:x_.at,jaw:x_.p2(.45,-.22),tongue:ad(x_),fore:[[.24,.68],[.155,.47],[.17,.185],[.19,.05]],foreZ:.1,hind:[[-.28,.73],[-.165,.48],[-.365,.25],[-.345,.05]],hindZ:.098,tail:[[-.38,.875],[-.432,.938],[-.478,.992],[-.518,1.036],[-.55,1.07]],ear:S_,earTip:[S_[0]+.01,S_[1]-.26*y_,S_[2]+.07*y_]},a1=.968,o1=x_.p(.43,.19,.17),s1=e=>x_.uvw(e.x,e.y,e.z),c1=rp([[.5,.06],[.512,.02],[.527,-.05],[.542,-.1],[.556,-.127],[.578,-.141],[.614,-.156],[.656,-.165],[.691,-.163],[.747,-.153],[.793,-.14],[.843,-.115],[.877,-.04],[.892,.07]]),l1=rp([[.5,.06],[.525,.048],[.546,.032],[.579,.016],[.614,.01],[.66,.011],[.708,.013],[.76,.008],[.808,.006],[.85,.02],[.875,.06],[.892,.1]]);function u1(e){let t=e.y-.9*Math.abs(e.z),n=e.noise(20,20,20,4);return G(-.01,.01,e.x-c1(t)+.004*n)*G(.016,-.016,e.x-l1(t)+.022*n)*G(.895,.88,t)*G(-.9,-.6,e.ny)}let d1=e=>e.z<0&&e.x>0&&e.tag!==`leg`?G(1.5,.4,Math.hypot((e.x-.082-.24*(e.y-.7)+.01*e.noise(30,30,30,2))/.019,(e.y-.7)/.065)):0,f1=e=>e.tag===`trunk`?G(.6,.86,e.y-.3*Math.abs(e.z)):0;function p1(e){if(e.tag===`tail`)return G(1.028,a1,e.y)*G(.66,.45,e.nx);if(e.tag===`head`||e.tag===`crown`||e.tag===`jaw`||e.tag===`ear`)return 1;let t=Math.hypot(e.x-x_.at[0],e.y-x_.at[1]),n=e.noise(26,26,26,1);return Math.max(e.tag===`trunk`||e.tag===`neck`?u1(e):0,G(-.25,.25,(.21-t)/.16+.55*n))}let m1=e=>Math.max(p1(e),G(-.1,-.35,e.nx)*G(1.005,1.035,e.y+.025*e.noise(40,40,40,1))*G(.11,.08,Math.abs(e.z))*+(e.tag===`neck`||e.tag===`trunk`)),h1=e=>{let t=e.y-.9*Math.abs(e.z),n=e.x-l1(t);return e.tag===`trunk`||e.tag===`neck`?G(-.02,0,n)*G(.1,.06,n)*G(.56,.64,t):0},g1=e=>e.tag===`tail`?0:(.24+.36*G(-.14,-.24,e.x)+.4*G(.1,-.8,e.nx)*G(-.2,-.3,e.x)*G(.25,.5,e.y))*(1-h1(e)),_1=e=>e.blob([.42,.95,0],[.09,.08,.1],.06),v1=e=>.66*G(.82,.5,e.y),y1=e=>e.tag===`trunk`||e.tag===`neck`?Math.max(G(.66,.88,e.y)*G(.24,.36,e.x),G(.82,.98,e.y)*G(.1,.26,e.x)):0,b1=e=>{let t=e.y,n=e.noise(34,34,34,7);e.y=t+.012;let r=e.noise(34,34,34,7);return e.y=t,G(-.15,.75,.9*(r-n)-.5*n)};function x1(e){let t=v1(e);if(e.tag!==`nose`&&e.tag!==`tooth`&&e.tag!==`tongue`){let t=5*e.noise(22,22,22,2);cd(e,Math.cos(t),Math.sin(t),e.noise(22,22,22,5))}if(e.set(0xf4f2ef,.66,.1).mix(0xb3afab,t,.42).mix(9407886,.7*b1(e),.36).mix(0xc9b791,.6*_1(e),.5).shade(1-.4*y1(e)).mix(4868684,.85*d1(e),.08).mix(1842205,Math.max(m1(e),.3*g1(e)),.014).mix(5131856,.7*m1(e)*f1(e),.07),e.tag===`head`||e.tag===`jaw`||e.tag===`crown`){let[t,n]=s1(e);e.set(657932,.01,.12).mix(4537652,.8*G(.52,.68,t)*(1-f0(t,n,s1(e)[2],.012)),.05)}if(e.tag===`ear`&&e.set(328966,.008,.15),e.tag===`head`){let[t,n,r]=s1(e);e.mix(4865585,.8*m0(t,n,r),.06).mix(328451,G(.95,.75,Math.hypot((n-t1)/n1,r/r1))*G(.745,.795,t),.01)}if(od(e,x_,e.tag===`nose`?v_:C_,{lips:854538,lipTone:.012,nose:1841691,noseTone:.014}),e.tag===`nose`&&(Ef(e,x_,v_),e.shade(1-.65*G(t1+.02,t1-.03,s1(e)[1]))),e.tag===`jaw`&&e.mix(3811351,G(-.002,.006,ov(e)),.04),e.tag===`tongue`){let[t]=s1(e);if(e.mix(8794172,.9,.12).mix(3935505,.96*G(.9,.77,t),.012,.1).shade(1-.62*G(.0045,.001,Math.abs(e.z))),e.ny>.2){e.nx=.25+.9*G(.88,.95,t),e.ny=1,e.nz=e.z*14-Math.sign(e.z)*.5*G(.016,.003,Math.abs(e.z));let n=Math.hypot(e.nx,e.ny,e.nz);e.nx/=n,e.ny/=n,e.nz/=n}}}let S1=(e,t,n,r,i=.006)=>(e.r>1.8*e.b||(e.r+=(t-e.r)*n,e.g+=(t-e.g)*n,e.b+=(t+i-e.b)*n,e.tone+=(r-e.tone)*n),e),C1={count:10500,width:.105,lift:.15,droop:0,mess:2.4,relief:.5,bend:{joints:5,turn:5,flat:.9,rise:!0,sides:1,roll:.4,blunt:1,deep:.18,spread:.006,far:1.3,card:!0,tint:(e,t,n)=>{e.r>.2?e.shade(.94+.08*Math.sin(Math.PI*t)+.08*(n-.5)):S1(e,.36,.7*n*Math.sin(Math.PI*Math.min(1,t*1.1)),.1)}},paint:function(e){let t=m1(e),n=v1(e),r=e.noise(55,55,55,7),i=1.18-.38*n-(.3+.3*n)*b1(e)-.08*G(-.4,.6,e.noise(13,13,13,8));cd(e.set(0xffffff,.86,.15),0,-1,0).shade(i+(1.18-i)*h1(e)),e.tone=.6+.28*e.r,e.r-=.0035,e.mix(0xdccaa4,.85*_1(e),.7).mix(r>.1?9144971:6250337,.85*d1(e),.16).shade(1-.4*y1(e)).mix(2894893,t>(e.tag===`tail`?.4:.82)+.15*r?1:t*.3,.026,.25)},lay:()=>[-.2,-.6,0],len:e=>e.tag===`head`||e.tag===`crown`||e.tag===`nose`||e.y<.012||e.tag===`tail`&&e.y>a1?0:e.tag===`paw`||e.tag===`toe`?.032:p1(e)>.72?0:e.tag===`tail`?.03:.041-.018*G(0,.3,p1(e))-(e.tag===`neck`?.01:0)},w1={count:7600,within:[[-.53,.58,-.18],[.4,1.17,.18]],width:.11,lift:.15,droop:0,mess:2.4,relief:.5,bend:{joints:5,turn:5,flat:.9,rise:!0,sides:1,roll:.35,blunt:1,deep:.5,spread:.009,far:1.3,card:!0,tint:(e,t,n)=>{S1(e,e.tag===`neck`?.12:e.tag===`tail`?.05:.09+.3*f1(e),(.12+.8*n**2)*Math.sin(Math.PI*Math.min(1,.1+t)),.08)}},paint:e=>cd(e.set(2171170,.018,.3).mix(6842475,.85*f1(e),.1),0,-1,0),lay:e=>Sf(e,[-.5,-.8,0],.9,24),len:e=>(e.tag===`trunk`||e.tag===`neck`||e.tag===`tail`||e.tag===`leg`)&&p1(e)>.55?.02+.022*G(.55,.98,p1(e)):0},T1=e=>(e.tag===`trunk`||e.tag===`neck`||e.tag===`leg`)&&p1(e)<.4&&e.noise(170,170,170,1)>.52-.65*g1(e),E1=e=>e.mix(5000270,G(.1,.5,e.noise(210,210,210,5))*G(.55,.95,g1(e)),.2),e0={...C1,count:3e3,len:e=>T1(e)?.038:0,paint:e=>cd(E1(e.set(8157817,.32,.2).mix(0xaba9a6,G(-.5,.4,e.noise(210,210,210,3)),.45)),0,-1,0),bend:{...C1.bend,far:-1}},t0={count:3800,width:.45,lift:.4,droop:0,mess:1.6,relief:.4,bend:{joints:4,turn:1.6,flat:.8,rise:!0,sides:1,roll:.5,blunt:1,deep:.1,far:4,card:!0},lay:()=>[-.2,-.6,0],len:e=>T1(e)?.017:0,paint:e=>cd(E1(e.set(8486782,.34,.2).mix(0xa19f9c,G(-.1,.6,e.noise(210,210,210,3)),.44)),0,-1,0)},n0=(e,t,n,r=.45,i=.3)=>(a,o,s)=>{S1(a,e,n*(.25+.75*s)*G(i,.03,Math.abs(o-r)),t)},r0={joints:9,turn:.4,end:.6,flat:.8,wave:.6,waves:1,sides:1,roll:.3,blunt:.9,deep:.5,spread:.004,card:!0},i0=e=>b_[1]-.338-s1(e)[1],a0=(e,t)=>{let[n,r,i]=s1(e),a=Math.hypot(n-T_,r-E_,Math.abs(i)-e1+.01)*y_;return a<.02?0:n>T_-.2&&Math.abs(Math.abs(i)-e1)<.13?Math.min(t,.008+(a-.02)*(r>E_?.8:1.1)):t},o0=(e,t,n)=>Math.max(.9*G(.644,.795,e)*G(-.1,-.18,t)*(1-.6*G(.03,.01,Math.abs(n))),.85*G(.1,.03,t-w_(e))*G(.42,.594,e)),s0=(e,t)=>(.14+.86*G(.02,-.13,t))*Math.max(G(.519,.745,e),.1*G(.2,.4,e)),c0=(e,t)=>Math.max(s0(e,t),1.1*G(.04,-.09,t)*G(.3,.703,e)),l0=(e,t,n)=>(.25+.75*G(-.12,.16,e))*G(.12,.27,t+.16*G(.12,.34,Math.abs(n)))*(1-.6*G(.28,.4,Math.abs(n))),u0=e=>(.1+.9*G(-.35,.12,e.noise(36,36,36,6)))*(.08+.92*G(-.05,.09,e.noise(19,19,19,9))),d0=(e,t)=>G(.493,.611,e)*G(.2,.1,Math.abs(t)),f0=(e,t,n,r)=>G(.745,.795,e)*G(r*1.4,r*.8,Math.abs(n))*G(t1,t1-.05,t),p0=e=>G(.7,.1,np(v_,...s1(e))),m0=(e,t,n)=>G(.745,.795,e)*G(.09,.12,Math.abs(n))*G(-.24,-.19,t)*G(0,-.06,t),h0=e=>e.blob([o1[0]-.004,o1[1]+.006,o1[2]],[.017,.02,.013],.008),g0=[36,36,36],_0=[24,24,58],v0=[58,20,24],y0=[50,16,58],b0=[50,14,50],x0=[48,10,24],S0=(e,t,n,r=.75)=>(cd(e.set(t,n,.3),0,-1,0).band=7+r,e),C0=(e,t,n)=>({...e,count:t,width:n,lift:(e.lift??.3)*1.2,mess:(e.mess??0)+.12,bend:{...e.bend,roll:.6,far:-1}}),w0={count:2300,within:Cf(x_,-.45,-.32,.62,.6,.6),width:.12,lift:.4,droop:0,mess:.06,relief:.75,bend:{...r0,joints:10,turn:4.2,end:0,flat:.55,rise:!0,wave:.2,sync:18,hug:.5,deep:.85,roll:.3,far:1.25,tint:(e,t,n)=>{let[r,i,a]=s1(e);S1(e,.32+.08*n,l0(r,i,a)*(.08+.92*ep(e,g0))*(.6+.4*u0(e))*(.5+.5*n)*G(.12,.42,t)*G(.95,.5,t),.13,.007)}},paint:e=>S0(e,1184017,.012),lay:e=>{let[t,,n]=s1(e);return tp(e,Sf(e,[(t+.05)*1.5,-.4,n*2.2],1.5,17),.7,g0)},len:e=>{if(e.tag!==`crown`)return 0;let[t,n,r]=s1(e);return a0(e,.055*(1-.3*G(-.02,-.2,t))*G(-.12,.06,n)*(1-.2*G(.22,.38,Math.abs(r)))*G(.5,.4,t))}},T0={count:800,within:Cf(x_,.12,.08,.66,.6,.5),width:.085,lift:.75,droop:.01,mess:.1,relief:.7,bend:{...r0,joints:12,turn:1,end:1.4,flat:.45,wave:1.1,waves:1.5,sync:16,hug:.8,deep:.8,far:1.25,tint:(e,t,n)=>{let[r,i,a]=s1(e);S1(e,.32+.08*n,l0(r,i,a)*(.5+.5*n)*(.12+.85*ep(e,_0))*G(0,.25,t)*G(1.05,.6,t),.13,.007)}},paint:e=>S0(e,1118224,.012),lay:e=>{let[,,t]=s1(e);return tp(e,Sf(e,[.7,-.8,Math.sign(t+.06*e.noise(40,40,40,3))*(.3+t*t*5)],.25,14),.5,_0)},len:e=>{if(e.tag!==`crown`)return 0;let[t,n]=s1(e);return a0(e,.076*G(.16,.3,t)*G(.14,.24,n)*(1-e.blob([o1[0],o1[1]+.01,o1[2]],.02,.012)))}},E0={...T0,count:300,within:[o1,o1].map((e,t)=>e.map(e=>e+(t?.022:-.022))),width:.07,lift:.6,mess:.3,lay:()=>[.3,.1,.5],len:e=>h0(e)>.35?.036:0,paint:e=>cd(e.set(2893344,.06,.3),0,-1,0),bend:{...r0,joints:10,turn:1.2,end:1.2,wave:.9,waves:1.2,hug:.5,spread:.003,tint:(e,t,n)=>{e.mix(n>.5?9075301:6181187,(.3+.7*n)*Math.sin(Math.PI*Math.min(1,.12+t*.95)),.2)}}},ev=(e,t,n)=>(r,i,a)=>{S1(r,e,n*(.4+.6*a)*G(-.2,1,r.v)*G(0,.2,i),t)},tv={count:1200,within:Cf(x_,-.6,-.34,.6,.5,.6),width:.08,lift:.18,droop:.02,mess:.08,relief:.7,bend:{...r0,joints:10,wave:.9,crimp:.05,sync:28,hug:1.15,deep:.6,far:1.25,tint:(e,t,n)=>{let[r,i]=s1(e),a=G(-.12,.2,i)*G(-.4,-.1,r);S1(e,.07+.22*a*n,(.25+.75*n)*G(0,.25,t)*G(1.1,.6,t)*(.3+.7*G(-.5,.9,e.v)),.03+.05*a,.006)}},paint:e=>S0(e,657931,.009),lay:e=>tp(e,Sf(e,[-.2,-1,.4*Math.sign(e.z)],.2,14),.4,x0),len:e=>{if(e.tag!==`crown`)return 0;let[t,n,r]=s1(e);return a0(e,.08*G(.2,.3,Math.abs(r))*G(.24,.1,n))}},nv={count:2200,within:Cf(x_,.2,-.5,.92,.3,.4),width:.085,lift:.34,droop:.02,mess:.08,relief:.6,bend:{...r0,joints:14,turn:.3,end:.4,wave:1.1,crimp:.044,sync:14,hug:.92,spread:.003,far:1.25,tint:(e,t,n)=>{let[r,i,a]=s1(e),o=o0(r,i,a);S1(e,.28+.27*n,(1-.55*o)*Math.max(.14*n,c0(r,i),d0(r,a))*(.5+.5*n)*(.2+.8*ep(e,v0))*G(0,.22,t)*(.4+.6*G(-.6,.8,e.v)),.16,.003).mix(n>.6?0xa08a6b:8217408,o*G(.05,.4,t)*(.3+.6*n),.16)}},paint:e=>{let[t,n,r]=s1(e);S0(e,1315602,.012).mix(5919306,.7*Math.max(s0(t,n),d0(t,r),.5*c0(t,n)),.05).mix(4864034,.7*o0(t,n,r),.05)},lay:e=>{let[t,n,r]=s1(e),i=G(.35,.85,e.ny),a=Math.sign(r+.1*e.noise(50,50,50,3)),o=G(.7,.8,t),s=p0(e);return tp(e,Sf(e,[(.75*i+.1*o*(1-i))*(1-s)-(1-Math.max(i,o))*.45,-1+.6*i,a*(.35+.6*i+s)],.15,14),.42,v0)},len:e=>{if(e.tag!==`head`)return 0;let[t,n,r]=s1(e),i=np(v_,t,n,r),a=(n-w_(t))*y_;return i<.1||e.ny>.85||e.ny<(t<.5?-.35:-.75)||t>.48&&a<.003||iv(e)>.5?0:a0(e,Math.min(.078-.026*G(.4,.9,e.ny),.012+i*.06,t>.48?.012+a*1.3:1))}},rv={...nv,count:700,within:Cf(x_,.46,-.14,.86,.2,.2),width:.13,lift:.34,mess:.12,bend:{...nv.bend,joints:10,turn:.6,end:.9,crimp:.036,hug:.3},lay:e=>{let[,,t]=s1(e);return tp(e,Sf(e,[.6,0,.7*Math.sign(t+.08*e.noise(50,50,50,3))],.35,24),.5,v0)},len:e=>{if(e.tag!==`head`)return 0;let[t,n,r]=s1(e),i=np(v_,t,n,r);return e.ny<.45||i<-.05?0:a0(e,Math.min(.042,.008+i*.03))}},iv=e=>f0(...s1(e),.006),av={count:900,within:Cf(x_,.66,-.34,.92,.02,.28),width:.1,lift:.6,droop:.12,mess:.09,relief:.6,bend:{...r0,joints:12,wave:1,crimp:.044,sync:14,end:.8,hug:.75,spread:.002,far:1.25,tint:(e,t,n)=>{e.mix(n<.3?7031851:n<.75?0xa57b42:0xb3a084,(.4+.6*n)*(.2+.8*ep(e,y0))*(.4+.6*G(-.6,.8,e.v))*G(0,.2,t),.12)}},paint:e=>S0(e,3351834,.03),lay:e=>{let[,,t]=s1(e),n=p0(e);return tp(e,Sf(e,[-.05-.3*n,-.9,(.35+.7*n)*Math.sign(t)+3*t],.15,14),.4,y0)},len:e=>{let[t,n,r]=s1(e),i=(n-w_(t))*y_;return e.tag===`head`&&t>.7&&n<t1+.9*n1&&iv(e)<.5&&np(v_,t,n,r)>.08&&i>.002?.018+.7*i*(1-.3*G(.02,.09,i)):0}},ov=e=>y_*(i0(e)-.012+.042*G(.644,.761,s1(e)[0])),sv={shell:1,count:2400,width:.1,lift:.4,droop:.06,mess:.12,relief:.6,bend:{...r0,wave:.9,crimp:.04,sync:34,turn:.8,end:2,spread:.003,far:1.25,tint:(e,t,n)=>{e.mix(n>.7?9664079:7163952,(.3+.7*n)*(.25+.75*ep(e,b0))*G(.05,.5,t),.11)}},paint:e=>S0(e,2168332,.025),lay:e=>tp(e,Sf(e,[.55+.4*e.nx,-1,.35*e.nz],.15,14),.4,b0),len:e=>e.ny<.5&&ov(e)>0?.058*G(-.88,-.62,e.ny):0},cv=(e,t,n)=>({shell:2,lift:.16,droop:.06,paint:e=>S0(e,394758,.008),lay:e=>tp(e,Sf(e,[.6*G(.1,.4,e.nx)*G(.8,.5,e.nx),-1,t*Math.sign(e.z)],.2,14),.4,x0),len:t=>{let r=t.nz*Math.sign(t.z);return r<e?0:n*G(S_[1]+.035,S_[1]-.005,t.y)*(.42+.58*G(.1,.7,r))*(.32+.68*G(S_[1]-.52*y_,S_[1]-.2*y_,t.y))*G(-.8,-.45,t.ny)*(1-.65*G(.1,.5,t.ny))}}),lv={...cv(-.3,.1,.11),count:2400,width:.05,mess:.05,relief:.7,bend:{...r0,blunt:.7,joints:12,wave:1,crimp:.062,turn:.2,end:.8,hug:.75,sync:14,far:1.25,tint:ev(.09,.048,.9)}},uv={...cv(.05,.1,.13),count:900,width:.036,mess:.04,relief:.8,bend:{...r0,blunt:.7,joints:14,wave:1.1,crimp:.062,turn:.2,end:.4,hug:.75,sync:14,far:1.25,tint:(e,t,n)=>{let r=G(S_[1]-.5*y_,S_[1]-.15*y_,e.y);S1(e,.12+.18*r*n,(.5+.5*n)*(.3+.7*ep(e,x0))*G(-.4,.9,e.v)*G(0,.2,t),.048)}}},dv={shell:2,count:1100,width:.13,lift:.15,droop:0,mess:.5,relief:.85,bend:{...r0,joints:8,turn:4.6,end:0,flat:.75,rise:!0,wave:0,hug:1,far:1.25,tint:n0(.035,.03,.7,.5)},paint:e=>S0(e,394758,.008),lay:e=>Sf(e,[0,-1,.2*Math.sign(e.z)],.8,26),len:e=>.04*Math.max(G(.45,.25,e.nz*Math.sign(e.z)),G(S_[1]-.5*y_,S_[1]-.6*y_,e.y))*G(S_[1]-.12*y_,S_[1]-.3*y_,e.y)},fv={count:1700,within:[[-.7,a1,-.14],[-.42,1.25,.14]],width:.05,lift:1.5,droop:.4,mess:.75,relief:.25,bend:{joints:7,turn:.7,end:.8,flat:.75,wave:.9,waves:1.2,far:1.6,sides:1,roll:.6,blunt:.85,deep:.25,card:!0,tint:(e,t,n)=>{e.mix(0xfdfcff,.4*t,.86).shade(.92+.12*n)}},paint:e=>cd(e.set(0xf6f3f3,.78,.2),0,1,0).mix(0xc0b8b4,.4*G(0,.7,e.noise(60)),.55),lay:e=>Sf(e,[-.35,.2,0],.5,30),len:e=>e.tag===`tail`?.112*(1-.65*G(1.028,.978,e.y))*(1-.75*G(-.3,.4,e.nx)*G(1.06,.99,e.y))*(1-.35*G(0,-.7,e.ny)):0},pv=H([[`tongue1`,0],[`tongue1`,1]],[[.5,-.3,.02,.055],[.68,-.28,.02,.072],[.8,-.268,.018,.084],[.88,-.264,.017,.089],[.925,-.268,.016,.085],[.955,-.279,.0145,.071],[.972,-.294,.0125,.051],[.98,-.308,.01,.028]].map(([e,t,n,r])=>{let[i,a,o]=x_.m(e,t,r),s=x_.p(i,a);return[s[0],s[1],n*y_,n*y_,o*y_]}),{tag:`tongue`,cap:[.5,.8]}),mv=()=>{let e=sd(x_,x1,{ears:rd(S_,y_,[[-.05,.01,.11,.11,.04,-.07],[.01,.01,.14,.15,.05,-.02],[.08,.005,.165,.19,.065,.015],[.23,0,.18,.24,.075,.03],[.41,-.01,.18,.275,.08,.01],[.57,-.02,.17,.255,.08,-.01],[.69,-.03,.12,.17,.065,-.02]]),body:[pu([[-.355,.82,.1,.075,.085],[-.29,.805,.145,.115,.118],[-.18,.79,.165,.125,.125],[-.05,.775,.18,.165,.138],[.08,.76,.2,.205,.148],[.19,.76,.21,.21,.143],[.27,.77,.18,.175,.125],[.315,.775,.14,.13,.105]],{cap:[.45,.5]}),...mu([[.1,.8,.18,.17,.125],[.19,.9,.15,.16,.12],[.27,1.01,.125,.14,.115],[.335,1.1,.09,.11,.1]],{cap:[1,.35]}),...ed(x_,v_).filter(e=>e.tag!==`nose`),x_.ell(`head`,[.15,.035,0],[.36,.285,.406],{k:.03,tag:`crown`}),x_.ell(`head`,[-.06,.02,0],[.2,.26,.3],{k:.05,tag:`crown`}),...gu(i1,.053,[.13,.06,.06],{bulk:.78}),..._u(i1,.055,.28,[.13,.06,.06]),yu(i1,[.056,.05,.05,.058,.044],{k:.05})]});return e[0].res=.018,e[0].fine=[...x_.fine(.0115),[1,0,.07,.012],[2,-.13,.13,.0145]],e[2].res=.0095,e[0].displace=(e,t,n)=>.011*hc(e*31+3,t*31,n*31)*G(.5,.35,x_.uvw(e,t,n)[0]*G(.95,1.05,t)),e[0].pad=.011,e[3].prims=[pv],e[3].res=.0052,e[3].fine=[[2,-.009,.009,.0025]],e[4]={res:.0022,paint:x1,prims:ap(x_,.6,.055,-.022)},e.push({res:.0034,paint:x1,prims:Tf(x_,v_,1)}),{bones:fu(i1),sculpt:{shells:e,fur:[C1,w1,e0,t0,{...t0,count:3e3},fv,tv,w0,C0(w0,500,.03),T0,C0(T0,260,.024),nv,C0(nv,1e3,.026),rv,C0(rv,300,.04),av,C0(av,700,.03),sv,C0(sv,700,.03),lv,uv,dv,E0]},eyes:{bone:`head`,...Eu(x_,v_,[1.15,.1,.95]),r:.0155,iris:1313800,pupilSize:.5,glow:.5,glint:.3,far:.3},coat:{gloss:1,rim:.3,form:1,edge:.6,hair:.2,pelt:bd({fine:!0,warm:.1,soft:.6,card:[15,3,.35,.8],hair:[2.6,560,.02],lock:[.6,230,.026],wave:.045,relief:[5e-4,.002],deep:[.68,.67,.67],tip:[1.5,1.5,1.52]})},yaw:0,turn:7.5,animate:e=>new mp(e,{crown:[.39,1.26],w:.98,h:.98,thick:.155,crouch:.255,head:-.06,shift:5,...wu(x_,v_)},.66,.3,void 0,.02,[-.12,.17])}},{min:hv,max:gv,abs:_v,hypot:vv}=Math,yv=(e,t,n=1)=>{let r=0;for(;r<e.length-2&&t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=hv(1,gv(0,(t-i[0])/(a[0]-i[0])));return i[n]+(a[n]-i[n])*o},bv=[.2,.46],xv=(e,t)=>{let n=e.length-1,r=0;for(;r<n-1&&t>e[r+1][0];)r++;return(r+(t-e[r][0])/(e[r+1][0]-e[r][0]))/n};function Sv(e,t){let n=t.cheeks??1,r=t.brows??1,[i,a,o]=t.eye,s=yv(t.rows,i-.06),c=t.zygoma??1;return[e.tube(`head`,t.rows,{tag:`head`,k:.035,box:t.dome??2.35,cap:[1,t.stop??.12],steps:8,axis:-.09}),e.tube(`head`,t.muzzle,{tag:`head`,k:.013,box:t.square??2.7,cap:[.5,.35],steps:8,axis:-.15}),e.tube([[`head`,0],[`head`,xv(t.throat,bv[0])],[`jaw`,xv(t.throat,bv[1])]],t.throat,{tag:`throat`,k:.04,box:2.3,grip:3,soft:.018,cap:[1,2]}),H([[`jaw`,0],[`head`,.5],[`neck2`,1]],t.dewlap.map(([t,n,r,i])=>{let a=e.p(t,n);return[a[0],a[1],r*e.L,r*e.L,i*e.L]}),{tag:`neck`,k:.05,soft:.03}),...W(e.ell(`head`,[.24,-.17,.165],[.21,.15*n,.115*n],{k:.05,tag:`head`}),e.ell(`head`,[.27,-.075,.2],[.19,.05*c,.06*c],{k:.04,tag:`head`,e:[0,.12,-.12]}),e.ell(`head`,[i-.045,hv(a+.118,s-.03),o*.68],[.09,.045*r,.066*r],{k:.03,tag:`head`,e:[.35,.3,0]}),e.ell(`head`,[i+.055,a-.005,o+.06-(t.socket??0)],[.1,.06,.06],{k:.042,sub:!0}),e.ell(`head`,[-.055,-.045,.2],[.21,.088,.076],{k:.04,tag:`head`,grip:5,soft:.015,e:[.7,0,.1]}),e.ell(`head`,[-.15,-.115,.215],[.07,.1,.07],{k:.045,tag:`head`,grip:5,soft:.015,e:[.35,0,.35]}),e.tube(`head`,t.pads,{tag:`lip`,k:.014,box:2.25,cap:[.7,.62],steps:7})),...t.furrow?[e.ell(`head`,[i+.115,yv(t.rows,i+.115)+.02,0],[.2,.028+.022*t.furrow,.078],{sub:!0,k:.06,e:[-.72,0,0]})]:[],...t.roof?[e.tube(`head`,t.roof,{sub:!0,k:.01,box:2.3,cap:[1,.5],axis:-.42})]:[]]}function Cv(e,t){let[[n,r],[i,a,o]]=t.nose,s={tag:`nose`,k:.008};return[sc(`head`,e.p(n-i*.32,r),e.r(i*.95,a*.82,o*.76),a*.45*e.L,{...s,e:e.e(-.2)}),e.ell(`head`,[n-i*.3,r-a*.58,0],[i*.85,a*.46,o*.42],{...s,e:[0,0,.1]}),...W(e.ell(`head`,[n-i*.3,r-a*.02,o*.58],[i*.98,a*.9,o*.42],{...s,e:[.12,0,-.1]})),e.ell(`head`,[n-i*1.15,r+a*.5,0],[i*1.1,a*.34,o*.62],{...s,e:[-.06,0,0]}),...W(e.ell(`head`,[n+i*.74,r-a*.16,o*.52],[i*.6,a*.42,o*.265],{k:.004,sub:!0,tag:`nose`,e:[.2,0,0]})),oc(`head`,e.p(n+i*.86,r-a*.05),e.p(n+i*.68,r-a*1.1),.004*e.L,.007*e.L,{k:.005,sub:!0,tag:`nose`})]}function wv(e,t,n,r,i=1){let a=t.chin,o=[...[.05,.17,.29].map(e=>[e,yv(t.throat,e)-.04,yv(t.throat,e,2)+.008,yv(t.throat,e,3)*.92]),...a],[s,c]=a[a.length-1],l=s-.05,u=yv(a,l,3)*.86,d=.3*i,f=t=>t.map(([t,n,r,i,a=0])=>{let o=e.p(t,n);return[o[0],o[1],r*e.L,r*e.L,i*e.L,a*e.L]}),p=[0,.25,.5,.72,.89,1].map(e=>[s+.064+.006*e-.02*e*e,c-.036-d*e,.026-.014*e*e,u*1.24*(.8+.2*hv(1,e/.35))*Math.sqrt(1-.95*e**1.6)]);return[{res:r*.95,paint:n,prims:[e.tube([[`head`,0],[`head`,xv(o,bv[0])],[`jaw`,xv(o,bv[1])]],o,{tag:`jaw`,box:2.4,cap:[.4,.6]}),e.tube(`jaw`,a.map(([e,t,,n],r)=>[e-.02,t+.06,t-(r?.055:.02),n*.8]),{sub:!0,k:.01,box:2.6})]},{res:r*.95,paint:n,prims:[H([[`tongue1`,0],[`tongue1`,.42],[`tongue2`,.55]],f([[.4,c-.02,.045,u],[.56,c-.032,.057,u*1.2],[s-.17,c-.032,.068,u*1.22],[s-.07,c-.014,.06,u*1.1],[s+.012,c+.004,.035,u*1.01],[s+.05,c-.014,.027,u*.99],...p]),{tag:`tongue`,cap:[.5,.8]}),H(`tongue1`,f([[.5,c+.034,.012,.014],[s-.17,c+.044,.014,.016],[s-.04,c+.048,.014,.016],[s+.05,c+.026,.013,.015],[s+.09,c-.03,.012,.014],[s+.094,c-.036-d*.5,.01,.012]]),{sub:!0,k:.008,tag:`tongue`})]},{res:hv(r*.5,.008*e.L),paint:n,prims:[...W(oc(`teeth`,e.p(l+.004,c-.03,u*.94),e.p(l+.012,c+.016,u*.98),.0105*e.L,.0042*e.L,{tag:`tooth`}),...[.0105,.0315,.052].map((t,n)=>e.ell(`teeth`,[s-.004-.009*n,c-.021,t],[.008,.0155+.0015*n,.0104],{k:.0012,tag:`tooth`})))]},{res:.0098*e.L,paint:n,prims:Cv(e,t)}]}let Tv=(e,t)=>{let[n,r]=t.chin[t.chin.length-1];return[e.p2(.46,r),e.p2(n-.012,r-.004)]},Ev=(e,t)=>{let[n,r]=t.chin[t.chin.length-1];return{mouth:e.p2(n-.045,r),brow:e.p2(t.eye[0]-.05,yv(t.rows,t.eye[0]-.05)),nose:e.p2(t.nose[0][0]+t.nose[1][0],t.nose[0][1])}};function ey(e,t){let[n,r]=e.fore,[i,a,o]=e.hind,s=vv(n[0]-r[0],n[1]-r[1]),c=e.foreZ,l=(e,r,i,a,o)=>[n[0]+e*s,n[1]+r*s,i*s,i*s,a*s,o*t-a*s];return W(H([[`ribs`,0],[`ribs`,.5],[`f1R`,.72],[`f2R`,1]],[l(-.6,1.08,.24,.15,.88),l(-.22,.6,.33,.2,.99),l(.15,.06,.3,.23,.98),l(-.16,-.42,.29,.2,.96),l(-.42,-.8,.2,.15,.94)],{tag:`trunk`,k:.04,soft:.03,cap:[.8,.8]}),H([[`ribs`,0],[`ribs`,1]],[l(-1.05,.95,.2,.2,1.42),l(-1,.1,.2,.2,1.48),l(-.9,-.6,.2,.2,1.48)],{sub:!0,k:.055}),U(`f2R`,[r[0]-.115*s,r[1]+.08*s,c+.05*s],[.13*s,.18*s,.135*s],{tag:`leg`,k:.025}),U(`belly`,[i[0]+.86*s,i[1]-.05*s,t*1.12],[.3*s,.4*s,.12*s],{sub:!0,k:.06}),U(`h3R`,[o[0]-.13*s,o[1]+.13*s,e.hindZ],[.085*s,.17*s,.095*s],{tag:`leg`,k:.02}))}function ty(e,t,n,r,i){let[a,o]=e.hind[0],s=n[0]-a,c=n[1]-o,l=vv(s,c),u=(e,t,n,i,u)=>[a+s*e,o+c*e,t*l,n*l,i*l,r*u-i*l],d=H(`thighR`,[u(-.42,.4,.36,.27,.66),u(0,.58,.47,.33,.84),u(.4,.55,.57,.34,.96),u(.76,.4,.53,.31,1),u(1,.25,.38,.25,.98)],{box:2.3,cap:[.6,.6]});return[...W({...d,tag:`ham`,d:(e,n,r)=>{let i=(e-a)/l,s=(n-o)/l,c=d.d(e,n,r),u=t.d(e,n,r)+.004-.42*l*G(.04,1,.35*i+.94*(.5-s))*G(-.6,.15,i),f=.09*l,p=gv(0,f-_v(c-u))/f;return gv(c,u)+p*p*f*.25}}),...vu(e,.001,0,i).filter((e,t)=>t%2)]}let ny=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i);function ry(e){let t=e.rim.length,n=(n,r)=>e.rim[(n+t)%t][r],r=[];for(let e=0;e<t;e++)for(let t=0;t<6;t++)r.push([0,1].map(r=>ny(n(e-1,r),n(e,r),n(e+1,r),n(e+2,r),t/6)));let i=[0,1].map(e=>hv(...r.map(t=>t[e]))-.08),a=[0,1].map(e=>(gv(...r.map(t=>t[e]))+.08-i[e])/72),o=/* @__PURE__ */ new Float32Array(15987);for(let t=0,n=0;t<=72;t++)for(let s=0;s<=72;s++,n+=3){let c=i[0]+s*a[0],l=i[1]+t*a[1],u=1e9,d=1;for(let e=0,t=r.length-1;e<r.length;t=e++){let[n,i]=r[e],a=r[t][0]-n,o=r[t][1]-i,s=c-n,f=l-i,p=hv(1,gv(0,(s*a+f*o)/(a*a+o*o)));u=hv(u,vv(s-a*p,f-o*p)),i>l!=r[t][1]>l&&c<a*f/o+n&&(d=-d)}let f=e.out(c,l),p=.004,m=(e.out(c+p,l)-f)/p,h=(e.out(c,l+p)-f)/p;o[n]=d*u,o[n+1]=f,o[n+2]=1/Math.sqrt(1+m*m+h*h)}return(e,t,n)=>{let r=hv(71.999999,gv(0,(e-i[0])/a[0])),s=hv(71.999999,gv(0,(t-i[1])/a[1])),c=r|0,l=s|0,u=r-c,d=s-l,f=(l*73+c)*3;for(let e=0;e<3;e++)n[e]=(o[f+e]*(1-u)+o[f+3+e]*u)*(1-d)+(o[f+219+e]*(1-u)+o[f+219+3+e]*u)*d}}function iy(e,t,n){let r=ry(n),i=[0,0,0],a=n.rim.map(e=>e[0]),o=n.rim.map(e=>e[1]),[s,c,l,u]=[hv(...a),gv(...a),hv(...o),gv(...o)],d=n.rim.map(([e,t])=>n.out(e,t)),f=n.root??l;return W(lc([[`head`,.08],[`earR`,.29],[`earR`,.42],[`earTipR`,.74]],[e[0]-(c+.05)*t,e[1]-(u+.05)*t,e[2]+(hv(...d)-.08)*t],[e[0]-(s-.05)*t,e[1]-(l-.05)*t,e[2]+(gv(...d)+.12)*t],(a,o,s)=>{r((e[0]-a)/t,(e[1]-o)/t,i);let c=i[0],l=n.thick*(.38+.14*G(0,.07,-c));return(vv(gv(c+l,0),((s-e[2])/t-i[1])*i[2])-l)*t*.85},{k:.01,tag:`ear`,along:(n,r)=>hv(1,gv(0,((e[1]-r)/t-f-.3*gv(0,(e[0]-n)/t))/(u-f)))}))}let ay=(e,t,n)=>[(t[0]-e.x)/n,(t[1]-e.y)/n];function oy(e,t,n,r){if(e.tag===`tooth`)return e.set(0xecdfcd,.4,.45).shade(.72),dd(e);if(e.tag===`tongue`){let i=r.tongue??.06,a=n.chin[n.chin.length-1][0],o=t.uvw(e.x,e.y,0)[0];return e.set(0xe28d9b,i,.36+.5*G(a-.03,a+.07,o)).shade(.62+.38*G(0,.028*t.L,_v(e.z))).mix(4989488,.92*G(a+.06,a-.2,o),Math.min(i,.05),.15),dd(e)}let[i,a,o]=t.uvw(e.x,e.y,e.z),s=_v(o),c=3937817,l=(t,n,r,i)=>{n=hv(1,gv(0,n)),e.mix(t,n,r,i);for(let t=0;t<3;t++)e.lie[t]*=1-n};if(e.tag===`nose`){let[[t,o],[c,l,u]]=n.nose,d=(a-o)/l,f=s/u,p=.32*G(.45,.95,f),m=G(.35,-.35,e.nx)+G(.2,.7,e.ny);e.set(r.nose,r.noseTone,1-(1-(r.wet??1))*hv(1,m)),r.noseTop!==void 0&&e.mix(r.noseTop,.75*G(.15,.8,d)*G(1,.5,f),r.noseTone*1.7);let h=vv((d+.16+p)/.43,(f-.54)/.35);return e.mix(r.noseTop??r.nose,.8*G(.35,0,_v(h-1.6))*G(-.1,-.4,d),r.noseTone*1.5).mix(197122,G(1.45,.9,h)*G(t-c*.3,t+c*.25,i),.002,-1).mix(525574,.85*G(.15,.05,_v(d+.14+1.5*p))*G(.62,.74,f)*G(1.02,.94,f),.006,.4).mix(525574,.8*G(.07,.02,f)*G(.1,-.2,d),.006),dd(e)}if(e.tag===`jaw`){let t=r.lower??.042,o=yv(n.chin,i),u=yv(n.chin,i,3),d=n.chin[n.chin.length-1][0];return e.shade(1-.34*G(d-.02,d-.16,i)*G(.35,.8,_v(e.nz))),l(r.lips,gv(G(o-t-.013,o-t+.012,a)*G(n.lip[0][0]-.12,n.lip[0][0]-.05,i),.85*G(o-(r.chin??.13),o-(r.chin??.13)*.4,a)*G(d-.05,d+.02,i)),r.lipTone,.6),l(c,G(.2,.7,e.ny)*G(u*.9,u*.76,s)*G(d+.03,d-.01,i),.012,.7),e}if(![`head`,`lip`,`throat`].includes(e.tag))return e;i>n.nose[0][0]-n.nose[1][0]&&l(197122,G(.95,.75,vv((a-n.nose[0][1])/n.nose[1][1],s/n.nose[1][2])),.002,-1);let[u,d,f]=n.eye,p=yv(n.lip,i),m=n.lip[0][0];if(e.tag===`throat`)return l(r.lips,gv(G(-.075,-.045,a-yv(n.chin,i)),G(.034,.012,_v(a-p))*G(m+.16,m+.08,i))*(n.thin?G(m-.01,m+.04,i):G(m-.06,m-.01,i)),r.lipTone,.6),l(c,gv(G(.2,.6,e.ny),G(.4,.8,e.nx))*G(m-.08,m-.02,i),.012,.3),e;if(a<-.14&&i>m-.06){let t=((n.thin??.013)+.007*G(m+.2,m+.1,i)+.037*gv((r.front??1)*G(.74,.9,i),(n.corner??.34)*(n.thin?.25+.75*G(.45,.8,_v(e.nz)):1)*G(m+.16,m+.07,i)))*hv(1,gv(0,(i-m+.05)/.11));l(r.lips,gv(G(t,t*.3,a-p),G(-.72,-.95,e.ny)*(1-.7*G(.74,.84,i))*(n.thin?.75:1))*G(m-.055,m-.03,i)*(1-.9*G(.2,.5,e.nx)*G(.86,.8,i)),r.lipTone,.55),l(c,G(-.75,-.95,e.ny)*G(yv(n.muzzle,i,3)*1.05,yv(n.muzzle,i,3)*.8,s)*G(m,m+.06,i),.012,.6),n.roof&&i>n.roof[0][0]&&l(1903373,G(.02,.35,-e.nz*Math.sign(o))*G(-.24,-.28,a),.008,.6)}let h=r.kohl??1,g=i-u-.018-.006*h,_=a-d-.008+(r.slant??.25)*g,v=vv(g/(.048+.012*h),_/((.03+.02*h)*(1-.3*_v(g)/.06))),y=gv(G(1.38,.72,v),.36*h*G(1.4,0,vv((g-.062)/.062,(_+.012)/.04)))*G(f*.35,f*.6,s)*G(-.05,-.012,g);return l(r.rim,y,r.rimTone??.014,.35),r.lid&&y>.02&&(e.age=-r.lid),e}function sy(e,t,n,r=n,i=.0046,a=6){let o=[],s=t.muzzle[t.muzzle.length-1][0],[[c,l],[u,d]]=t.nose,f=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};for(let[p,m]of[1,-1].entries())for(let h=0;h<a;h++)for(let g=0;g<8-(h===0?4:h===1||h===a-1?2:0);g++){let _=e=>f(g,h+9*p,e),v=s-.07-g*(.026+.0012*g)+h*.004-h%2*.012+(_(0)-.5)*.02,y=yv(t.muzzle,v)-.12,b=y+(yv(t.lip,v)+.055-y)*(h+.4)/a-g*.004+(_(1)-.5)*.02,x=hv(1,.09*g+.75*_(2)*_(2));v>c-1.4*u&&b>l-1.3*d||o.push({from:e.p(v,b,m*(t.roof?.1:0)),dir:[Math.cos(e.tilt)*.12,0,m],r:i*e.L*(.5+.55*_(3)),along:[-1.45,-.75,0],color:[16,8,0].reduce((e,t)=>e|Math.round((n[0]>>t&255)*(1-x)+(r[0]>>t&255)*x)<<t,0),tone:n[1]+(r[1]-n[1])*x})}return o}function cy(e,t,n=1){ly(e,t);let r=e.tag===`leg`?.36+.64*G(.24,.5,e.y):e.tag===`paw`||e.tag===`toe`?.36:e.tag===`head`||e.tag===`jaw`||e.tag===`lip`?.3+.7*n:1;for(let t=0;t<3;t++)e.lie[t]*=r;return e}function ly(e,t,n=1){let r=Math.sign(e.z);if(e.tag===`head`||e.tag===`jaw`||e.tag===`lip`||e.tag===`throat`){let[i,a]=t.uvw(e.x,e.y,e.z),o=G(.3,.8,_v(e.nz)),s=G(.25,.75,e.nx)*G(.7,.8,i);return cd(e,-1+.8*s,-.15+.4*(1-o)*G(.42,.56,i)-1.05*o*G(.12,-.32,a)-.75*s,(.35*G(.6,.3,i)+1.1*s)*r,n)}return e.tag===`ear`?cd(e,-.15,-1,.3*r,n):e.tag===`ham`?cd(e,-1,-.6-.5*G(0,1,-e.ny),0,n):e.tag===`leg`||e.tag===`paw`||e.tag===`toe`?cd(e,e.tag===`leg`?-.25:.5,-1,0,n):e.tag===`neck`?cd(e,-.75,-.85,0,n):e.tag===`tail`?cd(e,-.85,-.6,0,n):cd(e,-1,-.4,0,n)}function uy(e,t,n,r,i){let[[a,o],[s]]=e.nose,c=gv(0,a-s-n),l=.1*G(.12,.03,c)+.1*G(.045,.015,c);if(t===`jaw`){let t=yv(e.chin,n)-r;return .9*G(.42,.06,c)*G(.02,.05,t)*G(.2,.08,t)}if(t!==`head`&&t!==`lip`)return 0;let u=gv(0,r-yv(e.lip,n)-.02);return G(1,.1,hv(c/.17+.5*G(o-.12,o+.02,r-l),u/.14+c*1.7))*G(o+.075,o-.01,r-l-.2*gv(0,_v(i)-.1))*G(.002,.014,_v(i))}let dy=(e,t,n,r,i,a=2600)=>({count:a,width:.24,lift:.12,droop:.08,mess:.2,relief:.06,lay:e=>e.tag===`leg`?[-.35,-1,0]:e.tag===`tail`?[-.8,-.8,0]:[-1+.8*G(-.3,-.8,e.nx),-.35-.5*G(.2,-.6,e.ny)-G(-.3,-.8,e.nx),0],len:a=>{if(![`trunk`,`neck`,`leg`,`tail`,`head`].includes(a.tag))return 0;let o=G(t*.6,t,a.y),[s,c,l]=e.uvw(a.x,a.y,a.z);return a.tag===`head`?o*=G(.3,.05,s)*(1-G(.12,.2,_v(l))):a.tag===`neck`&&(o*=1-G(.12,.3,s)*G(-.95,-.7,c)),(n+(r-n)*i(a))*o}}),fy={rows:[[-.12,.09,-.23,.15],[-.02,.16,-.3,.258],[.1,.204,-.345,.322],[.22,.226,-.365,.34],[.33,.23,-.365,.325],[.43,.214,-.35,.288],[.51,.188,-.34,.24],[.57,.152,-.325,.203],[.618,.1,-.3,.172],[.65,.045,-.28,.15]],throat:[[.02,-.17,-.41,.21],[.14,-.2,-.44,.235],[.28,-.24,-.462,.225],[.43,-.288,-.466,.19],[.5,-.325,-.464,.174],[.6,-.375,-.46,.15]],muzzle:[[.44,.06,-.28,.185],[.57,.05,-.31,.17],[.685,.038,-.32,.16],[.79,.024,-.31,.15],[.87,.01,-.275,.14],[.915,-.002,-.235,.13],[.946,-.022,-.2,.115]],pads:[[.4,-.2,-.325,.05,.17],[.48,-.17,-.352,.066,.152],[.593,-.14,-.366,.08,.13],[.697,-.127,-.37,.087,.117],[.79,-.12,-.362,.091,.106],[.865,-.13,-.332,.082,.1],[.918,-.145,-.293,.07,.09],[.946,-.16,-.265,.055,.076]],roof:[[.63,-.35,-.5,.06],[.7,-.295,-.52,.095],[.79,-.265,-.52,.1],[.87,-.245,-.5,.085],[.905,-.235,-.48,.066]],dewlap:[[.43,-.37,.09,.13],[.36,-.49,.13,.17],[.27,-.66,.16,.2],[.16,-.86,.17,.2]],chin:[[.4,-.31,-.41,.125],[.535,-.265,-.436,.145],[.62,-.274,-.448,.148],[.7,-.279,-.452,.148],[.8,-.262,-.434,.135],[.878,-.234,-.392,.114]],lip:[[.4,-.325],[.48,-.352],[.593,-.366],[.697,-.37],[.79,-.362],[.865,-.332],[.918,-.292],[1,-.25]],nose:[[.978,-.076],[.06,.08,.125]],eye:[.468,-.02,.17],brows:.7,stop:.3,furrow:1},py=.33,my=new xu([.315,.79],-.13,py),hy=my.p(.08,.11,.21),gy={rim:[[.066,-.045],[.026,-.02],[.004,.04],[0,.16],[.004,.33],[.018,.44],[.046,.525],[.076,.549],[.11,.514],[.175,.413],[.243,.315],[.277,.21],[.264,.13],[.214,.065],[.158,.01],[.106,-.032]],thick:.034,root:-.09,out:(e,t)=>.235*(1-Math.exp(-(t+.028-.45*Math.max(0,e-.1))/.085))-.115*G(.18,0,e)*G(-.04,.12,t)-.075*G(.04,-.025,e-.075*Math.exp(-(t+.03)/.06))*G(.2,.06,t)+.15*Math.max(0,e-.05)*G(0,.3,t)+.045*G(.38,.54,t)+.01*Math.sin(e*32+t*6)*G(.1,.25,t)},_y=(e,t)=>[hy[0]-e*py,hy[1]-t*py,hy[2]+gy.out(e,t)*py],vy=(e,t)=>{let n=(e-.2)*.688+(t-.6)*.726,r=(t-.6)*.688-(e-.2)*.726;return(.206-.575*n)*Math.sqrt(Math.max(0,1-((r+.082-.409*n)/(.259-.57*n))**2))},yy={body:[-.03,.5],hips:[-.18,.54],chest:[.08,.54],neck:[.19,.6],head:my.at,jaw:my.p2(.2,-.2),tongue:Tv(my,fy),fore:[[.225,.45],[.155,.3],[.17,.112],[.187,.042]],foreZ:.105,hind:[[-.25,.48],[-.145,.3],[-.318,.16],[-.297,.042]],hindZ:.1,tail:[[-.37,.61],[-.45,.572],[-.52,.512],[-.578,.442],[-.632,.39]],ear:hy,earTip:[hy[0]-.1*py,hy[1]-.18*py,hy[2]+.09*py]},by=0xa4344a,xy=e=>({rows:4,width:.042,color:by,tone:.055,paint:e=>void fd(e,e.u*1.25,.021,.0035,0),...e}),Sy={at:[.03,.49,0],normal:[1,.1,0]},Cy=e=>({at:[.25,.59,0],normal:[.66,.75,-.2*e]}),wy=(e,t)=>({...e,from:t-.006,to:t+.006,width:.05,thick:.0145,rows:3,segments:2,color:789261,tone:.012,gloss:.6}),Ty=e=>{let[t,n,r]=my.uvw(e.x,e.y,e.z);return uy(fy,e.tag,t,n,r)};function Ey(e){if(e.set(855054,.011,.45),cy(e,my,.35),e.tag===`ear`){let[t,n]=ay(e,hy,py);e.near=.03*G(.04,.2,n)*G(0,.15,t),e.mix(1776415,.8*G(.8,.45,Math.abs(e.nz))*G(0,.08,n),.014)}let t=Ty(e);e.mark=t>.02?Math.min(.6,Math.max(.02,.1+.39*t+.09*e.noise(110,170,170))):0,e.mix(7172988,.22*t,.022),e.age=G(0,.08,t),oy(e,my,fy,{lips:723210,lipTone:.01,nose:394502,noseTone:.02,noseTop:1052691,rim:460295,rimTone:.008,chin:.05})}let e2=pu([[-.345,.55,.1,.09,.11],[-.275,.53,.172,.166,.156],[-.16,.5,.214,.22,.179],[-.03,.487,.212,.234,.194],[.09,.487,.228,.238,.196],[.19,.494,.238,.228,.178],[.265,.497,.2,.198,.16],[.315,.5,.15,.157,.134]],{cap:[.5,.5]}),t2=e=>Math.max(e.blob([.27,.6,0],[.13,.2,.2],.06),e.blob([-.36,.42,0],[.09,.14,.2],.05),e.tag===`tail`?.45:0,e.tag===`trunk`?.9*G(-.35,-.8,e.ny):0),n2=()=>({bones:fu(yy),sculpt:{shells:[{res:.0125,fine:[...my.fine(.0058),[1,0,.07,.009],[2,-.14,.14,.0085]],paint:Ey,prims:[e2,...mu([[.1,.51,.2,.2,.15],[.2,.6,.175,.195,.148],[.275,.685,.145,.165,.138],[.332,.755,.104,.12,.112]],{cap:[1,.35]}),...Sv(my,fy),...W(U(`head`,my.p(0,.062,.2),[.1*py,.074*py,.092*py],{tag:`head`,k:.016}),my.ell(`head`,[.03,-.13,.272],[.11,.17,.08],{tag:`head`,k:.008,grip:30,soft:.012})),...gu(yy,.046,[.135,.06,.058],{bulk:.95,taper:.6}),..._u(yy,.045,.32,[.127,.057,.054]),...ey(yy,.183),yu(yy,[.054,.051,.043,.031,.017])]},{res:.0045,paint:Ey,prims:iy(hy,py,gy),cast:1.3},{res:.0135,paint:Ey,prims:ty(yy,e2,[-.033,.489],.25,.045),cast:0,dim:0},...wv(my,fy,Ey,.0058,.75),{res:.0044,paint:e=>e.set(by,.08).mix(0xc8707c,.7*G(.0112,.0135,Math.abs(e.z)),.12),prims:[H(`ribs`,[[.034,.7,.0042,.0042,.0145],[.03,.733,.0042,.0042,.0145],[.05,.763,.0042,.0042,.0145],[.088,.773,.0042,.0042,.0145],[.123,.759,.0042,.0042,.0145],[.136,.71,.0042,.0042,.0145]],{box:4,steps:8,cap:[.2,.2]})]}],bands:[xy(Sy),xy({...Cy(1),from:-.255,to:.255,segments:40,thick:.01,rows:5}),xy({...Cy(-1),from:.245,to:.755,segments:40,thick:.01,rows:5}),xy({at:[.15,.5,0],normal:[0,0,1],from:.275,to:.34,segments:10,thick:.007}),xy({at:[.15,.5,0],normal:[0,0,1],from:.68,to:.955,segments:24,thick:.007}),...[.08,.42].map(e=>wy(Sy,e)),...[.875,.9].map(e=>wy(Cy(1),e)),...[.6,.625].map(e=>wy(Cy(-1),e))],fur:[dy(my,.26,.008,.027,t2),{shell:3,count:1500,width:.07,lift:.18,droop:.1,mess:.4,relief:.3,bend:{joints:2,turn:.4,flat:.4,sides:1,spread:.002},lay:()=>[-.5,-1,0],paint:e=>{e.set(0xb4bac2,.055,.4).shade(.5+.5*(.5+.5*e.noise(900,900,900,5))),e.age=1,e.mark=-.6},len:e=>{let[t,n]=my.uvw(e.x,e.y,e.z),r=yv(fy.chin,t)-n;return e.ny<.4&&t>.5?.0075*G(.02,.035,r)*G(.15,.09,r)*G(.5,.75,t):0}},{count:2600,within:[[my.p(.5,0,0)[0],my.p(.9,-.52,0)[1],-.1],[my.p(1.05,0,0)[0],my.p(.5,.06,0)[1],.1]],width:.035,lift:.22,droop:.12,mess:.55,relief:.35,bend:{joints:2,turn:.5,flat:.4,sides:1,spread:.0025},lay:()=>[-1,-.55,0],paint:e=>{e.set(0xb4bac2,.055,.4).shade(.5+.6*(.5+.5*e.noise(900,900,900,5))),e.age=1,e.mark=-.75},len:e=>.5+.5*e.noise(700,700,700)<.95*Ty(e)&&e.ny>-.75?.0085:0}]},eyes:{bone:`head`,...Eu(my,fy,[1.35,.1,1]),snug:!0,r:.055,span:.53,skin:[1.15,-.32,1.2,-.2,.14,.14],lash:.2,iris:3941392,pupilSize:.5,full:.9,glow:1,core:.62,halo:1.9,glint:.5,glass:1,far:.4,round:1.08,sky:.4,slant:-.12,wet:.4},coat:{rim:.4,form:.4,hair:.45,sheen:.8,gloss:1,pelt:bd({fine:!0,hair:[.4,1400,.0085],lock:[.14,85,.035],wave:.012,relief:[2e-4,8e-4],deep:[.5,.5,.5],tip:[1.5,1.54,1.64],mark:[0xaeb4bb,.05,[.5,.5,.52]]})},animate:e=>new vf(e,{shift:7,w:.92,h:.72,low:.42,crouch:.265,squash:.84,thick:.19,lieAfter:22,elbow:.05,ham:1.1,mate:-1,beside:[.2,.95],carry:.2,neckRun:-.32,meek:.5,swirl:.46,smile:.58,shut:.055,peep:.72,fangs:.4,tuck:.08,loll:.45,loft:.04,...Ev(my,fy),collar:{tip:_y(.075,.5),corner:_y(.255,.24),wide:vy}})}),r2={rows:[[-.12,.07,-.22,.13],[-.02,.13,-.29,.222],[.1,.175,-.33,.28],[.22,.198,-.35,.298],[.33,.2,-.35,.284],[.43,.186,-.34,.25],[.52,.155,-.33,.21],[.575,.12,-.32,.178],[.61,.078,-.3,.15],[.64,.028,-.28,.125]],throat:[[.02,-.17,-.4,.19],[.14,-.2,-.43,.21],[.28,-.24,-.45,.2],[.44,-.285,-.457,.162],[.57,-.3,-.462,.142],[.62,-.33,-.452,.128]],muzzle:[[.44,.045,-.37,.145],[.56,.038,-.375,.121],[.68,.028,-.37,.132],[.79,.016,-.36,.138],[.865,.006,-.34,.142],[.905,-.004,-.31,.139],[.935,-.025,-.27,.124]],pads:[[.44,-.23,-.41,.05,.152],[.53,-.17,-.46,.062,.13],[.61,-.145,-.503,.07,.112],[.69,-.133,-.5,.074,.1],[.78,-.12,-.46,.076,.09],[.855,-.13,-.415,.075,.085],[.903,-.155,-.378,.066,.077],[.932,-.185,-.345,.053,.066]],dewlap:[[.44,-.37,.085,.1],[.37,-.48,.12,.14],[.27,-.64,.145,.165],[.15,-.84,.15,.17]],roof:[[.66,-.36,-.55,.05],[.72,-.32,-.55,.085],[.79,-.31,-.52,.088],[.84,-.315,-.5,.072],[.87,-.325,-.48,.05]],chin:[[.42,-.35,-.44,.13],[.55,-.31,-.47,.132],[.7,-.3,-.457,.124],[.82,-.292,-.414,.112],[.9,-.284,-.364,.091]],lip:[[.6,-.5],[.65,-.505],[.71,-.494],[.78,-.46],[.87,-.415],[.925,-.378],[1,-.33]],nose:[[.95,-.082],[.068,.082,.124]],eye:[.455,-.045,.165],socket:.036,square:2.4,dome:2.12,brows:.75,furrow:1,corner:1.8,thin:.007},i2=.385,a2=new xu([.375,.955],-.1,i2),o2=a2.p(.085,.075,.19),s2=(e,t)=>Math.exp(-(((e-.105+.05*G(.3,.62,t))/.032)**2))+.5*Math.exp(-(((e-.235+.1*G(.15,.5,t))/.035)**2)),c2=(e,t)=>s2(e,t)*G(.07,.2,t)*G(.66,.5,t),l2={rim:[[.09,-.0354],[.0264,.0295],[0,.1416],[-.0096,.295],[-.0096,.472],[-.004,.6136],[.012,.697],[.05,.742],[.1,.728],[.152,.658],[.216,.5546],[.306,.4602],[.378,.3776],[.396,.3009],[.3576,.2006],[.282,.0944],[.21,.0118],[.15,-.026]],thick:.034,out:(e,t,n=e/1.2,r=t/1.18)=>-.14-.18*G(.2,.33,n)*G(.45,.2,r)-(.08*G(.1,.02,n)+.045*G(.21,.12,n)+.13*G(.09,.22,n))*G(.13+.05*G(.12,.26,n),.02+.03*G(.12,.26,n),r)+.15*G(-.07,.012,r)+.11*G(-.02,.13,r)+.045*G(.1,.32,r)-.045*G(.09,0,n)*G(.05,.2,r)+.46*Math.max(0,n-.06)*G(0,.2,r)+.03*(G(0,.045,n)*G(.04,.2,r)*G(.66,.5,r)-c2(n,r))},u2=(e,t)=>[o2[0]-e*i2,o2[1]-t*i2,o2[2]+l2.out(e,t)*i2],d2=(e,t)=>{let n=(e-.285)*.741+(t-.8)*.671,r=(t-.8)*.741-(e-.285)*.671;return .193*Math.sqrt(Math.max(0,1-((r+.015)/.2)**2))-.45*n-.02*G(.045,.065,Math.abs(n))},f2={body:[-.03,.62],hips:[-.21,.68],chest:[.1,.67],neck:[.24,.75],head:a2.at,jaw:a2.p2(.2,-.2),tongue:Tv(a2,r2),fore:[[.27,.56],[.185,.4],[.2,.155],[.22,.048]],foreZ:.105,hind:[[-.3,.62],[-.175,.4],[-.385,.21],[-.36,.048]],hindZ:.1,tail:[[-.425,.737],[-.515,.718],[-.6,.684],[-.678,.647],[-.75,.632]],ear:o2,earTip:[o2[0]-.12*i2,o2[1]-.2*i2,o2[2]+.09*i2],extra:[[`knot`,`nape`,[.171,.938,.02]],[`tipA1`,`knot`,[.156,.943,.03]],[`tipA2`,`tipA1`,[.081,.958,.045]],[`tipB1`,`knot`,[.161,.933,.03]],[`tipB2`,`tipB1`,[.101,.898,.06]],[`throat`,`ribs`,[.475,.59,0]],[`corner`,`throat`,[.458,.56,0]]]},p2=e=>.028+.098*(G(.105,-.05,Math.abs(e-.75))/.75)**1.2,m2=e=>G(.17,.06,Math.abs(e-.75)),h2=e=>G(.02,.07,e),g2=2574248,_2=Math.PI*2,v2=e=>{e.near=.008,e.mix(1848709,.55*G(.2,1,Math.sin(e.v*5.5+2.2*Math.sin(e.u*_2*2+.6)+Math.PI)),.07)},y2=0xeeeae2;function b2(e){let[t,n,r]=a2.uvw(e.x,e.y,e.z),i=e.noise(9,12,9),a=Math.abs(r),o=e.tag===`head`||e.tag===`lip`;if(e.set(y2,.54,.25).mix(0xdcc39c,(.45+.35*i)*G(.45,1,e.ny)*G(.6,.85,e.y)*(o?G(.5,.1,t):e.tag===`trunk`?G(.15,.06,e.x):e.tag===`neck`?G(.12,.24,e.x):1),.47).mix(0xe4d2b4,.5*e.blob([.24,.6,.13],[.09,.14,.08],.06),.5),cy(e,a2,.12),e.tag===`trunk`||e.tag===`neck`){let t=G(.8,.46,e.y),n=e.x-.055+.02*G(0,.4,t)-.045*G(.45,1,t)+.014*i+.026*(e.noise(24,70,24,3)-.1),r=(n<0?.08+.07*G(.3,0,t):.06)-.035*t;e.mix(0xd9b286,(.5+.18*G(0,.25,t)-.48*G(.3,1,t))*G(1.6,.1,Math.abs(n)/r),.47)}if(e.tag===`ear`){let[t,n]=ay(e,o2,i2).map((e,t)=>e/(t?1.18:1.2)),r=e.noise(40,14,40),a=G(.8,.45,Math.abs(e.nz))*G(0,.08,n),o=G(.2,.06,n-.5*Math.max(0,t-.13)+.05*r);e.set(0xd8bd99,.35,.2).mix(0xa07c55,Math.min(.85,.12+.24*G(.12,.42,n+.5*t)+.68*c2(t+.012*r,n)+.14*r),.2).mix(0xf6ebd8,Math.max(.6*a*G(.1,.2,n),.34*G(.075,.03,t+.02*r)*G(.02,.15,n)),.55).mix(y2,o*(1-.45*s2(t,n)),.52).mix(0xdcc39c,o*(.55+.3*i)*G(-.1,.7,e.ny)*(1-.5*G(.12,.24,t)),.47),e.near=.06*G(.06,.2,n)}else e.tag===`tail`&&e.mix(0xc49c6c,.85*G(-.675,-.74,e.x),.3);let s=G(.86,.93,t)*G(-.03,-.1,n)*G(.175,.055,a+.34*Math.max(0,-.17-n)+.022*e.noise(150,60,150)),c=.55*G(1.32,1.02,Math.hypot((n+.085)/.09,a/.122,Math.min(0,t-.9)/.07));o&&(e.mix(0xcda26a,(.6+.3*e.noise(30))*G(.15,.01,a)*G(.12,.36,t)*G(.68,.52,t),.47).mix(8221290,Math.max(c,.9*G(0,.6,s)),.2).mix(5721930,.9*G(.4,1,s),.12).mix(2761504,.75*G(.5,1,s)*G(-.27,-.14,n),.08),e.mark=.26*G(.1,.8,s)),oy(e,a2,r2,{lips:1511438,lipTone:.03,nose:3154203,noseTone:.028,noseTop:4469290,wet:.6,rim:1708558,lid:.8,chin:.26,kohl:0,slant:-.2,front:.15,tongue:.17,lower:.08})}let x2=pu([[-.405,.675,.108,.085,.1],[-.33,.655,.186,.15,.145],[-.2,.64,.212,.168,.152],[-.05,.617,.226,.2,.166],[.1,.6,.244,.228,.176],[.22,.605,.252,.225,.168],[.31,.615,.215,.19,.152],[.36,.62,.165,.15,.13]],{cap:[.45,.5]}),S2=e=>Math.max(e.blob([.32,.76,0],[.13,.22,.2],.06),e.blob([-.43,.55,0],[.08,.15,.2],.05),e.tag===`tail`?.5:0,.4*G(-.3,-.8,e.ny)),C2=()=>({bones:fu(f2),sculpt:{shells:[{res:.0125,fine:[...a2.fine(.0064),[1,0,.07,.009],[2,-.14,.14,.009]],paint:b2,prims:[x2,...mu([[.13,.64,.21,.2,.15],[.235,.745,.182,.195,.146],[.325,.845,.154,.172,.146],[.39,.92,.106,.13,.12]],{cap:[1,.35]}),...Sv(a2,r2),...W(a2.ell(`head`,[.035,-.12,.245],[.11,.15,.08],{tag:`head`,k:.008,grip:30,soft:.008})),...gu(f2,.045,[.145,.062,.06],{taper:.6}),..._u(f2,.044,.335,[.135,.058,.055]),...ey(f2,.17),yu(f2,[.062,.06,.052,.034])]},{res:.0047,paint:b2,prims:iy(o2,i2,l2),cast:.4},{res:.0135,paint:b2,prims:ty(f2,x2,[-.041,.585],.243,.044),cast:0,dim:0},...wv(a2,r2,b2,.0064,.62),{res:.0045,paint:e=>e.set(g2,.12).mix(1848709,.6*G(.1,.9,Math.sin(e.z*330+e.x*260)),.07),prims:[U(`knot`,[.17,.937,.024],[.021,.015,.024],{e:[0,0,.7]}),U(`knot`,[.163,.942,.025],[.013,.022,.012],{e:[.35,0,.7],k:.003})]}],bands:[{at:[.285,.8,0],normal:[.74,.67,0],width:e=>.05-.017*Math.sin(e*_2),thick:.009,rows:7,segments:64,color:g2,tone:.12,paint:v2,calm:4,grip:(e,t)=>[[`throat`,Math.abs(t)<1?m2(e):0]],fold:(e,t)=>.012+.004*Math.sin(t*5.5+2.2*Math.sin(e*_2*2+.6))-.008*t*t+.006*G(.55,.75,e)*G(.95,.75,e)},{at:[.285,.8,0],normal:[.74,.67,0],from:.64,to:.86,width:p2,shift:e=>-p2(e)/2,grip:(e,t)=>{let n=h2(p2(e)*(1-t)/2);return[[`throat`,(1-n)*m2(e)],[`corner`,n]]},thick:.007,rows:6,segments:24,color:g2,tone:.1,paint:v2,fold:(e,t)=>.012*G(.4,-1,t)+.003*Math.sin(e*44)}],strips:[{bones:[[`tipA1`,0],[`tipA2`,.55]],pts:[[.163,.943,.026,.008],[.112,.96,.034,.02],[.05,.963,.044,.019],[-.02,.95,.05,.001]],color:g2,tone:.12,wave:.008},{bones:[[`tipB1`,0],[`tipB2`,.55]],pts:[[.163,.933,.03,.008],[.134,.912,.055,.017],[.11,.88,.078,.015],[.095,.838,.1,.001]],color:g2,tone:.12,wave:.008}],dots:sy(a2,r2,[4404783,.13],[0xa39179,.33]),fur:[dy(a2,.33,.008,.017,S2)]},eyes:{bone:`head`,...Eu(a2,r2,[1.15,.06,1]),snug:!0,pull:.7,r:.055,span:.52,skin:[1.15,-.55,1.42,-.09,.34,.32,.26],lash:.5,iris:2102539,pupilSize:.42,full:.78,glow:0,glint:.4,glass:1,far:.08,round:.95,sky:.4,slant:-.3,peak:.24},coat:{youth:[y2,.5],rim:.3,form:1,edge:.62,hair:.3,pelt:bd({hair:[.3,560,.018],lock:[.22,70,.045],wave:.016,relief:[2e-4,.0011],deep:[.74,.7,.645],tip:[1.08,1.08,1.08],warm:!0,soft:.3,mark:[1775896,.05,[.6,.6,.6]]})},animate:e=>new vf(e,{shift:7,w:1.08,h:.86,low:.64,crouch:.225,squash:.97,thick:.17,sniff:1,lieAfter:26,elbow:.05,ham:.92,mate:1,beside:[2.1,1.6],swirl:.34,smile:.05,peep:.72,fangs:.4,tuck:.13,loll:.45,loft:.04,...Ev(a2,r2),cloth:[`tipA1`,`tipA2`,`tipB1`,`tipB2`],scarf:[`throat`,`corner`],collar:{tip:u2(.045,.6),corner:u2(.29,.3),wide:d2}})}),X=(e,t,n=1)=>{let r=0;for(;r<e.length-2&&t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=Math.min(1,Math.max(0,(t-i[0])/(a[0]-i[0])));return i[n]+(a[n]-i[n])*o};function w2(e,t,n){let r=1e9,i=0,a=0;for(let o=1;o<e.length;o++){let s=e[o-1],c=e[o],l=c[0]-s[0],u=c[1]-s[1],d=l*l+u*u,f=Math.min(1,Math.max(0,((t-s[0])*l+(n-s[1])*u)/d)),p=t-s[0]-l*f,m=n-s[1]-u*f,h=p*p+m*m;if(h<r){r=h,a=o-1+f;let e=l*m<u*p?3:2;i=(e===2?1:-1)*Math.sqrt(h)/(s[e]+(c[e]-s[e])*f)}}return[i,a]}let T2=(e,t)=>{let n=t[e.tag];if(!n)return 0;let[r,i]=w2(n,e.x,e.y),a=n.length-1,o=Math.min(a-1,Math.floor(i)),s=e=>(n[o][e]??0)+((n[o+1][e]??0)-(n[o][e]??0))*(i-o),c=G(.018,.01,Math.abs(Math.abs(e.z)-s(5))-s(4)),l=n[0][4]<.015,u=n[a][4]<.015;if(!c&&i>0&&i<a)return 0;let d=i<=0?n[0]:i>=a?n[a]:void 0;return d&&d[4]<.015?1:r<-2?0:c*Math.max(G(.42,1.02,-r)*(l?1:G(.2,1.2,i))*(u?1:G(a-.2,a-1.2,i)),u?G(a-.7,a,i):0,l?G(.7,0,i):0)},E2=(e,t=.76)=>e.map((n,r)=>{let i=e[r?r-1:1],a=(!r||r===e.length-1)&&n[4]<.015,[o,s,c,l,u,d=0]=n.map((e,t)=>e+(i[t]-e)*(a?.85:0)),f=a?.6:1;return[o,s,c*.8*f,l*t*f,Math.max(.0065,u*.72*f),d]}),e4=(e,t=0)=>(n,r)=>{let[i,a]=w2(e,n,r),o=Math.min(e.length-2,Math.floor(a));return Math.abs(i)<1?(e[o][4]+(e[o+1][4]-e[o][4])*(a-o)+t)*Math.sqrt(1-i*i):0},t4=(e,t,n,r)=>H(t,n.map(([t,n,r,i,a,o])=>{let s=e.p(t,n);return[s[0],s[1],r*e.L,i*e.L,a*e.L,o*e.L]}),r);function n4(e,t){let n=t.cheeks??1,r=t.brows??1,[[i,a],[o,s,c]]=t.nose,[l,u,d]=t.eye,f=X(t.rows,l-.045),[p,m,,h]=t.roll[0];return[e.tube(`head`,t.rows,{tag:`head`,k:.035,box:t.dome??2.35,cap:[1,.3],steps:8}),e.tube(`head`,t.muzzle,{tag:`head`,k:.02,box:t.square??3,cap:[.5,.3],steps:8,axis:-.12}),e.tube([[`head`,t.crease?.47:.2],[`jaw`,t.crease?.89:.85]],[[.06,-.2,X(t.rows,.12,2)-.02,.2],[.24,-.24,X(t.rows,.28,2)-.045,.22],[.36,-.27,X(t.jaw,.42,2)-.03,X(t.jaw,.42,3)+.035],...t.crease?[[.47,.024,.014],[.56,.012,.007],[.64,.004,.002],[.72,-.02,-.02]].map(([e,n,r])=>[e,X(t.jaw,e)-.035,X(t.jaw,e,2)-n,X(t.jaw,e,3)+r]):[[.48,-.3,X(t.jaw,.48,2)-.008,X(t.jaw,.48,3)-.012],[.6,-.33,X(t.jaw,.6,2)+.025,.12]]],{tag:`throat`,k:.035,box:2.3}),...W(e.ell(`head`,[.34,-.2,t.rows[3][3]*.62],[.2,.18*n,.13*n],{k:.05,tag:`head`}),...r?[t.gaze?e.ell(`head`,[l-.05,Math.min(u+.115,f-.03)-.035*(1-r),d*.76],[.09,.042,.07],{k:.035,tag:`head`,e:[0,.25,0]}):e.ell(`head`,[l-.05,Math.min(u+.115,f-.03),d*.78],[.09,.042*r,.075*r],{k:.025,tag:`head`,e:[0,.25,0]})]:[],oc(`head`,e.p(...t.zygoma[0]),e.p(...t.zygoma[1]),t.zygoma[2]*e.L,t.zygoma[2]*e.L*1.25,{k:.04,tag:`head`}),...t.flews?[e.ell(`head`,[p+.14,m+.075,h-.05],[.16,.1,.05*t.flews],{k:.035,tag:`head`})]:[],t.gaze?e.ell(`head`,[l+Math.cos(t.gaze)*.06,u+.004,d+Math.sin(t.gaze)*.06],[.064,.044,.074],{k:.055,sub:!0,e:[0,-t.gaze,0]}):e.ell(`head`,[l+.035,u-.005,d+.055],[.08,.055,.055],{k:.022,sub:!0}),e.tube(`head`,t.roll.map(([e,t,n,r])=>[e,t+n*1.7,t-n,n*.95,r]),{tag:`lip`,k:.014,cap:[.8,.8]}),...t.crease?[t4(e,[[`head`,.05],[`jaw`,1.6]],[[p-.035,m+.06,.7,.012],[p-.045,m,1,.016],[p-.02,m-.06,1,.01],[p+.04,m-.1,.75,-.012]].map(([e,n,r,i])=>[e,n,r*t.crease,r*t.crease,r*t.crease,h+i]),{tag:`head`,k:.018})]:[e.tube([[`head`,0],[`jaw`,1]],[[p-.01,m+.02,m-.02,.018,h-.03],[p+.01,m-.01,m-.045,.018,h-.04],[p+.035,m-.03,m-.065,.014,h-.052]],{tag:`corner`,k:.008,soft:.012})]),...t.furrow?[e.ell(`head`,[l+.03-(t.parting??.3)/2,f+.015,0],[.03+(t.parting??.3)/2,.03+t.furrow,.024],{k:.035,sub:!0})]:[],U(`head`,e.p(i,a),e.r(o*1.1,s*1.08,c*1.08),{e:e.e(-.12),k:.006,tag:`nose`}),...W(e.ell(`head`,[i+o*.9,a-s*.22,Math.max(c*.58,.024+c*.28)],[o*.6,s*.38,c*.28],{k:.006,sub:!0,tag:`nose`}),e.ell(`head`,[i+o*.5,a-s*.02,c*1.02],[o*.6,s*.17,c*.3],{k:.006,sub:!0,tag:`nose`}))]}let r4=e=>e.nose[0][0]-e.nose[1][0]*1.25,i4=(e,t,n)=>((e.at[0]-t)*e.normal[0]+(e.at[1]-n)*e.normal[1])/Math.hypot(...e.normal),a4=(e,t,n,r,i=()=>1)=>Z(230,1,n,e=>[-.62,-.78,.15*e.nz],e=>{let n=i4(t,e.x,e.y);return Math.min(i(e),.085*G(0,.4,e.ny-.6*e.nx)*G(-.004,-.016,n)*G(-.11,-.07,n))},r,{edge:.2,hug:.5,wave:.4,deep:.05,sync:9},{width:.12,lift:.04,within:t3(e,[-.6,.3],[-.3,.4],.5)}),o4=(e,t)=>i4(e,t.x,t.y)<.008;function s4(e,t,n,r,i,a,o=[.06,.22]){let s=e=>lc(`body`,[-9,-9,-9],[9,9,9],e,{sub:!0,k:.002+2*(i.pad??0)}),c=r4(t),l=e.L,u=(t,n)=>(c-e.uvw(t,n,0)[0])*l,d=n.fore[3][1]/.054,f=(e,t)=>t-.085*d,p=i.displace,m=(e,t)=>G(1,.6,t/n.fore[1][1])*e*e/(3.6*n.fore[3][1]),h=(e,t,n,r,a)=>{let o=t*3,c=t*t*4;return{...i,res:n,open:g((t,n,r)=>o-e(t,n,r),n),pad:(i.pad??0)+.002,displace:(t,r,i)=>(p?.(t,r,i)??0)+m(n,r)+c*(.15-1.15*Math.min(1,Math.max(0,(e(t,r,i)/o-.45)/.55))),prims:[...i.prims,s((t,n,r)=>o-e(t,n,r))].filter(e=>e.min.every((e,t)=>e<a[t]+.17)&&e.max.every((e,t)=>e>r[t]-.17)).map(e=>{let t=(e,t)=>Math.min(a[t],Math.max(r[t],e));return{...e,min:e.min.map(t),max:e.max.map(t)}})}},g=(e,t)=>(n,r,a)=>Math.abs(e(n,r,a))<.012+t&&i.prims.some(e=>!e.sub&&n>e.min[0]&&n<e.max[0]&&r>e.min[1]&&r<e.max[1]&&a>e.min[2]&&a<e.max[2]&&e.d(n,r,a)<-.007*Math.min(1,d)),_=Math.max(X(t.rows,.28,3)*l,.45*l)+.03,v=Math.hypot(...r.normal),[y,b]=r.normal,x=.6*l+i.res*3,S=r.at[0]-x*b/v-.02,C=r.at[1]-x*y/v-.02,w=e.p(1.05,.1)[0],T=e.p(c,.1)[0],E=e.p(.2,.34)[1],D=n.fore[3][0],O=n.hind[3][0],k=Math.max(n.foreZ,n.hindZ)+.1*d,A=i.res*2.2,j=(e,t,n)=>Math.max(-i4(r,e,t),-f(e,t,n))/A;return[{...i,open:g((e,t,n)=>(1-j(e,t,n))*A,i.res),prims:[...i.prims,s((e,t,n)=>(1-j(e,t,n))*A)],displace:(e,t,n)=>(p?.(e,t,n)??0)+m(i.res,t)-.0016*Math.min(1,Math.max(0,(j(e,t,n)-.4)/.6))},h((e,t,n)=>Math.max(i4(r,e,t),-u(e,t,n)),i.res,a[0],[S,C,-_],[T+.05,E,_]),h(u,a[0],a[1],[T-.035,e.p(c,-.4)[1],-o[1]*l],[w,e.p(c,o[0])[1],o[1]*l]),h(f,i.res,a[2],[O-.1*d,-.01,-k],[D+.14*d,.14*d,k])]}function c4(e,t,n,r){let[i,a,o,s]=e.hind,c=e.hindZ,l=i[1]/.48,u=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],d=u(a,o,.55),f=[i[0]+(e.tail[0][0]-i[0])*.62,i[1]-(i[1]-a[1])*.1],p=u(o,a,.16),m=u(f,p,.6);return W(H(`hamR`,[[f[0]+.02*l,f[1]+.06*l,n*.16,n*.16,n*.16,c*.85],[f[0]+.012*l,f[1]-.01*l,n*.2,n*.2,n*.19,c*.88],[m[0]+.02*l,m[1],n*.12,n*.1,n*.1,c*.95],[p[0],p[1],t*.7,t*.85,t*.62,c]],{tag:`leg`,k:.05*l,soft:.03*l}),H([[`hips`,0],[`h1R`,.25],[`h2R`,.55],[`h2R`,.75],[`h3R`,.88],[`h3R`,1]],[[i[0],i[1]+.05*l,n*.41,n*.3,n*.2,c*.85],[i[0]+.012*l,i[1]-.05*l,n*.45,n*.34,n*.265,c*.9],[a[0]-n*.2,a[1]+.02*l,n*.33,n*.3,n*.225,c*.96],[d[0],d[1]+.006*l,n*.165,n*.185,n*.145,c],[o[0]+.004*l,o[1],t*.95,t*1.12,t*.9,c],[u(o,s,.5)[0],u(o,s,.5)[1],t*.84,t*.9,t*.84,c],[s[0],s[1]+.006*l,t*.86,t*.84,t*.87,c]],{tag:`leg`,k:.055*l,soft:.018*l,folds:!0}),...hu(`h4R`,s[0]+.01*l,c,r))}let l4=(e,t,n,r)=>({res:.004*Math.min(1,t[1]/.055),paint:r,prims:W(...[[e.fore[3][0]+.008,e.foreZ,t,`f4R`],[e.hind[3][0]+.01,e.hindZ,n,`h4R`]].flatMap(([e,t,[n,r,i],a])=>[[-.72,-.14],[-.26,.05],[.26,.05],[.72,-.14]].map(([o,s])=>{let c=e+n*(.3+s+.27),l=r*.5,u=r/.066;return oc(a,[c-.004*u,l-.002*u,t+o*i],[c+.008*u,l-.014*u,t+o*i],.005*u,.002*u,{tag:`claw`,k:.001})})))});function u4(e,t,n,r){let[i,a,,o]=t.roll[0],s=t.jaw[t.jaw.length-1],c=(e,n,r=0)=>{let i=X(t.jaw,e),a=X(t.jaw,e,3);return[e,i+n,i-n*1.4,n,a-r]},l=s[0],u=l-.05,d=[[i+.02,X(t.jaw,i)+.03,X(t.jaw,i)-.04,.024,o-.03],c(i+.12,.022,.012),c(l-.14,.022,.012),c(l-.05,.02,.014),[l+.01,s[1]+.008,s[1]-.034,.02,s[3]*.62],[l+.026,s[1]+.004,s[1]-.038,.024,.012]],f=X(t.jaw,u,3)*.72,p=X(t.jaw,u),m=t.tongue.map(([t,n,r,i])=>{let a=e.p(t,n);return[a[0],a[1],r*e.L,r*e.L,i*e.L]}),h=[[`tongue1`,0],[`tongue1`,.55],[`tongue2`,1.6]],g=X(t.jaw,i),_=(e,t,n,r=0)=>m.map(([i,a,o,,s],c)=>{let l=m[Math.max(0,c-1)],u=m[Math.min(m.length-1,c+1)],d=u[0]-l[0],f=u[1]-l[1],p=Math.hypot(d,f);return[i-f/p*o*e,a+d/p*o*e,o*t,o*t,n(o),s*r]});if(t.crease){d.length=0,d.push([i-.03,g+.03,g-.03,.02,o-.04]);for(let e=i+.02,n=0;e<l-.09;e+=.0225,n++){let r=G(l-.12,i+.1,e),a=X(t.jaw,e)+.004*r,o=.0165+(.0025+n%2*.008)*r;d.push([e,a+o,a-o*1.3,o,X(t.jaw,e,3)-.012+.008*r])}d.push([l-.045,s[1]+.017,s[1]-.022,.0165,X(t.jaw,l-.045,3)-.014],[l+.008,s[1]+.008,s[1]-.028,.0175,s[3]*.62],[l+.024,s[1]+.004,s[1]-.032,.021,.012])}let v=W(e.tube(t.crease?[[`head`,0],[`jaw`,.4]]:[[`head`,-.12],[`jaw`,.3]],d,{tag:t.crease?`lips`:`jaw`,k:t.crease?.004:.012,...t.crease?{steps:3}:{}}));return[{res:r*1.05,paint:n,dim:.6,prims:[e.tube(t.crease?[[`head`,.06],[`jaw`,.62]]:[[`head`,0],[`jaw`,.32]],t.jaw,{tag:`jaw`,box:2.5,cap:[.4,.5]}),e.tube(`jaw`,t.jaw.slice(1).map(([e,t,,n])=>[e-.02,t+.06,t-.035,n*.72]),{sub:!0,k:.012,box:2.6}),...t.crease?W(t4(e,[[`head`,.1],[`jaw`,1.9]],[[i+.01,a+.02,.06,.04,.019,o-.03],[i+.012,a-.03,.026,.04,.019,o-.034],[i+.02,a-.075,.05,.04,.019,o-.034]],{tag:`corner`,k:.006})):v]},{res:r*.9,paint:n,dim:.35,prims:[H(h,m,{tag:`tongue`,cap:[.5,1.1]}),...t.crease?[...W(H(h,_(.5,.5,e=>e*.6,.88),{tag:`tongue`,k:.02*e.L,cap:[.5,1.1]})),H(h,_(1.25,.5,e=>e*.45),{sub:!0,k:.03*e.L})]:[]]},{res:Math.min(r*.55,.009*e.L),paint:n,dim:.5,prims:[...t.crease?v:[],...W(t.crease?oc(`teeth`,e.p(u-.01,p-.01,f+.004),e.p(u+.008,p+.066,f+.014),.0135*e.L,.0055*e.L,{tag:`tooth`,k:5e-4}):oc(`teeth`,e.p(u,p-.02,f),e.p(u+.012,p+.062,f+.012),.019*e.L,.007*e.L,{tag:`tooth`}))]}]}let d4=(e,t)=>{let[n,r]=t.tongue[3],[i,a]=t.tongue[0];return[e.p2(i+.04,a),e.p2(n-.02,r)]},f4=(e,t)=>{let n=t.jaw[t.jaw.length-1];return{mouth:e.p2(n[0]-.05,n[1]),brow:e.p2(t.eye[0]-.07,X(t.rows,t.eye[0]-.07)),nose:e.p2(t.nose[0][0]+t.nose[1][0],t.nose[0][1])}};function p4(e,t,n){let r=9,i=0,a=0;for(let o=1;o<e.roll.length;o++){let s=e.roll[o-1],c=e.roll[o],l=c[0]-s[0],u=c[3]-s[3],d=Math.min(1,Math.max(0,((t-s[0])*l+(n-s[3])*u)/(l*l+u*u))),f=Math.hypot(t-s[0]-l*d,n-s[3]-u*d);f<r&&(r=f,i=s[1]+(c[1]-s[1])*d,a=s[2]+(c[2]-s[2])*d)}return[i,a]}function m4(e,t,n,r){if(e.tag===`tooth`){if(e.set(0xefe7d4,.5,.6),n.crease){let i=n.jaw[n.jaw.length-1];e.mix(r.lips,G(.024,.014,t.uvw(e.x,e.y,0)[1]-X(n.jaw,i[0]-.05)),r.lipTone)}return dd(e)}if(e.tag===`lips`)return e.set(r.lips,r.lipTone,.6),dd(e);if(e.tag===`tongue`)return e.set(0xdd8292,.2,.75).shade((.74+.26*G(0,.016,Math.abs(e.z)))*(1+.3*G(.3,.9,e.nx))).mix(8138556,.8*G(n.tongue[3][0]-.05,n.tongue[1][0]-.03,t.uvw(e.x,e.y,0)[0]),.06),dd(e);if(![`head`,`jaw`,`nose`,`lip`,`corner`,`throat`].includes(e.tag))return e;let[i,a,o]=t.uvw(e.x,e.y,e.z),s=Math.abs(o),c=t.L,[[l,u],[d,f,p]]=n.nose,[m,h,g]=n.eye,[_,v,,y]=n.roll[0],b=n.jaw[n.jaw.length-1][0],x=(a-u)/f,S=(i>r4(n)?.005:.0075)*Math.max(.6,Math.min(1,c/.4)),C=1,w=r.lips,T=r.lipTone,E=.6,D=(e,t=r.lips,n=r.lipTone,i=.6)=>{e<C&&(C=e,w=t,T=n,E=i)},O=n.crease?(.021+.026*G(b-.1,_+.12,i))*(.2+.8*G(_-.02,_+.11,i))+.007*e.noise(60,30,60):.05;if(e.tag===`corner`&&n.crease)D((v-.02-.5*Math.max(0,i-_+.01)-a)*c);else if(e.tag===`corner`||e.tag===`lip`&&i<_+.06){let e=Math.min(1,Math.max(0,((i-_+.01)*.045-(a-v)*.05)/.00453));D((Math.hypot(i-_+.01-.045*e,a-v+.05*e)-.022)*c)}if(e.tag===`lip`?i>_-.012:e.tag===`head`&&e.ny<-.3&&i>_&&s<X(n.roll,i,3)+.012){let[t,r]=p4(n,i,s);(e.tag===`lip`||a>t-r*1.3)&&D((a-t+r*.6)*c)}if((e.tag===`jaw`||n.crease&&e.tag===`throat`)&&i>_-.04&&D((X(n.jaw,i)-O-a)*c),i>l-d*2.2&&x>-3.6&&e.tag!==`jaw`){let e=s/(p*(1-.3*G(-.5,-1.25,x))),t=Math.max(0,l-d*.35-i)/d;D(((Math.abs(x)**3+e**3)**(1/3)+t*t*.7-1.2)*f*c,r.nose,r.noseTone,.9),x<-.6&&i>l-.06&&D((s-.012)*c,r.nose,r.noseTone,.4)}let k=(r.fuzz??0)*G(.13,.03,s)*G(-.45,-1.05,x)*G(l-.12,l-.04,i)*(e.tag===`jaw`?0:1),A=G(0,.3,k);r.white!==void 0&&e.mix(r.white,e.mark*G(0,.1,k),.45),e.mix(3879469,.85*G(.1,.75,k),.07).mix(w,G(1.7*S,S,C)*(1-A)+G(1.3*S,-.9*S,C)*A,T,.3+(E-.3)*G(.3*S,-.6*S,C));let j=C<S?Math.max(0,.5+.5*C/S):r.fur===void 0?1:1-G(1.7*S,3.4*S,C);e.mark=(r.fur===void 0?Math.min(e.mark,j):j)*(1-A);for(let t=0;t<3;t++)e.lie[t]*=G(-.7*S,.9*S,C);if(x>-1.3){let t=Math.max(G(1.15,.7,Math.hypot((x+.22)/.44,(s-p*.58)/(p*.34))),.8*G(1.2,.6,Math.hypot((x+.02)/.24,(s-p*.95)/(p*.34))))*G(l-d*.9,l-d*.1,i);n.crease&&(e.gloss*=1-.7*G(1.7,1.1,Math.hypot((x+.22)/.44,(s-p*.58)/(p*.34)))),e.mix(r.hole??328451,t,.004,.12)}if(e.tag===`jaw`){let t=X(n.jaw,i,3),r=Math.max(G(.15,.6,e.ny)*G(t*.88,t*.74,s)*(n.crease?G(b+.035,b+.015,i):G(b+.01,b-.03,i)),G(-.1,-.45,e.nz*Math.sign(e.z))*G(.015,.04,s)*G(X(n.jaw,i)-.13,X(n.jaw,i)-.09,a));n.crease?e.mix(3936784,r,.01,.05):e.mix(1378056,r,.008,.2),e.mark*=1-r;for(let t=0;t<3;t++)e.lie[t]*=1-r}else if(e.tag===`lip`||e.tag===`head`){let t=Math.hypot(i-.62,s)||1,r=Math.max(G(-.7,-.93,e.ny)*G(X(n.muzzle,i,3)*.94,X(n.muzzle,i,3)*.74,s),e.tag===`lip`?G(-.05,-.4,(e.nx*(i-.62)+e.nz*Math.sign(e.z)*s)/t):0)*G(_+.02,_+.06,i);if(n.crease&&e.tag===`head`&&i>_+.1){let[e,t]=p4(n,i,s);r=Math.max(r,G(e-.4*t,e-t,a)*G(_+.1,_+.16,i))}e.mix(1378056,r,.008,.2),e.mark*=1-r;for(let t=0;t<3;t++)e.lie[t]*=1-r}if(n.crease&&e.tag===`throat`){let t=G(_-.03,_+.01,i)*G(X(n.jaw,i,2),X(n.jaw,i,2)+.02,a);e.mix(2757140,t,.012,.35),e.mark*=1-t;for(let n=0;n<3;n++)e.lie[n]*=1-t}let M=i-m,ee=a-h+(r.slant??.1)*M,[N,P]=r.lid??[.05,.022],F=G(1.2,.6,Math.hypot(M/N,ee/P))*G(g*.4,g*.7,s);e.mix(r.rim,F,.014,.35);for(let t=0;t<3;t++)e.lie[t]*=1-F;return e.mark*=1-F,e}let h4=(e,t,n,r,i=.0027,a=5)=>{let o=[],s=r4(t)-.012;for(let c=0;c<a;c++)for(let l=0;l<7-(c===0?3:+(c===a-1));l++){let u=s-l*.03-c%2*.014+Math.sin(l*12.99+c*78.2)*.008,d=X(t.muzzle,u)-.11,f=d+(X(t.roll,u)+.012-d)*(c+.4)/a+l*.004+Math.sin(l*39.3+c*11.1)*.007;for(let t of[1,-1])o.push({shell:1,from:e.p(u,f),dir:[Math.cos(e.tilt)*.12,0,t],r:i*e.L*(1-.06*l),color:n,tone:r})}return o};function g4(e,t,n,r=0,{cup:i=0,...a}={}){let o=H([[`earR`,0],[`earR`,.4],[`earTipR`,.75]],n.map(([n,r,i,a,o])=>[e[2]+n*t,e[1]+r*t,i*t,i*t,o*t,e[0]+a*t]),{k:.012,tag:`ear`,cap:[.3,.6],steps:8,box:2.3,...a}),s=Math.cos(r),c=Math.sin(r),l=r=>{let i=(r-e[1])/t,a=1;for(;a<n.length-1&&n[a][1]>i;)a++;let o=n[a-1],s=n[a],c=Math.min(1,Math.max(0,(o[1]-i)/(o[1]-s[1]||1)));return(o[3]+(s[3]-o[3])*c)*t},u=n=>(r,a,o)=>{r-=e[0],o-=e[2];let u=r*s-o*c,d=i&&a<e[1]?i*t*Math.min(1,(e[1]-a)/(.08*t))*(u-l(a))*(u-l(a))/(.01*t*t):0;return n(e[2]+r*c+o*s+d,a,e[0]+u)},d=Math.max(o.max[0]-e[2],e[2]-o.min[0],o.max[2]-e[0],e[0]-o.min[2])*1.42;return{...o,d:u(o.d),along:u(o.along),min:[e[0]-d,o.min[1],e[2]-d],max:[e[0]+d,o.max[1],e[2]+d]}}function _4(e,t,n,r,i){let a=(e.x-t[0])/n,o=(e.y-t[1])/n,s=r.length-1,c=0;for(;c<s-1&&o<r[c+1][1];)c++;let l=r[c],u=r[c+1],d=Math.min(1,Math.max(0,(l[1]-o)/(l[1]-u[1]))),f=e=>l[e]+(u[e]-l[e])*d,p=f(0)*Math.sin(i)+f(3)*Math.cos(i),m=f(4)*Math.cos(i);return[(a-p)/m,Math.hypot(Math.max(0,Math.abs(a-p)-m),Math.max(0,o-r[0][1],r[s][1]-o))]}let v4=(e,t,n,r,i,a=0)=>{let[o,s,,c,l]=n[i],u=c+a*l,d=Math.cos(r),f=Math.sin(r);return[e[0]+t*(u*d+o*f),e[1]+t*s,e[2]+t*(o*d-u*f)]};function y4(e,t,n,r,i,a=1){let[o]=_4(e,t,n,r,i),s=(e.y-t[1])/n,c=r[r.length-1][1];return Math.max(G(.66,1.02,o>0?o*a:-o),G(c+.13,c-.005,s))}let Z=(e,t,n,r,i,a,{edge:o=.2,...s}={},c={})=>({count:e,shell:t,width:.17,lift:.05,droop:0,mess:.08,relief:.06,lay:r,len:i,paint:e=>{n(e),e.band=7+o},bend:{joints:5,turn:.25,flat:.85,wave:.42,waves:1,sync:11,sides:1,roll:.2,blunt:1,hug:.4,deep:0,spread:.012,card:!0,follow:!0,tint:a,...s},...c}),b4=(e,t,n,r,i,a)=>Z(e,0,e=>{let{ny:n}=e;e.tag!==`trunk`&&(e.ny=Math.max(-.1,n)),t(e),e.ny=n},n,r,(e,t,n)=>{i(e,t,n),e.band=e.tag===`tail`?8.45+.54*t:e.tag===`leg`?8.1+.4*t:7.25+.05*t},{joints:7,hug:.1,turn:.35,wave:.5,sync:13,spread:.008},{width:.12,lift:.1,droop:.16,mess:.16,within:a}),x4=(e,t,n,r,i)=>[Z(e>>1,0,t,e=>[-1,-.25,.3*e.nz],e=>e.tag===`tail`?.06*G(-.35,.1,e.ny):0,r,{joints:5,hug:.3,deep:.05,spread:.006},{width:.18,lift:.05,mess:.12,within:i}),b4(e,t,e=>[-1,-.75,.12*e.nz],e=>e.tag===`tail`?n(e):0,r,i)],S4=(e,t,n,r=1,i=0)=>Z(520,e,t,e=>[-.55,-1,.1*Math.sign(e.z)],e=>e.nz*Math.sign(e.z)<.05||e.y<i?0:.095,n,{joints:6,hug:0,turn:.35*r,end:.5,wave:.6*r,sync:14,edge:.25,deep:.08,spread:.012},{width:.17,lift:.07,mess:.16*r}),C4=(e,t=.6)=>{let n=e.update;return e.update=(...r)=>{n.apply(e,r),e.face.lookY=e.face.lookY*.6+t},e},w4=(e,t=1)=>({name:`smile`,want:e=>e.state===`sleep`||e.state===`dead`||e.bite||e.dig>0?0:1,rate:5,pose(n,r){let i=r.p.bark>0?1-Math.min(1,r.p.bark/.35):1,a=G(-.02,.12,i)*G(.34,.2,i),o=G(.2,.36,i)*G(1,.55,i),s=Math.max(i<1?0:n.jaw,e+.02*Math.sin(r.t*4.6));n.jaw=s+(.05-s)*a+(.72-s)*o,n.tongue=1-.85*Math.max(a,o),n.lids*=t,n.head+=.1*o}}),T4=xf.find(e=>e.name===`bow`),E4=e=>{let t=/* @__PURE__ */ new WeakMap;return{...T4,pose(n,r){T4.pose(n,r);let{look:i}=r.p,a=i?Math.min(.7,Math.max(0,e-i.x))*G(0,.5,i.x):0,o=t.get(r.q)??0,s=o+(a-o)*(1-Math.exp(-10*r.dt)),c=Math.sin(Math.PI*Math.min(1,r.on/.36))*Math.min(1,a*3);t.set(r.q,s),n.x-=s,n.y+=.1*c;for(let e=0;e<4;e++)n.fx[e]-=s,n.fy[e]+=.13*c}}},e3=(e,t=-.2)=>({name:`rest`,want:e=>+(e.state===`sleep`),rate:3,pose(n){n.neck+=e,n.head+=t}}),t3=(e,[t,n],[r,i],a)=>{let o=[[t,r],[t,i],[n,r],[n,i]].map(([t,n])=>e.p(t,n)),s=o.map(e=>e[0]),c=o.map(e=>e[1]);return[[Math.min(...s),Math.min(...c),-a*e.L],[Math.max(...s),Math.max(...c),a*e.L]]};function n3(e,t,n=[-1,-.45,0],r=0){let i=Math.max(-1,Math.min(1,e.z/.05)),[a,o]=t.uvw(e.x,e.y,e.z),s=e.tag,c=s===`leg`||s===`paw`||s===`toe`;if(s===`ear`)return cd(e,.12,-1,.35*i);if(c)return cd(e,s===`leg`?-.25:.4,-1,0,1-r*.6*Math.max(G(-.5,0,e.nx),G(.25,.12,e.y)));if(s===`tail`)return cd(e,-1,-.6,0);if(a<-.35||o<-.9)return cd(e,...n);let l=G(-.3,.05,a),u=G(.3,.8,Math.abs(e.nz)),d=G(.35,.8,e.nx)*(1-G(.62,.75,a))*G(.06,-.04,o),f=1-r*G(-.06,.26,a+.3*Math.min(0,o+.12));return cd(e,-1+.25*(1-l),(-.15+.35*(1-u)*G(.45,.6,a)-1.1*u*G(.12,-.3,o)-1.3*d)*l-.85*(1-l),.35*i*Math.max(d,G(.6,.3,a))*l,f)}let r3=e=>()=>{let{L:t,face:n}=e,r=new xu(e.head,e.tilt,t),i=r.p(...e.ear),a={...e.joints,head:e.head,jaw:r.p2(.36,n.jaw[0][1]+.03),tongue:d4(r,n),ear:i,earTip:[i[0]+e.earTip[0]*t,i[1]+e.earTip[1]*t,i[2]+e.earTip[2]*t]},o=t=>i=>{let[a,o,s]=r.uvw(i.x,i.y,i.z);n3(i,r,[-1,-.6,0]),e.coat(i,a,o,s,r,t),m4(i,r,n,e.skin)},s=o(!1);return{bones:fu(a),sculpt:{shells:[...s4(r,n,a,e.cut,{res:e.res,paint:s,pad:e.swell&&.01,displace:e.swell,prims:[pu(e.trunk,{cap:[.45,.5]}),...mu(e.neck,{cap:[1,.35]}),...n4(r,n),...gu(a,e.leg[0],e.foot[0]),...c4(a,e.leg[1],e.leg[2],e.foot[1]),yu(a,e.tailR,e.stub?{k:e.stub,soft:e.stub}:{}),...e.more?.(r,a)??[]]},[t*.0235,t*.0155,e.foot[0][1]*.155]),...u4(r,n,s,t*.019),{res:t*.019,paint:s,cast:.4,prims:W(g4(i,t,e.ears,e.turn))},l4(a,...e.foot,t=>t.set(e.claw,.02,.7)),{res:e.leg[2]*.065,paint:o(!0),prims:vu(a,e.leg[2],X(e.trunk,a.hind[0][0],4),e.leg[1]),cast:0,dim:.12}],bands:e.bands,dots:h4(r,n,e.dots,.05),fur:e.fur?.(s)},eyes:{bone:`head`,shell:1,...Eu(r,n,[1,.06,Math.tan(n.gaze??.7)]),snug:!0,slant:e.skin.slant,...e.eyes},coat:{rim:.4,form:.75,hair:.4,...e.look,pelt:bd({fine:!0,...e.pelt})},turn:10,animate:t=>C4(new vf(t,{w:e.size[0],h:e.size[1],thick:e.size[2],crouch:e.size[1]*.26,faces:!0,shift:5,...f4(r,n),...e.tune,layers:[e3(-.24),w4(e.smile)]}))}},i3={lips:1182987,lipTone:.014,rim:788487},a3=0xece4d6,o3=r3({size:[.6,.42,.085],L:.205,head:[.21,.452],tilt:-.12,face:{rows:[[-.1,.08,-.22,.15],[.03,.155,-.32,.235],[.15,.192,-.37,.265],[.28,.2,-.38,.265],[.4,.182,-.36,.242],[.5,.145,-.33,.208],[.57,.092,-.3,.172],[.62,.05,-.29,.15],[.66,.015,-.28,.133]],muzzle:[[.46,.02,-.26,.145],[.58,.012,-.272,.145],[.69,-.004,-.28,.14],[.79,-.022,-.272,.13],[.855,-.042,-.246,.118],[.892,-.065,-.216,.101],[.905,-.09,-.19,.078]],square:2.8,lip:[],nose:[[.878,-.104],[.05,.058,.076]],eye:[.53,0,.17],cheeks:.9,brows:.45,gaze:.7,crease:.026,zygoma:[[.46,-.1,.165],[.2,-.06,.235],.042],roll:[[.46,-.268,.025,.16],[.54,-.268,.031,.162],[.64,-.282,.037,.155],[.75,-.282,.039,.138],[.835,-.258,.034,.108],[.89,-.23,.027,.055],[.904,-.222,.024,.018]],jaw:[[.34,-.25,-.33,.08],[.45,-.268,-.375,.125],[.54,-.277,-.39,.15],[.65,-.282,-.386,.14],[.755,-.28,-.37,.122],[.832,-.276,-.34,.094]],tongue:[[.43,-.29,.02,.068],[.56,-.268,.03,.09],[.68,-.252,.034,.098],[.78,-.248,.032,.1],[.84,-.262,.028,.098],[.866,-.29,.022,.088],[.872,-.32,.016,.056]]},joints:{body:[-.02,.3],hips:[-.125,.33],chest:[.06,.33],neck:[.143,.355],fore:[[.155,.285],[.105,.195],[.113,.077],[.123,.028]],foreZ:.06,hind:[[-.17,.305],[-.112,.2],[-.247,.108],[-.235,.028]],hindZ:.054,tail:[[-.24,.375],[-.268,.42],[-.285,.475],[-.287,.53],[-.275,.58]]},ear:[.185,-.03,.235],turn:.35,earTip:[.02,-.12,.08],ears:[[-.1,0,.07,0,.09],[.02,.008,.055,0,.12],[.07,-.035,.04,0,.155],[.095,-.11,.034,.01,.18],[.106,-.23,.03,.02,.188],[.104,-.35,.028,.035,.172],[.095,-.46,.022,.05,.125],[.085,-.53,.016,.06,.06]],cut:{at:[.176,.402],normal:[.68,.73]},trunk:[[-.232,.338,.056,.045,.052],[-.188,.325,.088,.075,.077],[-.115,.318,.1,.09,.083],[-.03,.31,.107,.107,.09],[.055,.302,.118,.122,.096],[.125,.303,.12,.116,.093],[.178,.305,.102,.097,.083],[.212,.304,.073,.071,.066]],neck:[[.085,.322,.1,.098,.083],[.143,.36,.08,.082,.069],[.187,.413,.063,.069,.061],[.219,.447,.048,.054,.055]],leg:[.0235,.023,.165],foot:[[.074,.032,.031],[.068,.03,.029]],tailR:[.02,.018,.016,.01],res:.0092,coat:(e,t,n,r,i,a)=>{let o=Math.abs(r),s=e.noise(26,20,26),c=t>.02&&n>-.62;if(e.set(0xa8622a,.17,.4).mix(7618586,.55*G(.1,.7,s)*(c?.4:1),.1),e.tag===`ear`){e.set(9194526,.12,.45).mix(7026708,.6*G(.1,.5,(i.p(.185,-.03,.235)[1]-e.y)/.205),.09),e.mark=0;return}let l=.026+.03*G(.36,.16,t)+.14*G(.6,.82,t+.25*G(-.05,-.25,n))-o+.012*s;if(e.tag===`tail`){e.mark=G(.485,.505,e.y+.01*s);return}if([`jaw`,`throat`,`lip`,`nose`].includes(e.tag)){e.mark=1;return}if(e.tag===`head`){e.mark=Math.max(G(-.03,.03,l),G(-.27,-.34,n)*G(.02,.2,t));return}let u=.318-.055*G(.02,.12,e.x)*G(.2,.12,e.x)-.075*(a?1:G(-.1,-.17,e.x))+.05*G(.17,.215,e.x+.4*(e.y-.36))+.016*s;e.mark=G(.012,-.012,e.y-u)},skin:{...i3,nose:1380367,noseTone:.02,lid:[.062,.03],slant:-.04,white:a3,fuzz:.25},claw:4864560,dots:6969932,pelt:{hair:[.62,640,.017],lock:[.3,110,.05],relief:[0,3e-4],deep:[.52,.42,.32],tip:[1.32,1.28,1.2],mark:[a3,.5,[.8,.74,.66]],warm:1,soft:.45,matt:.5},eyes:{r:.0285,span:.435,skin:[1.6,-.15,1.5,-.3,.2,.28],iris:3415050,pupilSize:.42,full:.82,glow:0,glint:.4,far:.3,round:1.1,sky:.35,fold:[0xb9834e,.35]},bands:[{at:[.168,.392,0],normal:[.68,.73,0],width:.017,thick:.005,rows:3,segments:48,color:2060124,tone:.07,gloss:.4}],smile:.3,tune:{sniff:.8,wag:1.2}}),s3=e=>G(-.05,.65,e.noise(22,22,22))*.85+G(.05,.8,e.noise(48,48,48,3))*.6,c3=r3({size:[.74,.56,.115],L:.25,head:[.272,.598],tilt:-.1,face:{rows:[[-.1,.07,-.21,.15],[.03,.14,-.31,.245],[.15,.172,-.35,.285],[.28,.176,-.36,.288],[.4,.156,-.34,.26],[.5,.12,-.32,.216],[.57,.08,-.3,.176],[.62,.045,-.29,.152],[.66,.01,-.28,.134]],muzzle:[[.46,.015,-.25,.146],[.58,.005,-.257,.14],[.7,-.012,-.258,.129],[.8,-.032,-.248,.115],[.865,-.052,-.225,.102],[.9,-.072,-.2,.088],[.912,-.094,-.178,.07]],square:2.5,lip:[],nose:[[.888,-.106],[.046,.052,.066]],eye:[.525,.005,.176],cheeks:1.05,brows:.45,gaze:.65,crease:.024,zygoma:[[.46,-.1,.18],[.2,-.06,.255],.045],roll:[[.45,-.262,.024,.166],[.54,-.258,.028,.162],[.65,-.266,.032,.146],[.76,-.264,.033,.124],[.845,-.244,.03,.096],[.898,-.218,.024,.05],[.912,-.21,.021,.016]],jaw:[[.34,-.25,-.33,.08],[.45,-.264,-.37,.13],[.54,-.27,-.38,.15],[.65,-.272,-.374,.132],[.76,-.268,-.355,.11],[.84,-.262,-.325,.084]],tongue:[[.43,-.29,.02,.064],[.56,-.262,.03,.084],[.68,-.246,.033,.09],[.785,-.242,.031,.09],[.848,-.254,.027,.088],[.875,-.282,.021,.08],[.882,-.312,.016,.052]]},joints:{body:[-.02,.4],hips:[-.155,.442],chest:[.075,.445],neck:[.18,.48],fore:[[.198,.386],[.135,.272],[.146,.107],[.16,.037]],foreZ:.076,hind:[[-.212,.41],[-.138,.272],[-.312,.147],[-.296,.037]],hindZ:.069,tail:[[-.302,.492],[-.365,.462],[-.413,.405],[-.444,.338],[-.468,.275]]},ear:[.17,.12,.17],turn:1.05,earTip:[.02,.16,.03],ears:[[-.03,-.1,.05,0,.115],[.005,0,.046,0,.15],[.03,.09,.034,0,.144],[.048,.18,.026,0,.114],[.06,.26,.02,0,.07],[.066,.325,.014,0,.03]],cut:{at:[.226,.54],normal:[.68,.73]},trunk:[[-.285,.452,.076,.06,.068],[-.232,.437,.114,.097,.099],[-.145,.424,.13,.112,.106],[-.035,.41,.142,.136,.114],[.07,.402,.154,.154,.122],[.155,.402,.158,.152,.118],[.222,.405,.137,.13,.108],[.262,.404,.097,.097,.088]],neck:[[.1,.43,.127,.13,.108],[.18,.487,.12,.126,.102],[.235,.549,.1,.11,.094],[.278,.592,.07,.08,.079]],leg:[.03,.029,.222],foot:[[.094,.041,.04],[.087,.039,.037]],tailR:[.034,.04,.042,.03,.012],res:.0105,coat:(e,t,n,r,i)=>{let a=Math.abs(r),o=[`head`,`lip`,`jaw`,`throat`,`nose`].includes(e.tag);e.set(8160653,.17,.35);let s=s3(e),c=0;if(e.tag===`ear`){e.set(3487290,.03,.35);let t=G(.25,.7,e.nx*Math.cos(.5)+e.nz*Math.sign(e.z)*Math.sin(.5));e.mix(9072486,.75*t*G(.04,0,(e.y-i.p(.17,.12,0)[1])/.25-.25),.12),e.mark=.7*(1-t);for(let t=0;t<3;t++)e.lie[t]*=.3}else{if(o){let o=G(.2,.8,e.blob(i.p(.44,.05,Math.sign(r||1)*.2),.14*i.L,.11*i.L)+.3*e.noise(70,70,70,2)+.16*e.noise(150,150,150,7));s=Math.max(o,s*.5*G(.62,.45,t))*(1-G(.035,.012,a)*G(.02,.1,n+t*.2));let l=.06*e.noise(24,24,24)+.03*e.noise(60,60,60,5);c=Math.max(.95*G(-.06,-.2,n+l+.12*G(.3,.05,t))*G(.86,.6,t)*G(.08,.13,a),e.tag===`throat`?.8:0),e.mix(0xb4b8ba,.55*G(.55,.7,t)*(1-c),.3)}else{let t=e.blob([-.02,.56,0],[.24,.05,.08],.04),n=e.tag===`leg`||e.tag===`paw`||e.tag===`toe`;s=Math.max(s,.9*t,e.tag===`tail`?.75:0),n?(c=G(.27,.19,e.y+.012*e.noise(40,40,40)),s*=1-c,e.mix(0xa3a8aa,.3*G(.12,.05,e.y),.25)):c=.85*G(.2,.235,e.x)*G(.36,.3,Math.abs(e.y-.4)*3+Math.abs(e.z)*2)}e.mix(0xb07a42,c,.2),e.mark=Math.min(1,s)*(1-.9*c)}},skin:{...i3,nose:855053,noseTone:.018,lid:[.06,.026],slant:.12,white:1579292,fuzz:0},claw:1841174,dots:2762276,pelt:{hair:[1,430,.018],relief:[0,0],deep:[.16,.17,.2],tip:[1.95,1.95,1.9],mark:[1579292,.02,[.5,.5,.5]],warm:.6},eyes:{r:.0298,span:.435,skin:[1.7,.05,1.6,-.5,.2,.24],iris:4860430,pupilSize:.36,full:.8,glow:.6,glint:.4,far:.4,round:1,sky:.2},bands:[{at:[.217,.53,0],normal:[.68,.73,0],width:.022,thick:.006,rows:3,segments:56,color:0xc8731c,tone:.12,gloss:.4}],smile:.26,fur:e=>[Z(620,0,t=>{e(t),t.mark>.5&&t.set(1579292,.02,.35)},e=>e.tag===`tail`?[-.7,-1,0]:[-1,-.7,0],e=>e.tag===`tail`?.075:[`neck`,`trunk`].includes(e.tag)?.046*G(-.012,-.045,.68*(e.x-.217)+.73*(e.y-.53)):e.tag===`leg`?.05*G(.26,.32,e.y)*G(0,-.5,e.nx):0,(e,t,n)=>{e.shade(.75+.5*n)},{edge:.3,wave:.15,joints:4},{width:.16,lift:.1,mess:.15})],swell:(e,t,n)=>.006*G(.1,.25,t)*hc(e*40,t*26,n*40)}),l3=r3({size:[.66,.46,.13],L:.265,head:[.232,.432],tilt:-.05,face:{rows:[[-.1,.08,-.26,.19],[.03,.16,-.38,.305],[.15,.2,-.44,.35],[.28,.21,-.46,.36],[.4,.196,-.45,.34],[.5,.15,-.43,.3],[.57,.09,-.4,.255],[.62,.05,-.37,.22],[.66,.02,-.35,.19]],muzzle:[[.44,.04,-.34,.225],[.54,.03,-.36,.222],[.62,.018,-.365,.208],[.69,0,-.35,.188],[.735,-.025,-.32,.17],[.758,-.055,-.285,.136],[.768,-.09,-.25,.1]],square:2.2,lip:[],nose:[[.744,-.078],[.048,.056,.086]],eye:[.53,-.015,.206],cheeks:1.25,brows:.9,gaze:.55,crease:.034,zygoma:[[.46,-.12,.24],[.2,-.07,.31],.055],flews:.9,roll:[[.4,-.35,.036,.262],[.48,-.362,.047,.268],[.57,-.388,.057,.236],[.65,-.38,.056,.18],[.71,-.338,.047,.12],[.752,-.288,.034,.064],[.764,-.272,.028,.018]],jaw:[[.32,-.32,-.42,.13],[.42,-.345,-.475,.21],[.5,-.356,-.5,.25],[.6,-.36,-.505,.236],[.7,-.352,-.49,.192],[.775,-.336,-.452,.142]],tongue:[[.42,-.37,.02,.09],[.53,-.345,.032,.12],[.63,-.326,.036,.13],[.71,-.318,.034,.13],[.772,-.324,.03,.128],[.806,-.35,.025,.118],[.816,-.385,.018,.084]]},joints:{body:[-.02,.312],hips:[-.14,.336],chest:[.07,.336],neck:[.155,.356],fore:[[.175,.28],[.12,.178],[.128,.077],[.142,.036]],foreZ:.112,hind:[[-.19,.305],[-.125,.197],[-.262,.11],[-.247,.036]],hindZ:.08,tail:[[-.258,.362],[-.292,.36],[-.314,.343]]},ear:[.17,.1,.29],turn:.75,earTip:[.06,-.05,.12],ears:[[-.1,0,.07,0,.08],[.02,.028,.05,0,.092],[.075,.028,.032,0,.096],[.112,-.006,.026,.004,.088],[.13,-.06,.022,.012,.068],[.134,-.125,.017,.022,.026]],cut:{at:[.196,.395],normal:[.72,.69]},trunk:[[-.262,.328,.075,.07,.078],[-.21,.328,.1,.09,.104],[-.125,.32,.11,.1,.112],[-.03,.308,.122,.124,.13],[.065,.298,.138,.145,.147],[.145,.296,.142,.146,.152],[.205,.298,.12,.122,.136],[.24,.298,.082,.086,.1]],neck:[[.075,.325,.122,.12,.137],[.155,.365,.11,.115,.127],[.205,.406,.095,.1,.117],[.242,.43,.072,.07,.092]],leg:[.034,.03,.2],foot:[[.096,.042,.044],[.088,.039,.039]],tailR:[.021,.013],stub:.02,res:.0102,more:e=>[e.ell(`head`,[.665,.028,0],[.032,.03,.125],{k:.012,tag:`head`}),...W(e.ell(`head`,[.6,-.02,.125],[.03,.075,.026],{k:.012,tag:`head`,e:[0,0,-.5]})),...[0,1].map(t=>e.ell(`head`,[.5-.06*t,.165+.035*t,0],[.02,.022,.1],{k:.012,tag:`head`}))],coat:(e,t,n,r,i)=>{let a=Math.abs(r),o=e.noise(20,20,20),s=[`head`,`lip`,`jaw`,`throat`,`nose`].includes(e.tag);if(e.set(0xb8834a,.24,.4).mix(9198124,.35*G(0,.6,o)+.4*G(.6,1,e.ny),.17).mix(0xd2a874,.5*G(0,-.8,e.ny),.34),e.mark=0,e.tag===`ear`){e.mix(4862498,.75,.06);return}if(s){let o=.8*G(.5,.58,t)*G(.02,-.06,n)*G(.08,.14,a),s=Math.hypot(e.nx+o,e.ny,e.nz);e.nx=(e.nx+o)/s,e.ny/=s,e.nz/=s;let c=Math.max(G(.5,.64,t+.18*G(-.05,-.3,n)),.75*e.blob(i.p(.53,-.015,Math.sign(r||1)*.2),.06*i.L,.05*i.L)),l=Math.max(G(.02,.006,Math.abs(t-.47)),G(.018,.005,Math.abs(t-.535)))*G(.12,.05,a)*G(.05,.1,n);e.mix(7031864,.85*c,.05).mix(3812132,.8*c*G(.24,.06,Math.hypot(t-.74,n+.08,a)),.035).shade(1-.35*l),(e.tag===`jaw`||e.tag===`throat`)&&(e.mark=G(.09,.05,a)*G(.55,.4,t)*+(e.tag===`throat`));return}let c=.075+.05*G(.36,.26,e.y)-Math.abs(e.z)+.012*o;e.mark=Math.max(G(-.014,.014,c)*G(.14,.19,e.x)*G(.45,.41,e.y+.4*(e.x-.2)),G(.075,.05,e.y+.01*o),e.tag===`trunk`?G(.02,-.02,e.y-.2)*G(.075,.04,Math.abs(e.z))*G(.2,.05,e.x):0)},skin:{...i3,nose:854795,noseTone:.018,lid:[.05,.03],slant:-.1,white:a3,fuzz:0},claw:4864560,dots:1182987,pelt:{hair:[.6,620,.017],lock:[.3,100,.05],relief:[0,3e-4],deep:[.52,.42,.32],tip:[1.32,1.28,1.2],mark:[a3,.5,[.8,.74,.66]],warm:1,soft:.25,matt:.7},eyes:{r:.036,span:.435,skin:[1.6,-.25,1.4,-.4,.2,.3],iris:2889738,pupilSize:.44,full:.84,glow:0,glint:.38,far:.3,round:1.08,sky:.35,fold:[0x9c7046,.4]},bands:[{at:[.187,.386,0],normal:[.72,.69,0],width:.03,thick:.008,rows:4,segments:64,color:5910298,tone:.04,gloss:.5}],smile:.3,tune:{wag:1.4}}),u3={rows:[[-.1,.09,-.24,.17],[.03,.165,-.36,.285],[.15,.203,-.42,.33],[.28,.209,-.43,.33],[.4,.193,-.4,.286],[.49,.16,-.348,.241],[.55,.116,-.304,.198],[.597,.062,-.25,.155],[.634,0,-.188,.108]],muzzle:[[.45,.012,-.27,.168],[.58,0,-.295,.168],[.685,-.016,-.302,.166],[.78,-.034,-.292,.16],[.85,-.05,-.264,.146],[.896,-.071,-.234,.123],[.913,-.097,-.206,.096]],square:2.4,lip:[],nose:[[.863,-.108],[.052,.063,.095]],eye:[.53,.01,.176],cheeks:.75,brows:.3,furrow:.0035,parting:.12,gaze:.55,flews:.8,crease:.03,zygoma:[[.46,-.1,.172],[.2,-.05,.285],.05],roll:[[.44,-.296,.027,.19],[.545,-.29,.032,.188],[.65,-.302,.037,.172],[.762,-.3,.04,.147],[.852,-.275,.037,.111],[.905,-.241,.03,.056],[.918,-.231,.026,.018]],jaw:[[.33,-.27,-.35,.09],[.43,-.288,-.4,.15],[.515,-.297,-.42,.184],[.628,-.302,-.42,.17],[.748,-.3,-.402,.144],[.836,-.297,-.372,.108]],tongue:[[.42,-.31,.02,.066],[.55,-.288,.03,.094],[.67,-.272,.034,.106],[.772,-.27,.032,.113],[.836,-.282,.027,.114],[.866,-.304,.021,.1],[.872,-.32,.014,.07]]},d3=.45,f3=new xu([.395,1.03],-.12,d3),p3=f3.p(.1,.03,.25),m3={body:[-.03,.67],hips:[-.22,.735],chest:[.1,.725],neck:[.25,.81],head:f3.at,jaw:f3.p2(.35,-.24),tongue:d4(f3,u3),fore:[[.285,.61],[.195,.43],[.21,.168],[.232,.054]],foreZ:.138,hind:[[-.315,.67],[-.2,.43],[-.44,.229],[-.417,.054]],hindZ:.122,tail:[[-.445,.8],[-.545,.79],[-.645,.76],[-.735,.715],[-.815,.67]],ear:p3,earTip:[p3[0]+.01,p3[1]-.1*d3,p3[2]+.08*d3]},h3={at:[.342,.925],normal:[.66,.75]},g3=0xdfd2be,_3=(e,t,n)=>hc((e+.009*Math.sin(t*60+1))*40,t*7,Math.sign(n)*3),v3=e=>{let t=(p3[1]-e.y)/d3,n=G(.2,-.3,e.nz*Math.sign(e.z)),r=G(-.04,.1,t),i=r*G(p3[0]+.03,p3[0]-.01,e.x),a=_3(e.x,e.y,e.z);e.set(0xe8e4dc,.52,.22).mix(0xdccab0,.3*r,.44).mix(0xb79c74,.6*i*G(.1,-.45,a),.34).mix(0xf0ebe2,.6*i*G(0,.5,a),.54).mix(0xdcb8a4,.45*n*G(.36,.16,t),.4),ld(e,[-.12,-1,0],.3*G(0,.1,t),.085,.6+.6*i)},y3=e=>{if(e.tag===`tail`)return[-.85,-.6,.2*e.nz];if(e.tag===`leg`)return[-.55,-1,0];let t=G(.05,.55,e.nx)*G(.2,.28,e.x),n=.35+.65*Math.max(G(.8,.2,e.ny),e.tag===`neck`?.6:0);return[-1+.85*t+(e.tag===`neck`?.35:0),-n-.3*t,.12*e.nz]},b3=(e,t,n)=>{let[r,i,a]=u3.eye,o=e-r,s=t-i-.1*o;return G(1,.3,Math.hypot(o/.1,s/(s>0?.052:.066)))*G(a*.5,a*.8,n)};function x3(e){let[t,n,r]=f3.uvw(e.x,e.y,e.z),i=Math.abs(r),a=[`head`,`jaw`,`lip`,`throat`].includes(e.tag),o=e.noise(9,6,9);if((e.tag===`neck`||e.tag===`trunk`||e.tag===`leg`&&e.y>.42)&&t<.1){let t=G(.08,.3,e.x)*G(.5,-.1,e.ny);ld(e,y3(e),.18+.2*t,.11-.03*t,1+.35*t)}else n3(e,f3,[-1,-.8,0],.55);if(e.set(0xe8e6e6,.52,.2).mix(g3,.35+.35*o+.4*G(0,-.8,e.ny),.44).mix(0xc6a474,(.24+.35*o)*G(.25,.7,e.nx)*G(.26,.34,e.x),.4),a&&e.set(0xe8e6e4,.54,.2).mix(g3,.45*G(.45,.2,t)*G(.05,-.25,n),.46).mix(0xcfae80,.4*G(.5,.3,t)*G(-.08,-.3,n)*(.7+.6*o),.42).mix(0xb4aca6,.55*G(.7,.8,t)*G(-.09,-.03,n)*G(.13,.03,i),.36).mix(5918536,.85*G(.075,.018,Math.hypot(t-.582,n+.006,(i-.14)*1.2)),.14).mix(8220775,.6*G(.05,.012,Math.hypot((t-.54)*.6,n+.045))*G(.09,.13,i),.2),e.tag===`ear`?v3(e):[`head`,`neck`,`throat`].includes(e.tag)&&e.mix(0xc0a884,.5*G(.09,0,_4(e,p3,d3,n6,.4)[1])*G(.01,-.1,(e.y-p3[1])/d3)*G(0,.35,e.nz*Math.sign(e.z)),.2),a&&e.mix(0xa2917e,.42*b3(t,n,i),.4),m4(e,f3,u3,{lips:1183245,lipTone:.014,nose:2825497,noseTone:.035,rim:985608,lid:[.05,.026],slant:-.1,fur:0xe6e2dc,fuzz:.8}),e.tag===`nose`||a&&t>.78){let[[r,a],[o,s,c]]=u3.nose;e.tag===`nose`&&e.mix(8872271,.8*G(1.05,.35,Math.hypot((n-a-s*.25)/(s*.75),i/(c*.8)))*G(r-o*.8,r+o*.3,t),.05,.75)}}let S3={joints:4,turn:.7,flat:.6,wave:.6,sides:1,roll:.25,blunt:.95,deep:0,spread:.014,card:!0,follow:!0,tint:(e,t,n)=>{e.mix(0xefebe4,(.2+.6*n)*G(.1,.9,t),.55)}},C3=[[-.31,.55,.04,.05,.045],[-.2,.52,.05,.13,.038],[-.09,.495,.05,.145,.036],[0,.47,.05,.12,.04],[.1,.455,.05,.09,.05]],w3=[[.175,.5,.03,.05,.028,m3.foreZ],[.175,.41,.03,.12,.022,m3.foreZ],[.182,.32,.03,.13,.019,m3.foreZ],[.194,.225,.025,.1,.015,m3.foreZ],[.207,.14,.02,.055,.015,m3.foreZ]],T3=[[-.885,.63,.015,.07,.01],[-.81,.672,.026,.14,.02],[-.735,.713,.036,.185,.028],[-.645,.758,.042,.19,.034],[-.545,.79,.042,.135,.038],[-.46,.79,.035,.06,.044]],E3={trunk:C3,leg:w3,tail:T3},e6=e=>[H([[`belly`,0],[`ribs`,.6]],e(C3),{k:.04,tag:`trunk`}),H([[`tail4`,.15],[`tail3`,.4],[`tail2`,.67],[`tail1`,1]],e(T3,.62),{k:.026,tag:`tail`,soft:.04}),...W(H([[`f1R`,0],[`f2R`,.25],[`f2R`,.8]],e(w3),{k:.022,tag:`leg`,soft:.02}))],t6=[U(`ribs`,[.36,.68,0],[.095,.18,.175],{k:.07,tag:`trunk`,e:[0,0,.25]}),H([[`belly`,0],[`ribs`,.5]],[[.1,.46,.05,.075,.08],[.17,.455,.05,.095,.09],[.25,.465,.05,.095,.095],[.33,.5,.05,.065,.09]],{k:.05,tag:`trunk`}),...e6(e=>e),...W(H([[`hips`,0],[`hamR`,.3],[`h1R`,.8]],[[-.42,.72,.05,.055,.06,.08],[-.415,.61,.06,.105,.07,.095],[-.375,.5,.06,.105,.062,.105],[-.35,.395,.05,.075,.042,.112],[-.355,.32,.04,.045,.028,.112]],{k:.045,tag:`leg`,soft:.03}))],n6=[[-.112,.075,.016,.05,.05],[-.015,.015,.02,.036,.085],[.035,-.035,.028,.016,.105],[.084,-.085,.04,-.01,.12],[.123,-.145,.044,-.03,.122],[.15,-.194,.046,-.035,.124],[.174,-.262,.043,-.03,.118],[.196,-.338,.036,-.016,.09],[.2,-.414,.024,.004,.054],[.196,-.48,.011,.024,.02]],r6=(e,t,n)=>.009*G(p3[1]+.01,p3[1]-.05,t)*G(p3[0]+.045,p3[0],e)*_3(e,t,n),i6={at:[.3,.875,0],normal:[.66,.75,0]},a6=.017,o6=e=>(e.x-i6.at[0])*i6.normal[0]+(e.y-i6.at[1])*i6.normal[1]-a6/2,s6=e=>{let t=o6(e);return t>.026?t/1.2:t>-.021?0:1},c6=(e,t,n)=>{let[r]=f3.uvw(e,t,n),i=G(.1,.35,t)*(e>.25&&t>.8?G(-.1,-.5,r):1),a=o6({x:e,y:t}),o=e>.05&&t>.6?.014*G(-.012,.024,a)*G(.13,.05,a)*(1-.8*G(.93,1.02,t))-.004*G(.03,0,Math.abs(a+a6/2)):0;return i?i*(.013*(hc(e*17+t*6,t*10,n*17)*.7+hc(e*38,t*20,n*38)*.4)+o):0},l6=[[.14,.705,.235,.235,.226],[.25,.81,.204,.245,.239],[.34,.91,.164,.228,.236],[.408,.995,.114,.168,.188]],u6=e=>{if(![`trunk`,`neck`,`leg`].includes(e.tag)||o4(h3,e))return 0;let t=G(-.3,-.75,e.nx),n=G(-.35,-.8,e.ny),r=0;return(r=e.tag===`leg`?e.x>.05?0:.105*G(.29,.42,e.y)*t:Math.max(.08*n*G(.12,.18,e.x),.09*G(.24,.32,e.x)*G(.45,.5,e.y)*G(.66,.58,e.y),.07*G(-.36,-.44,e.x)*G(.3,-.1,e.ny)))<.035?0:r},d6=e=>![`trunk`,`neck`].includes(e.tag)||o4(h3,e)?0:(e.tag===`neck`?1:G(.04,.3,e.x))*G(.65,.25,e.ny),f6=e=>{x3(e);let t=Math.max(d6(e),e.tag===`neck`||e.tag===`throat`?G(.36,.2,f3.uvw(e.x,e.y,e.z)[0])*G(.9,.5,e.ny):0);e.mix(0xb39a74,t*(.14+.24*G(0,.7,e.nx))*(e.tag===`throat`?1:.35+.65*G(.7,.84,e.y)),.42),ud(e,T2(e,E3),!0)},p6=(e,t,n)=>{e.shade(.95+.08*n).mix(0xefebe4,.4*n*G(.2,.9,t),.5)},m6=(e,t,n)=>{e.mix(0xb89e78,.22*(1-n),.4),p6(e,t,n)},h6=(e,t,n,r={},i=.11)=>Z(e,0,x3,y3,u6,(e,t,n)=>{p6(e,t,n),r.lit&&e.shade(.84+.1*t),e.band=8.15+.4*t},{joints:7,hug:.1,turn:.3,wave:.45,sync:13,spread:.008,...r},{width:i,lift:n,droop:.12,mess:.14,within:t}),g6=[h6(520,[[-.6,.28,-.2],[-.32,.78,.2]],.3),h6(400,[[.12,.34,-.16],[.46,.56,.16]],.12,{lit:[.5,.05,1]},.07)],_6=(e,t,n,r={},i=0)=>Z(e,t,x3,y3,n,m6,{joints:7,hug:i,turn:.25,end:.6,wave:.6,waves:1.6,sync:9,edge:.14,deep:.08,spread:.012},{width:.09,lift:.05,mess:.07,...r}),v6=[_6(1250,0,e=>Math.min(s6(e),.1*d6(e)),{within:[[.08,.5,-.32],[.55,1.2,.32]]}),_6(360,1,e=>e.tag===`neck`||e.tag===`throat`?Math.min(s6(e),.075*G(.36,.2,f3.uvw(e.x,e.y,e.z)[0])):0,{within:t3(f3,[-.3,.36],[-.7,-.12],.45)},-.18)],y6=[[.08,.86],[.21,.74],[.34,.62]].map(([e,t])=>Z(900,0,x3,e=>[-i6.normal[0],-i6.normal[1],.15*e.nz],e=>{let t=o6(e);return[`neck`,`trunk`].includes(e.tag)&&t>.001&&t<.026?t+.012+.006*e.noise(30,30,30):0},p6,{joints:4,hug:.2,edge:.15,wave:.4,turn:.2,deep:.05,spread:.006},{width:.16,lift:.22,droop:.1,mess:.3,within:[[e,t,-.27],[e+.17,t+.21,.27]]})),b6=Z(300,1,x3,e=>e.tag===`neck`?y3(e):[-1,-1,0],e=>{let[t,n]=f3.uvw(e.x,e.y,e.z);return![`head`,`neck`,`throat`].includes(e.tag)||t>.24||n>.02||e.tag===`neck`&&e.ny>.1?0:Math.min(s6(e),.035+.045*G(.36,.15,t))},p6,{edge:.3,wave:.5,deep:.06,hug:.1},{width:.2,lift:.02}),x6=Z(170,1,x3,e=>[-.45,-.5,Math.sign(e.z)],e=>{let[t,n,r]=f3.uvw(e.x,e.y,e.z);return n<.03?0:.085*G(.09,.14,Math.abs(r))*G(-.02,.03,t)*G(.27,.21,t)},p6,{edge:.3,deep:.06,hug:1.5,spread:.005},{width:.2,within:t3(f3,[-.02,.34],[.03,.25],.36)}),S6={count:1700,width:.17,lift:.12,droop:.05,mess:.4,relief:0,bend:{...S3,joints:3},paint:e=>{x3(e),e.band=1.2},lay:y3,len:e=>{if(![`trunk`,`neck`,`leg`,`tail`].includes(e.tag)||o4(h3,e))return 0;let[t]=f3.uvw(e.x,e.y,e.z);return e.tag===`leg`?.018+.036*G(.3,.46,e.y):e.tag===`neck`?.055*G(-.05,-.3,t+.5*Math.max(0,e.ny)):e.tag===`tail`?.05*G(-.1,.4,e.ny)*G(-.85,-.78,e.x):e.y<.55&&e.ny<-.3?0:.055}},C6=()=>({bones:fu(m3),sculpt:{shells:[...s4(f3,u3,m3,h3,{res:.019,paint:f6,prims:[pu([[-.425,.735,.125,.1,.125],[-.35,.715,.2,.165,.187],[-.21,.695,.232,.2,.203],[-.05,.675,.25,.235,.222],[.1,.66,.27,.262,.242],[.23,.662,.278,.26,.238],[.325,.67,.242,.222,.22],[.385,.67,.18,.175,.185]],{cap:[.45,.5]}),...mu(l6,{cap:[1,.35]}),...n4(f3,u3),...W(f3.ell(`head`,[.1,-.36,.2],[.2,.15,.13],{k:.06,tag:`neck`})),...gu(m3,.056,[.158,.069,.068]),...c4(m3,.053,.37,[.146,.065,.062]),yu(m3,[.056,.052,.042,.024]),...t6],pad:.015,displace:c6},[.0085,.005,.0098]),...u4(f3,u3,x3,.0065),{res:.0092,paint:e=>{x3(e),ud(e,y4(e,p3,d3,n6,.4,0)),e.near=.05*G(-.02,.14,(p3[1]-e.y)/d3)},cast:.6,prims:W(g4(p3,d3,n6,.4)),displace:r6},l4(m3,[.158,.069,.068],[.146,.065,.062],e=>e.set(3812390,.02,.7)),{res:.02,paint:x3,prims:vu(m3,.365,.195,.05),pad:.012,displace:c6,cast:0,dim:.22},{res:.0095,paint:x3,prims:[...e6(E2),yu(m3,[.05,.046,.036,.018])],cast:0,dim:.35}],bands:[{...i6,width:a6,thick:.004,calm:2,rows:4,segments:72,color:0xcdc3ae,tone:.52,gloss:.1}],dots:h4(f3,u3,6248017,.2),fur:[S6,...g6,...v6,...y6,a4(f3,h3,x3,p6,s6),b6,x6,S4(9,x3,p6,1,.32)]},eyes:{bone:`head`,shell:1,...Eu(f3,u3,[1,.06,.613]),snug:!0,r:.0422,span:.425,skin:[1.65,-.5,1.45,-.2,.26,.34],lash:.5,iris:1839367,pupilSize:.38,full:.84,glow:0,glint:.36,far:.3,round:1.1,slant:-.18,sky:.45,fold:[0xe6e0d8,.4]},coat:{rim:.25,form:.8,edge:.55,hair:.3,pelt:bd({fine:!0,card:[16,3,.4,.86],hair:[.5,760,.015],mark:[0xe6e2dc,.52,[.7,.64,.56]],lock:[.6,150,.074],wave:.03,relief:[0,3e-4],deep:[.77,.69,.58],tip:[1.08,1.08,1.08],warm:1,soft:.8})},turn:7.5,animate:e=>C4(new vf(e,{w:1.14,h:.94,thick:.2,crouch:.245,faces:!0,shift:5,elbow:.05,collar:{tip:v4(p3,d3,n6,.4,8),corner:v4(p3,d3,n6,.4,6,-1),wide:e4(l6,-.045)},...f4(f3,u3),layers:[e3(-.36),w4(.42)]}))}),w6={rows:[[-.1,.075,-.22,.15],[.03,.14,-.33,.245],[.15,.182,-.4,.285],[.28,.191,-.41,.29],[.4,.18,-.38,.272],[.49,.151,-.331,.24],[.55,.104,-.284,.2],[.595,.054,-.234,.158],[.632,-.002,-.178,.108]],muzzle:[[.46,0,-.25,.146],[.58,-.008,-.26,.146],[.69,-.024,-.27,.142],[.79,-.04,-.265,.135],[.86,-.053,-.24,.125],[.9,-.07,-.215,.108],[.916,-.092,-.19,.084]],square:2.3,lip:[],nose:[[.888,-.108],[.05,.058,.079]],eye:[.53,.008,.177],cheeks:1,brows:.12,gaze:.86,flews:1,crease:.026,dome:2,zygoma:[[.46,-.1,.17],[.2,-.06,.255],.045],roll:[[.47,-.262,.025,.162],[.55,-.256,.029,.168],[.65,-.267,.034,.165],[.76,-.268,.037,.15],[.845,-.251,.034,.119],[.902,-.227,.027,.06],[.915,-.22,.024,.018]],jaw:[[.34,-.25,-.33,.08],[.45,-.262,-.37,.126],[.54,-.27,-.384,.157],[.65,-.274,-.38,.148],[.76,-.272,-.365,.13],[.84,-.27,-.335,.1]],tongue:[[.43,-.29,.02,.068],[.56,-.262,.03,.096],[.69,-.246,.032,.104],[.79,-.244,.03,.102],[.852,-.258,.024,.088],[.872,-.276,.016,.054]]},T6=.4,E6=new xu([.375,.965],-.14,T6),eb=E6.p(.15,.035,.225),tb={body:[-.03,.63],hips:[-.21,.69],chest:[.1,.68],neck:[.24,.76],head:E6.at,jaw:E6.p2(.36,-.22),tongue:d4(E6,w6),fore:[[.27,.57],[.185,.405],[.2,.157],[.22,.048]],foreZ:.11,hind:[[-.3,.63],[-.19,.405],[-.425,.215],[-.402,.048]],hindZ:.1,tail:[[-.425,.755],[-.52,.752],[-.62,.73],[-.715,.692],[-.8,.655]],ear:eb,earTip:[eb[0]+.01,eb[1]-.1*T6,eb[2]+.09*T6]},nb={at:[.315,.86],normal:[.7,.71]},rb=5386242,ib=0x9a6006,ab=0xc08c36,ob=(e,t,n)=>hc((e+.01*Math.sin(t*62+2))*38,t*7,Math.sign(n)*3),sb=e=>{let t=(eb[1]-e.y)/T6,n=ob(e.x,e.y,e.z),r=G(-.04,.12,t);e.set(ib,.15,.4).mix(0xc88c18,.4*G(.1,.7,e.ny)*(1-r),.2).mix(8145928,.4*r,.1).mix(4860420,.75*r*G(.1,-.4,n),.06).mix(0xc08824,.65*r*G(.02,.5,n),.18).mix(0xc89030,.35*G(.3,.5,t),.19),ld(e,[-.16,-1,0],.36*G(0,.1,t),.085,1.5)},cb=e=>{if(e.tag===`tail`)return[-.8,-.75,.15*e.nz];if(e.tag===`leg`)return[-.55,-1,0];let t=G(.05,.55,e.nx)*G(.2,.28,e.x),n=.35+.65*Math.max(G(.8,.2,e.ny),e.tag===`neck`?.6:0);return[-1+.85*t+(e.tag===`neck`?.35:0),-n-.3*t,.12*e.nz]},lb=(e,t,n)=>{let[r,i,a]=w6.eye,o=e-r,s=t-i+.1*o;return G(1,.3,Math.hypot(o/.095,s/(s>0?.05:.062)))*G(a*.5,a*.8,n)};function ub(e){let[t,n,r]=E6.uvw(e.x,e.y,e.z),i=Math.abs(r),a=[`head`,`jaw`,`lip`,`throat`].includes(e.tag),o=e.noise(9,6,9);(e.tag===`neck`||e.tag===`trunk`||e.tag===`leg`&&e.y>.4)&&t<.1?ld(e,cb(e),.1*G(-.1,.25,e.x)+.18,.12,1+.8*G(.05,.25,e.x)):n3(e,E6,[-1,-.8,0],.5),e.set(9198086,.13,.35).mix(0xb88112,(.3+.35*o)*G(-.2,.7,e.ny),.18).mix(rb,.55*G(-.1,-.8,e.ny),.07),e.x>.05&&[`leg`,`paw`,`toe`].includes(e.tag)?e.mix(0xc0822a,.42*G(-.2,.5,e.nx)*G(.62,.4,e.y),.19):e.tag===`neck`&&e.mix(7094788,.45*G(.6,.1,e.ny),.09),a&&e.set(ib,.15,.4).mix(0xc88c18,.45*G(.1,.7,e.ny)*G(.7,.3,t),.2).mix(8343044,.4*G(.42,.6,t)*G(.8,.62,t)*G(.03,-.12,n),.11),!a&&e.tag!==`neck`&&e.mix(ab,.75*G(0,.4,T2(e,Cb)),.22).mix(ab,.66*G(-.2,-.75,e.nx)*G(-.2,-.3,e.x)*G(.72,.6,e.y)*G(.25,.35,e.y),.2),e.tag===`ear`?sb(e):[`head`,`neck`,`throat`].includes(e.tag)&&e.mix(2758146,.62*G(.06,0,_4(e,eb,T6,Eb,.4)[1])*G(.01,-.1,(e.y-eb[1])/T6)*G(0,.35,e.nz*Math.sign(e.z)),.045),a&&e.mix(rb,.4*lb(t,n,i),.08),m4(e,E6,w6,{lips:1182987,lipTone:.014,nose:855053,noseTone:.018,rim:854279,lid:[.056,.022],slant:.14,fur:0x9c6208,fuzz:.75})}let db=986386,fb={at:[.235,.715,0],normal:[.8,.6,0]},pb={at:[.02,.6,0],normal:[1,.12,0]},mb=e=>.05+.13*G(.45,1,.5-.5*Math.sin(e*Math.PI*2)),hb={thick:.011,color:3479692,tone:.075},gb=[{...fb,...hb,width:mb,rows:7,segments:80,paint:e=>{fd(e,e.u*1.3,mb(e.u)/2,.013)}},...[.665,.835].map(e=>({...fb,from:e-.008,to:e+.008,width:mb(e)*.94,thick:.0135,rows:6,segments:2,color:db,tone:.012,gloss:.3})),{...pb,...hb,width:.05,rows:4,segments:72,paint:e=>void fd(e,e.u*1.35,.025,.0095)},...[.02,.48].map(e=>({...pb,from:e-.022,to:e+.022,width:.062,thick:.018,rows:3,segments:5,color:db,tone:.012,gloss:.7})),{at:[.1,.7,0],normal:[0,0,1],from:.236,to:.33,...hb,width:.13,thick:.0095,rows:7,segments:16,paint:e=>void fd(e,e.u*1.2,.075,.011)}],_b=e=>{let t=e.x-fb.at[0],n=e.y-fb.at[1],r=Math.abs(t*.8+n*.6)-mb(Math.atan2(n*.8-t*.6,e.z)/6.283)/2,i=e.x-pb.at[0]+(e.y-pb.at[1])*.12;return G(.004,.02,t<-.12?1:r)*G(.03,.045,Math.abs(i))*(e.y>.8&&e.x>0&&e.x<.2&&Math.abs(e.z)<.09?0:1)},vb=e=>{let t=e.x-fb.at[0],n=e.y-fb.at[1],r=t*.8+n*.6-mb(Math.atan2(n*.8-t*.6,e.z)/6.283)/2,i=e.x-pb.at[0]+(e.y-pb.at[1])*.12-.025;return Math.min(r>0?.01+.85*r:1,i>0?.008+.85*i:1)},yb={joints:4,turn:.5,flat:.6,wave:.4,sides:1,roll:.25,blunt:.95,deep:0,spread:.012,card:!0,follow:!0,tint:(e,t,n)=>{e.mix(0xcc982c,(.15+.4*n)*G(.1,.9,t),.2)}},bb=[[-.29,.52,.04,.05,.036],[-.19,.49,.05,.135,.03],[-.09,.468,.05,.15,.028],[-.03,.452,.05,.11,.03],[.02,.445,.05,.05,.036]],xb=[[.165,.48,.03,.05,.022,tb.foreZ],[.165,.39,.03,.115,.018,tb.foreZ],[.172,.3,.03,.125,.016,tb.foreZ],[.184,.21,.025,.095,.013,tb.foreZ],[.196,.13,.02,.05,.015,tb.foreZ]],Sb=[[-.86,.62,.013,.07,.008],[-.79,.656,.022,.155,.013],[-.715,.692,.027,.215,.016],[-.62,.73,.03,.215,.02],[-.52,.752,.032,.14,.026],[-.44,.75,.03,.05,.034]],Cb={trunk:bb,leg:xb,tail:Sb},wb=e=>[H([[`belly`,0],[`ribs`,.6]],e(bb),{k:.035,tag:`trunk`}),H([[`tail4`,.15],[`tail3`,.4],[`tail2`,.67],[`tail1`,1]],e(Sb,.62),{k:.022,tag:`tail`,soft:.04}),...W(H([[`f1R`,0],[`f2R`,.25],[`f2R`,.8]],e(xb),{k:.02,tag:`leg`,soft:.02}))],Tb=[U(`ribs`,[.345,.64,0],[.08,.16,.125],{k:.06,tag:`trunk`,e:[0,0,.25]}),H([[`belly`,0],[`ribs`,.5]],[[.06,.44,.05,.06,.06],[.14,.435,.05,.085,.07],[.23,.445,.05,.085,.075],[.31,.48,.05,.06,.07]],{k:.05,tag:`trunk`}),...wb(e=>e),...W(H([[`hips`,0],[`hamR`,.3],[`h1R`,.8]],[[-.4,.68,.05,.055,.05,.07],[-.395,.58,.06,.1,.06,.085],[-.36,.47,.06,.1,.052,.095],[-.335,.37,.05,.07,.036,.1],[-.34,.3,.04,.045,.024,.1]],{k:.04,tag:`leg`,soft:.03}))],Eb=[[-.147,.08,.016,.05,.06],[-.029,.03,.02,.036,.1],[.03,-.015,.028,.012,.132],[.084,-.065,.036,-.012,.154],[.118,-.125,.038,-.028,.163],[.135,-.19,.039,-.036,.168],[.144,-.27,.037,-.034,.166],[.148,-.35,.032,-.022,.148],[.146,-.43,.024,-.004,.112],[.14,-.495,.014,.012,.064]],e8=(e,t,n)=>.009*G(eb[1]+.01,eb[1]-.05,t)*ob(e,t,n),t8=(e,t,n)=>{let[r]=E6.uvw(e,t,n),i=G(.1,.35,t)*(e>.25&&t>.75?G(-.1,-.5,r):1);if(!i)return 0;let a=_b({x:e,y:t,z:n});return i*(.011*(hc(e*19+t*7,t*9,n*19)*.7+hc(e*41,t*17,n*41)*.4)+.014*(a-.5))},n8=[[.13,.66,.21,.215,.182],[.235,.76,.184,.238,.204],[.32,.855,.15,.226,.206],[.388,.93,.1,.162,.164]],r8=e=>{if(![`trunk`,`neck`,`leg`].includes(e.tag)||o4(nb,e))return 0;let t=G(-.3,-.75,e.nx),n=G(-.35,-.8,e.ny),r=0;return(r=e.tag===`leg`?e.x>.05?0:.1*G(.27,.4,e.y)*t:_b(e)*Math.max(.08*n*G(.04,.08,e.x),.085*G(.27,.34,e.x)*G(.42,.5,e.y)*G(.6,.52,e.y)*G(.6,.2,e.ny),.075*G(-.35,-.42,e.x)*G(.3,-.1,e.ny)))<.035?0:r},i8=e=>![`trunk`,`neck`].includes(e.tag)||o4(nb,e)?0:(e.tag===`neck`?1:G(.06,.28,e.x))*G(.65,.25,e.ny),a8=e=>{ub(e);let t=Math.max(i8(e),e.tag===`neck`||e.tag===`throat`?G(.36,.2,E6.uvw(e.x,e.y,e.z)[0])*G(.9,.5,e.ny):0);e.mix(rb,.24*t,.09),ud(e,T2(e,Cb)*_b(e),!0)},o8=(e,t,n)=>{e.shade(.9+.2*n).mix(0xcc982c,.3*n*G(.2,.9,t),.2)},s8=(e,t,n)=>{e.shade(.88+.22*n),o8(e,t,n)},c8=[Z(420,7,e=>sb(e),()=>[-.04,-1,0],e=>{let t=(eb[1]-e.y)/T6,[n]=_4(e,eb,T6,Eb,.4);return e.nz*Math.sign(e.z)<.3||t<.02||t>.42?0:.075*G(-.62,-.35,n)*G(.8,.5,n)},(e,t,n)=>{e.shade(.88+.24*n*n).mix(0xc88c1c,(.12+.36*n)*G(.3,1,t),.2)},{joints:8,wave:.4,waves:1.5,turn:0,sync:8,edge:.1,deep:.1,spread:.008,hug:.4},{width:.045,lift:.02,mess:.03,droop:.02})],l8=(e,t,n)=>Z(e,0,ub,cb,r8,(e,t,n)=>{e.shade(.95+.08*n).mix(0xc8943c,(.12+.26*n)*G(0,.8,t),.22),e.band=8.1+.3*t},{joints:7,hug:.1,turn:.3,wave:.4,sync:13,spread:.008},{width:.11,lift:n,droop:.12,mess:.14,within:t}),u8=[l8(520,[[-.56,.26,-.18],[-.3,.74,.18]],.3),l8(260,[[.04,.34,-.13],[.42,.52,.13]],.12)],d8=(e,t,n,r={},i=0)=>Z(e,t,ub,cb,n,s8,{joints:6,hug:i,turn:.2,end:.35,wave:.5,waves:1.4,sync:8,edge:.2,deep:.12,spread:.012},{width:.1,lift:.06,mess:.07,...r}),f8=[d8(620,0,e=>Math.min(vb(e),.095*i8(e)*_b(e)),{within:[[.08,.5,-.26],[.5,1.1,.26]]}),d8(260,1,e=>e.tag===`neck`||e.tag===`throat`?.065*G(.36,.2,E6.uvw(e.x,e.y,e.z)[0]):0,{within:t3(E6,[-.3,.36],[-.7,-.12],.4),lift:.09},-.18)],p8=Z(260,1,ub,e=>e.tag===`neck`?cb(e):[-1,-1,0],e=>{let[t,n]=E6.uvw(e.x,e.y,e.z);return![`head`,`neck`,`throat`].includes(e.tag)||t>.24||n>.02||e.tag===`neck`&&e.ny>.1?0:.035+.045*G(.36,.15,t)},o8,{edge:.5,deep:.1,hug:-.2}),m8=Z(170,1,ub,e=>[-.45,-.5,Math.sign(e.z)],e=>{let[t,n,r]=E6.uvw(e.x,e.y,e.z);return n<.03?0:.085*G(.06,.11,Math.abs(r))*G(-.02,.03,t)*G(.27,.21,t)},o8,{edge:.5,deep:.1,hug:1.5,spread:.005},{within:t3(E6,[-.02,.34],[.03,.25],.3)}),h8={count:1500,width:.16,lift:.1,droop:.05,mess:.3,relief:0,bend:{...yb,joints:3},paint:e=>{ub(e),e.band=1.2},lay:cb,len:e=>{if(![`trunk`,`neck`,`leg`,`tail`].includes(e.tag)||o4(nb,e))return 0;let[t]=E6.uvw(e.x,e.y,e.z);return _b(e)*(e.tag===`leg`?.016+.034*G(.3,.44,e.y):e.tag===`neck`?.05*G(-.05,-.3,t+.5*Math.max(0,e.ny)):e.tag===`tail`?.045*G(-.1,.4,e.ny)*G(-.82,-.75,e.x):e.y<.52&&e.ny<-.3?0:.05)}},g8=[pu([[-.405,.69,.11,.09,.104],[-.33,.67,.185,.155,.152],[-.2,.655,.21,.18,.163],[-.05,.635,.222,.212,.178],[.1,.62,.24,.235,.19],[.22,.622,.25,.232,.185],[.31,.63,.218,.2,.172],[.365,.63,.165,.16,.148]],{cap:[.45,.5]}),...mu(n8,{cap:[1,.35]}),...n4(E6,w6),...W(E6.ell(`head`,[.1,-.33,.17],[.2,.15,.12],{k:.06,tag:`neck`})),...gu(tb,.046,[.148,.063,.061]),...c4(tb,.045,.345,[.138,.06,.056]),yu(tb,[.05,.045,.036,.02]),...Tb],_8={name:`bite`,want:e=>+!!e.bite,rate:14,pose(e){e.jaw=.42,e.tongue=0,e.head+=.12,e.tail+=.12}},v8=()=>({bones:fu(tb),sculpt:{shells:[...s4(E6,w6,tb,nb,{res:.0175,paint:a8,prims:[...g8],pad:.022,displace:t8},[.0077,.0046,.0092]),...u4(E6,w6,ub,.006),{res:.0088,paint:e=>{ub(e),ud(e,y4(e,eb,T6,Eb,.4,0)),e.near=.03*G(-.02,.12,(eb[1]-e.y)/T6)},cast:.8,prims:W(g4(eb,T6,Eb,.4)),displace:e8},l4(tb,[.148,.063,.061],[.138,.06,.056],e=>e.set(1840144,.02,.7)),{res:.02,paint:ub,prims:vu(tb,.34,.155,.043),pad:.012,displace:t8,cast:0,dim:.12},{res:.0095,paint:ub,prims:[...wb(E2),yu(tb,[.044,.039,.03,.014])],cast:0,dim:.35}],bands:gb,dots:h4(E6,w6,3809288,.05),fur:[h8,...u8,...c8,...f8,a4(E6,nb,ub,o8),p8,m8,S4(9,ub,o8,.5,.3)]},eyes:{bone:`head`,shell:1,...Eu(E6,w6,[1,.06,1.16]),snug:!0,r:.0346,span:.425,skin:[1.75,.02,2,-.8,.2,.26],lash:.35,iris:2758663,pupilSize:.36,full:.78,glow:0,glint:.4,far:.3,round:.96,slant:.18,sky:.35,fold:[0xb07c34,.4]},coat:{rim:.32,form:.85,edge:.3,hair:.4,pelt:bd({fine:!0,card:[16,3,.4,.86],hair:[.62,760,.015],mark:[0x9c6208,.15,[.5,.42,.34]],lock:[.52,130,.09],wave:.02,relief:[0,3e-4],deep:[.54,.44,.3],tip:[1.4,1.36,1.1],warm:1,soft:.6,matt:.4})},turn:8,animate:e=>C4(new vf(e,{w:1.08,h:.88,thick:.18,crouch:.23,faces:!0,shift:5,elbow:.05,collar:{tip:v4(eb,T6,Eb,.4,8),corner:v4(eb,T6,Eb,.4,6,-1),wide:e4(n8,-.012)},tail:.3,...f4(E6,w6),layers:[e3(-.36),E4(2),_8,w4(.27,.86)]}))}),y8={rows:[[-.1,.07,-.24,.165],[.03,.145,-.36,.268],[.15,.188,-.42,.31],[.28,.205,-.43,.316],[.4,.186,-.41,.3],[.5,.142,-.36,.256],[.57,.086,-.33,.206],[.62,.042,-.31,.176],[.66,.008,-.29,.15]],muzzle:[[.44,.015,-.26,.165],[.57,.002,-.28,.166],[.67,-.016,-.285,.163],[.75,-.034,-.278,.155],[.81,-.053,-.26,.142],[.845,-.076,-.236,.122],[.862,-.1,-.21,.096]],lip:[],nose:[[.832,-.116],[.055,.063,.093]],eye:[.525,.005,.17],cheeks:1.15,brows:.6,zygoma:[[.46,-.1,.2],[.2,-.06,.28],.05],furrow:.004,flews:1,gaze:.55,crease:.03,roll:[[.4,-.29,.029,.226],[.49,-.278,.036,.223],[.6,-.284,.044,.201],[.7,-.291,.047,.163],[.778,-.279,.043,.113],[.832,-.25,.034,.055],[.846,-.237,.029,.018]],jaw:[[.32,-.27,-.36,.1],[.42,-.288,-.41,.17],[.5,-.296,-.432,.21],[.61,-.3,-.435,.2],[.72,-.3,-.425,.164],[.8,-.296,-.395,.124]],tongue:[[.42,-.31,.02,.08],[.54,-.285,.032,.112],[.65,-.266,.036,.122],[.74,-.262,.034,.125],[.805,-.272,.03,.124],[.838,-.3,.025,.116],[.848,-.332,.018,.082]]},b8=.425,x8=new xu([.375,.985],-.14,b8),S8=x8.p(.2,.045,.3),C8={body:[-.03,.66],hips:[-.21,.72],chest:[.1,.72],neck:[.24,.79],head:x8.at,jaw:x8.p2(.36,-.24),tongue:d4(x8,y8),fore:[[.275,.6],[.19,.42],[.205,.163],[.225,.054]],foreZ:.146,hind:[[-.3,.66],[-.195,.42],[-.435,.224],[-.412,.054]],hindZ:.115,tail:[[-.43,.8],[-.52,.77],[-.6,.72],[-.67,.66],[-.73,.62]],extra:[[`tag`,`neck`,[.4,.802,-.178]]],ear:S8,earTip:[S8[0]+.08*b8,S8[1]-.05*b8,S8[2]+.13*b8]},w8=1379848,T8=0xe8e6e2,E8=[[.29,.02,-.01],[.33,.017,.006],[.37,.013,.014],[.46,-.003,.021],[.585,-.02,.023],[.637,-.021,.0235],[.655,-.021,.032],[.675,-.018,.052],[.695,-.012,.078],[.725,-.004,.102],[.77,0,.138],[.8,0,.2],[.83,0,.3]],ex=(e,t,n)=>{let r=e+.05*Math.max(-.6,Math.min(1,n/.12))*G(0,-.12,t);return X(E8,r,2)+.06*G(-.06,-.24,t)*G(.6,.72,e)-Math.abs(n-X(E8,r))},tx={at:[.333,.8945],normal:[.68,.73]};function nx(e,t,n){let{x:r,y:i}=e,a=e=>(e+Math.hypot(e,.06))/2,o=r-.11*G(-.34,-.46,r)-.45*Math.abs(e.z)+.18*i-.7*a(.46-i)+.8*a(i-.8)*G(-.02,.26,r);return o+((t*.85+n*.6)*b8*1.5+.66-o)*G(-.1,.22,t)*G(-.75,-.45,n)}let rx=[[-.6,.06,.06],[0,.084,.076],[.12,.104,.086],[.23,.086,.09],[.36,.076,.108],[.46,.1,.14],[.52,.108,.13],[.57,.098,.082],[.66,.07,.074],[.76,.052,.082],[.88,.032,.042],[1,.006,.006],[1.1,-.04,-.04]],ix=e=>{let t=(.41-Math.atan2(e.y-.62,e.x-.2))/2.05;return t<-.25?-1:X(rx,t,e.z>0?1:2)+.02*e.noise(34,24,34)+.01*e.noise(80,40,80)-Math.abs(e.z)},ax=e=>{if(![`trunk`,`leg`,`tail`].includes(e.tag))return n3(e,x8);let t=G(.8,.42,e.y),n=e.tag===`tail`?G(-.42,-.52,e.x):0,r=G(-.2,-.6,e.nx)*G(0,-.5,e.ny)*G(.5,.6,e.y);return cd(e,-1+.75*t*(1-n),-.45-.55*t*(1-n)-.15*n,r*Math.max(-1,Math.min(1,e.z/.02)))};function ox(e){let[t,n,r]=x8.uvw(e.x,e.y,e.z),i=Math.abs(r),a=[`head`,`jaw`,`lip`,`throat`].includes(e.tag);if(e.set(w8,.016,.4),ax(e),e.band=nx(e,t,n),e.tag===`jaw`){t>.7&&cd(e,-.5,-1,0);for(let t=0;t<3;t++)e.lie[t]*=.62}if(e.tag===`ear`){e.shade(.34),e.band=.4*e.band+.3*e.y;for(let t=0;t<3;t++)e.lie[t]*=.62;e.mix(9398852,.85*G(.86,1.02,_4(e,S8,b8,px,.1)[0])*G(.12,-.02,(e.y-S8[1])/b8-.05),.12)}if(a&&(e.mark=e.tag===`jaw`||e.tag===`throat`?G(.4,.6,t)*G(-.6,.1,-e.ny):G(-.024-.02*G(.02,-.2,n)*G(.55,.65,t),.024,ex(t,n,r))),e.tag===`head`&&e.mark<.26&&(e.mark=.23*G(.12,.4,t)*G(.02,.12,i)),a&&(e.gloss=.12),e.tag===`head`||e.tag===`lip`){let a=Math.max(G(.42,.62,t)*G(.24,.17,i),e.blob(x8.p(y8.eye[0],y8.eye[1],Math.sign(r)*y8.eye[2]),.09*b8,.05*b8)),o=.5+.5*e.noise(300,300,300);for(let n=0;n<3;n++)e.lie[n]*=1-.36*Math.max(a,.75*G(.2,.42,t));e.mix(4208431,(.2+.5*o)*G(.18,.4,t)*(1-.75*a),.028).mix(9077626,.6*o*G(.1,.02,Math.hypot(t-.52,(n-.075)*2.2,i-.15)),.06)}else[`neck`,`trunk`,`leg`].includes(e.tag)&&e.x>.05&&(e.mark=G(-.014,.014,ix(e)));m4(e,x8,y8,{lips:1182987,lipTone:.014,nose:789002,noseTone:.02,rim:656900,lid:[.06,.028],slant:.1,white:T8,fuzz:0})}let sx=.46,cx=6243627,lx=0,ux=Z(3600,0,e=>{ox(e),lx>.4?e.set(T8,.45,.35):e.mix(cx,_d(e,56,sx),.055)},e=>{ax(e);let[t,n,r]=e.lie,i=Math.hypot(t,n,r)||1;return[t/i,n/i-(lx>.4?.6:0),r/i+(lx>.4?.7*Math.sign(e.z):0)]},e=>(ox(e),(lx=e.mark)>.5||o4(tx,e)?0:e.tag===`trunk`||e.tag===`neck`?.05:e.tag===`leg`?.048*G(.12,.45,e.y):e.tag===`tail`?.024*G(-.7,-.6,e.x):0),(e,t,n)=>{if(e.tone>.3)return void e.shade(.9+.1*n);n<.2?e.mix(cx,.8,.05):n>.88&&e.mix(w8,.6,.02),e.shade(.7+.7*(n*7%1)).mix(0x9a7040,.4*(n*13%1)*G(.3,1,t),.06)},{joints:3,edge:.2,wave:.5,turn:.5,hug:.3,spread:.008},{width:.13,lift:.05,mess:.18,relief:.35}),dx=Z(520,0,e=>{ox(e),e.set(T8,.45,.3)},e=>[.1-.5*e.nx,-1,3*e.z],e=>[`trunk`,`neck`].includes(e.tag)&&!o4(tx,e)&&ix(e)>.004&&e.y<.74?.055:0,(e,t,n)=>{e.shade(.82+.1*n).mix(0xb79a78,.35*(1-n)*G(.6,0,t),.3)},{joints:5,edge:.3,wave:.5,turn:.3,hug:.4,deep:.1,spread:.01},{width:.13,lift:.06,mess:.14,relief:.2,within:[[.1,.36,-.16],[.5,.78,.16]]}),fx={...ux,count:1300,width:.15,mess:.3,within:[[.18,.4,-.22],[.5,.92,.22]],len:e=>(ox(e),(lx=e.mark)>.4&&lx<.99&&[`trunk`,`neck`].includes(e.tag)&&!o4(tx,e)?.05:0),paint:e=>{ux.paint(e),e.band=0},bend:{...ux.bend,joints:4}},px=[[-.17,.09,.012,-.03,.03],[-.1,.092,.0135,-.018,.07],[-.02,.078,.014,-.004,.102],[.05,.052,.014,.008,.117],[.1,.012,.0135,.02,.116],[.13,-.04,.0125,.032,.102],[.144,-.1,.012,.046,.078],[.147,-.158,.012,.06,.05],[.143,-.205,.011,.072,.024]],mx=0xb8265e,hx={at:[.315,.875,0],normal:[.68,.73,0]},gx=[.4,.802,-.178],_x=(e,t,n,r)=>lc(`tag`,[e[0]-t,e[1]-t,e[2]-t],[e[0]+t,e[1]+t,e[2]+t],(t,n,i)=>(t-=e[0],i-=e[2],r(t*.64+i*.77,n-e[1],i*.64-t*.77)),{tag:n,k:.001}),vx=W(H([[`f1R`,.2],[`f1R`,.35],[`f2R`,.55],[`f2R`,1]],[[.225,.52,.09,.09,.082,.15],[.19,.42,.074,.082,.077,.15],[.193,.35,.066,.074,.07,.149],[.202,.235,.053,.056,.054,.146]],{tag:`leg`,k:.06,soft:.018,folds:!0})),yx=H([[`belly`,0],[`ribs`,.5]],[[-.1,.53,.1,.085,.12],[.03,.5,.12,.1,.13],[.15,.49,.13,.1,.126],[.25,.505,.13,.098,.116],[.325,.55,.12,.088,.1],[.37,.615,.095,.08,.085]],{k:.07,tag:`trunk`}),bx=W(U(`f1R`,[.262,.555,.15],[.078,.135,.075],{e:[0,0,-.42],k:.05,tag:`leg`,soft:.03})),xx=xf.find(e=>e.name===`sit`),Sx={...xx,pose(e,t){xx.pose(e,t);let n=t.q,r=n.tune.h;e.flex=.1,e.pitch+=.12,n.seat(e,0,r*.185),e.x+=n.bindX(0)+.01-n.joint(e,0).x;let i=n.joint(e,2).x;e.fx[2]=i+.195*r,e.fx[3]=i+.16*r,e.neck+=.06}},Cx=()=>({bones:fu(C8),sculpt:{shells:[...s4(x8,y8,C8,tx,{res:.017,paint:ox,prims:[pu([[-.405,.735,.118,.1,.11],[-.33,.71,.185,.155,.16],[-.2,.69,.215,.185,.175],[-.05,.665,.238,.21,.197],[.1,.66,.252,.2,.216],[.22,.665,.255,.18,.212],[.31,.67,.217,.16,.188],[.36,.672,.152,.125,.148]],{cap:[.45,.5]}),yx,...mu([[.13,.69,.225,.22,.19],[.245,.79,.2,.215,.186],[.335,.885,.172,.19,.172],[.4,.955,.116,.135,.135]],{cap:[1,.35]}),...n4(x8,y8),...gu(C8,.053,[.158,.068,.068],{bulk:1.05}),...vx,...bx,...c4(C8,.05,.37,[.145,.064,.062]),yu(C8,[.044,.034,.025,.014])]},[.007,.0046,.0088]),...u4(x8,y8,ox,.006),{res:.0048,paint:ox,cast:.4,prims:W(g4(S8,b8,px,.1,{cup:.022}),U(`earR`,[S8[0]-.02*b8,S8[1]-.01*b8,S8[2]],[.06*b8,.085*b8,.1*b8],{tag:`ear`,k:.02}))},{res:.0028,paint:e=>e.tag===`wire`?e.set(0xb9b6b0,.3,.95):e.set(mx,.09,.5).mix(0xe9e6de,G(.0172,.0152,Math.hypot(e.x-gx[0],e.y-gx[1]+.05,e.z-gx[2]+.006)),.5),prims:[_x([gx[0],gx[1]-.05,gx[2]-.006],.034,`disc`,(e,t,n)=>Math.hypot(Math.max(0,Math.hypot(e,t*.94)-.0215),n)-.0036),_x([gx[0],gx[1]-.013,gx[2]-.006],.02,`wire`,(e,t,n)=>Math.hypot(Math.hypot(e,t)-.0155,n)-.0032)]},l4(C8,[.158,.068,.068],[.145,.064,.062],e=>e.set(1380365,.02,.7)),{res:.019,paint:ox,prims:vu(C8,.36,.163,.048),cast:0,dim:.12}],bands:[{...hx,width:.032,thick:.008,rows:4,segments:72,color:mx,tone:.07},{...hx,width:.038,thick:.013,rows:3,segments:5,from:.652,to:.68,color:1249556,tone:.012,gloss:.7}],dots:h4(x8,y8,5129276,.1),fur:[ux,fx,dx]},eyes:{bone:`head`,shell:1,...Eu(x8,y8,[1,.06,.613]),snug:!0,r:.044,span:.435,skin:[1.5,-.12,1.25,-.3,.2,.22],lash:.4,iris:6568982,full:.79,iris2:6257291,pupilSize:.27,glow:0,glow2:1,glint:.32,far:.3,round:1.06,slant:.06,sky:.12,fold:[5918792,.4]},coat:{rim:.4,form:.7,hair:.5,sheen:.25,pelt:bd({fine:!0,hair:[.68,460,.024],relief:[0,0],deep:[.35,.3,.26],tip:[3.4,2.9,2.5],card:[12,4,.5,.8],stripe:[cx,.055,56,sx],mark:[T8,.45,[.78,.7,.6]],warm:1,soft:.35,matt:.85})},turn:7.5,animate:e=>{let t=new vf(e,{w:1.1,h:.92,thick:.2,crouch:.24,faces:!0,shift:5,elbow:.06,...f4(x8,y8),cloth:[`tag`],layers:[e3(-.3),Sx,w4(.4)]}),n=e.i(`tag`),r=t.update;return t.update=(...i)=>{r.apply(t,i),e.rz[n]=Math.min(1,Math.max(-.06,e.rz[n]))},C4(t)}});var wx=class extends uf{flat=0;wide=0;perk=0;rise=0;arc=0;hook=0;round=0;wrap=0;drape=0;lash=0;beat=0;tip=0;puff=1;claws=0;whisk=0;shrug=0;lick=0;over=/* @__PURE__ */ new Float64Array(4);inset=0;calm(){this.flat=this.wide=this.round=this.wrap=this.drape=this.claws=this.whisk=this.shrug=this.lick=this.inset=0,this.perk=.4,this.rise=-.6,this.arc=.22,this.hook=.2,this.lash=.3,this.beat=2.2,this.tip=.7,this.puff=1,this.over.fill(0)}};let Tx=[`sleep`,`boxed`,`happy`],Ex=e=>Math.sin(e*41)*.6+Math.sin(e*67)*.4,e5=[[0,.3],[.22,.2],[.3,.26],[.335,.307]],t5=[.25,.12,-.25,-.95,-1.4,-1.5,-1.42,-1.2],n5=[0,0,0,0,0,.2,.55,.75],r5=[1.86,.86,2.35,.9,.1],i5=(e,t)=>J(0,.13,e)*(1-J(t*.72,t,e))*(1+.06*Ex(e)),a5=e=>{let t=xl(e/4.3);return 2*J(0,.42,t)*(1-J(.46,.92,t))-1},o5=[[`belly`,.065],[`ribs`,.04],[`rump`,.008]],s5=(e,t,n,r)=>{e.y=r,e.sag=1,e.splay=.3,e.roll=0;let i=t.joint(e,2).x;for(let n=0;n<4;n++)e.fy[n]=e.fp[n]=0,n<2?(e.fx[n]=t.bindX(n)+.27-.05*n,e.fc[n]=1.35):(e.fx[n]=i+(n===2?.165:.14),e.fc[n]=1.45)},c5=(e,t,n,r,i)=>{let a=t.near,[o,s]=e5[t.box],c=t.joint(e,a);e.inset=t.box===3?.05:.035;let l=s-.094+e.inset+.014,u=(t.box===3?.07:.2)-i;e.over[a]=Math.atan2(l,u),e.fx[a]=c.x+Math.hypot(l,u)+.049,e.fy[a]=o-.063-.02*r,e.fc[a]=.35,e.fp[a]=-1.15+.3*r},l5=[{name:`prowl`,on:[`prowl`,`alert`,`stalk`],rate:6,pose(e,t,n){let r=n.move,i=Math.sin(n.phase*bl);e.y-=q(.025,.09,r),e.pitch-=.045*r,e.neck=q(-.3,-.98,r),e.head=q(.04,.1,r),e.roll+=.035*i*r,e.yaw=q(.35+.35*Math.sin(n.t*.9),.22,r),e.lids=.72,e.shrug=.35*r,e.perk=.8,e.whisk=.3,e.rise=q(-.5,-.42,r),e.arc=.11,e.hook=.13,e.lash=.5,e.beat=3,e.tip=.65}},{name:`sleep`,on:[`sleep`],rate:3,out:6,pose(e,t,n){let r=a5(n.t);e.neck=-.95,e.head=-.06,e.pitch=.04,e.flex=.26,e.lids=0,e.perk=0,e.wide=.25,e.lash=.12,e.beat=1.1,e.tip=1,e.whisk=-.15,e.jaw=0,t.box?m5(e,t,n,1):(s5(e,t,n,-.34+.0015*r),e.bend=.2,e.yaw=.62,e.chin=1,e.rise=-.7,e.arc=e.hook=0,e.round=1.15,e.wrap=.5)}},{name:`boxed`,on:[`boxed`,`happy`],rate:5,out:9,pose(e,t,n){m5(e,t,n,0)}},{name:`wake`,on:[`wake`],rate:11,out:7,pose(e,t,n){let r=n.on,i=J(.1,.95,r),a=i5(r-.1,1.15);i<.98&&s5(e,t,n,-.34);let o=J(.15,1,i);e.y=q(-.34,.012,i),e.pitch=.16*Math.sin(Math.PI*i)+.05,e.flex=.12*(1-i),e.sag=1-i,e.splay=.3*(1-i);for(let t=0;t<4;t++)e.fx[t]=q(e.fx[t],n.rest[t]+(t<2?.02:0),t<2?o:i),e.fc[t]*=1-(t<2?o:i);e.neck=q(-.5,-.02,i)-.05*Ex(r)*a*.4,e.head=.36*a-.05,e.yaw=.5,e.jaw=1.15*a,e.lick=a,e.flat=.85*a,e.whisk=.7*a,e.lids=q(1,.72,a),e.rise=q(-.5,.2,i),e.arc=.12,e.hook=.16,e.lash=1,e.beat=7,e.tip=.3,e.puff=1+.2*a,e.shrug=.5*i}},{name:`windup`,on:[`windup`],rate:12,out:26,pose(e,t,n){let r=J(0,.34,n.on),i=t.near,a=1-i;e.x-=.13*r,e.y=-.075*r,e.pitch=.43*r,e.flex=.14*r,e.roll=0,e.neck=q(-.42,.02,r),e.head=-.12*r,e.yaw=.42,e.jaw=.42*r,e.lids=.7;for(let t=0;t<4;t++)e.fy[t]=e.fp[t]=0,e.fc[t]=t<2?.06:-.1;e.fx[a]=n.rest[a]-.02,e.fx[2]=n.rest[2]+.03,e.fx[3]=n.rest[3]+.09,t.leg(e,i,q(.3,r5[0],r),q(.8,r5[1],r)+.012*Ex(n.t)*r,q(0,r5[2],r),q(-.8,r5[3],r)),e.over[i]=r5[4]*r,e.claws=r,e.flat=.95,e.whisk=.5,e.lick=.6*r,e.rise=q(-.4,.1,r),e.arc=.1,e.hook=.2,e.lash=1,e.beat=10,e.tip=.35,e.puff=1.12,e.shrug=.6}},{name:`swipe`,on:[`swipe`],rate:60,out:16,pose(e,t,n){u5(e,t,n,K(n.on/.28,0,1),0)}},{name:`land`,on:[`land`],rate:22,out:7,pose(e,t,n){t.before===`swipe`?u5(e,t,n,1,J(.05,.55,n.on)):f5(e,t,n)}},{name:`wiggle`,on:[`wiggle`],rate:11,out:30,pose(e,t,n){let r=n.p.crouch,i=n.on,a=15+9*J(.2,.9,i),o=Math.sin(i*a);e.x-=(.06-.016*o)*r,e.y=(-.175+.012*Math.abs(o))*r,e.pitch=(-.27-.03*o)*r,e.flex=.05*r,e.roll=.09*o*r,e.bend=.26*o*r,e.neck=q(-.4,-.95,r),e.head=.1,e.yaw=.2,e.lids=1.12,e.jaw=0;for(let t=0;t<4;t++){let i=t>1,a=i?Math.max(0,t===2?o:-o)*r:0;e.fx[t]=n.rest[t]+(i?.05+(t===3?.07:0):t?.13:.09)*r,e.fy[t]=.045*a,e.fc[t]=i?-.35*r:1.15*r,e.fp[t]=-.35*a}e.shrug=1,e.perk=1,e.whisk=1,e.rise=-.62,e.arc=.17,e.hook=.1,e.lash=.85,e.beat=13,e.tip=1}},{name:`pounce`,on:[`pounce`],rate:26,out:26,pose(e,t,n){p5(e,t,n,!0)}},{name:`flinch`,on:[`flinch`],rate:26,out:8,pose(e,t,n){let r=n.on,i=J(0,.1,r)*(1-.5*J(.5,.75,r)),a=t.near;e.x-=.04*i,e.y=.03*i,e.pitch=.1*i,e.flex=.5*i,e.roll=0,e.neck=-.72,e.head=-.2,e.yaw=.85*i,e.tilt=.12*i,e.jaw=.72*i*(1+.05*Ex(r)),e.lids=.62;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?-.03:.13)+(t%2?.05:0),e.fy[t]=0,e.fc[t]=t<2?.05:-.1,e.fp[t]=0;e.fy[a]=.07*i,e.fc[a]-=.7*i,e.fp[a]=-.5*i,e.flat=1,e.wide=.4,e.claws=.6,e.whisk=-.6,e.lick=i,e.rise=1,e.arc=.06,e.hook=-.12,e.lash=.4,e.beat=16,e.tip=.4,e.puff=1+.38*i,e.shrug=.5}},{name:`tobox`,on:[`tobox`],rate:7,pose(e,t,n){e.y-=.02,e.pitch+=.02,e.neck=.02+.04*Math.sin(n.phase*2*bl)*n.move,e.head=-.05,e.yaw=.3,e.lids=1.15,e.jaw=0,e.perk=1,e.whisk=.8,e.rise=1.32,e.arc=.05,e.hook=.42,e.lash=.22,e.beat=5,e.tip=.8}},{name:`burst`,on:[`burst`],rate:18,out:7,pose(e,t,n){let r=n.on,i=i5(r,.8),a=J(0,.22,r);e.y=q(-.12,.02,a),e.pitch=.12*i,e.flex=.12*i,e.neck=-.1,e.head=.36*i,e.yaw=.45,e.jaw=1.12*i,e.lids=.8;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?.05:-.02)+(t%2?.06:0),e.fy[t]=e.fp[t]=0,e.fc[t]=.05;e.flat=i,e.lick=i,e.whisk=.6*i,e.claws=i,e.rise=.35,e.arc=.1,e.hook=.14,e.lash=1,e.beat=11,e.tip=.3,e.puff=1+.3*i,e.shrug=.8*i}},{name:`air`,on:[],rate:17,out:24,pose(e,t,n){p5(e,t,n,!1)}}];function u5(e,t,n,r,i){let a=1-(1-r)**2.4,o=t.near,s=1-o,c=1-i,l=J(.45,1,r);e.x+=q(-.13,.17,J(0,.55,r))*c,e.y=q(-.075,-.115,a)*(.25+.75*c),e.pitch=q(.43,-.13,a)*c,e.flex=-.1*a*c,e.roll=0,e.neck=q(.02,-.95,a)*q(1,.6,i),e.head=-.04,e.yaw=q(.42,.18,a),e.jaw=.6*(1-l)*c,e.lids=.75;for(let t=0;t<4;t++)e.fy[t]=e.fp[t]=0,e.fc[t]=t<2?-.1*c:-.25*a*c;e.fx[s]=n.rest[s]-.02*c,e.fx[2]=n.rest[2]+.03*c,e.fx[3]=n.rest[3]+.05+.04*c,i?(e.fx[o]=q(n.rest[o]+.42,n.rest[o]-.01,J(.2,.9,i)),e.fy[o]=.055*Math.sin(Math.PI*J(.2,.9,i)),e.fc[o]=q(.95,0,i)):(t.leg(e,o,q(r5[0],.92,a),q(r5[1],1,J(0,.4,r)),q(r5[2],.95,a),q(r5[3],0,a)),e.fy[o]=Math.max(0,e.fy[o])),e.over[o]=q(r5[4],-.12,J(.05,.75,r))*c,e.claws=1-J(.1,.5,i),e.flat=q(1,.25,i),e.whisk=.6*c,e.lick=.5*c*(1-l),e.rise=q(-.1,-.35,i),e.arc=.1,e.hook=.18,e.lash=.8,e.beat=7,e.tip=.4,e.puff=1.1,e.shrug=q(1,.3,i)}let d5=[0,2,3,1];function f5(e,t,n){let r=n.on,i=J(0,.05,r)*(1-J(.2,.72,r)),a=J(.45,.55,r)*(1-J(.82,.98,r)),o=Math.sin(r*32)*a;e.x+=.03*i,e.y=-.19*i-.03,e.pitch=-.13*i,e.flex=.1*i,e.roll=.03*o,e.neck=q(-.45,-.95,i),e.head=.08*i-.12*a,e.yaw=.35+.34*o,e.tilt=.16*o,e.jaw=.25*i,e.lids=q(.72,.3,a);for(let t=0;t<4;t++){let a=.3+.11*d5[t],o=J(a,a+.2,r);e.fx[t]=n.rest[t]+(t<2?.1:.08)*J(0,.05,r)*(1-o)+(t%2?.05:-.01),e.fy[t]=.04*Math.sin(Math.PI*o),e.fp[t]=-.4*Math.sin(Math.PI*o),e.fc[t]=t<2?.55*i:-.4*i}e.claws=J(.35,.1,r),e.wide=.55*i+.5*a,e.flat=.5*i,e.whisk=.2,e.rise=q(-.3,.45,i),e.arc=.1,e.hook=.1,e.lash=.45,e.beat=5,e.tip=.5,e.shrug=.3+.9*i}function p5(e,t,n,r){let i=K(n.p.vy/t.r.size*.26,-1,1),a=J(0,.95,i),o=J(0,.95,-i),s=1-a-o,c=(e,t,n)=>e*a+t*s+n*o;e.x=e.y=0,e.pitch=c(.44,.02,-.42),e.flex=c(-.2,-.1,.24),e.roll=0,e.neck=c(-.35,-.5,-.25),e.head=c(.05,0,0),e.yaw=.22,e.jaw=r?c(.05,.3,.7):0,e.lids=1.1;for(let n=0;n<4;n++){let r=n===t.near||n===t.near+2?0:1;n<2?t.leg(e,n,c(1.35,1.45,.95)-r*.22,c(.86,1,1),c(1,1.2,1.15),c(.2,.75,1)):t.leg(e,n,c(-.95,-1.12,.3)+r*.2,c(1,.94,.62),c(-1,-1.2,-.15),c(-1.5,-1.6,-.5))}e.claws=r?c(.3,.8,1):0,e.flat=r?.75:.2,e.whisk=.4,e.lick=r?.6*(1-a):0,e.rise=c(-.35,.05,.75),e.arc=.04,e.hook=.05,e.lash=.2,e.beat=6,e.tip=.5,e.puff=1.1}function m5(e,t,n,r){let i=t.box||3,a=n.t,o=n.on,s=J(1.6,3.4,o),c=1-J(.15,.8,o),l=Math.sin(a*4.6)*(1-r),u=a5(a);e.jaw=e.tongue=0,e.pitch=[0,.05,.05,0][i];let d=1-r;e.flex=[0,.22,.26,.3][i],e.x=0,s5(e,t,n,[0,-.09,-.1,-.13][i]+.0015*u+.07*c),e.x+=[0,.05,.02,0][i]+.004*l,e.roll=.03*Math.sin(o*11)*c,e.bend=.05,e.neck=q(-.3,-.74,r)+.012*u,e.head=q(-.03,-.1,r),e.yaw=q(1.2,1.28,r)-.38*t.ahead*d,e.neck+=.16*t.higher*d;for(let t of[0,1])e.fx[t]=[0,.12,.2,.36][i]-.03*t,i===1&&(e.fy[t]=.05,e.fc[t]=-.2,e.fx[t+2]=-.1+.05*t,e.fy[t+2]=.05);let f=.045*t.glance;e.x+=f,i>1?c5(e,t,n,Math.max(0,l),f):e.splay=0,e.tilt=q(.05+.05*Math.sin(a*.7),.16,r);{let n=t.glance;e.neck+=.28*n,e.head+=.1*n,e.yaw+=.3*n,e.tilt-=.1*n}e.chin=0,e.lids=q(q(1.1,.46,s),0,r),e.perk=q(.9,.3,s)*(1-r)+.8*t.glance,e.wide=.1*s+.2*r-.15*t.glance,e.claws=.45*Math.max(0,l),e.whisk=.1,e.round=1.3,e.wrap=.03,e.rise=-.1,e.arc=e.hook=0,e.drape=1,e.lash=.14,e.beat=1.6,e.tip=1}let h5=()=>/* @__PURE__ */ new Float64Array(9),g5=h5(),_5=h5(),v5=h5(),y5=h5(),b5=(e,t,n,r)=>{let i=Math.cos(t),a=Math.sin(t),o=Math.cos(n),s=Math.sin(n),c=Math.cos(r),l=Math.sin(r);return e[0]=i*o,e[1]=i*s*l-a*c,e[2]=i*s*c+a*l,e[3]=a*o,e[4]=a*s*l+i*c,e[5]=a*s*c-i*l,e[6]=-s,e[7]=o*l,e[8]=o*c,e},x5=(e,t,n)=>{for(let r=0;r<9;r+=3)for(let i=0;i<3;i++)e[r+i]=t[r]*n[i]+t[r+1]*n[i+3]+t[r+2]*n[i+6];return e},S5=(e,t,n,r=0)=>x5(e,b5(g5,0,t,0),b5(_5,n,0,r)),C5=(e,t)=>{for(let n of e.world?.entities??[])if(n.kind===`catbox`&&n.state===`taken`&&Math.abs(n.x-t.x)<1.5)return n.def.size;return 0};var w5=class extends vf{now=``;before=``;box=0;near=0;glance=0;ahead=0;higher=0;plume=[];long=[];low=[];up;aside;beats=0;lugs;back;out;twitches=[2,3.4];blades;claw;whiskers;fangs;legs;born=!0;search=0;heard=0;mild=0;facing=0;constructor(e,t){super(e,{pant:0,sitAfter:0,wag:0,...t}),this.K=new wx;let n=t=>[e.i(`${t}R`),e.i(`${t}L`)];this.layers=new wd([],l5.map(e=>({name:e.name,rate:e.rate,out:e.out,want:t=>e.name===`air`?t.grounded||t.state===`pounce`?0:1:+!!e.on.includes(t.state),pose:(t,n)=>e.pose(t,n.q,n)})),new wx);for(let t=1;e.i(`tail${t}`,!0)>=0;t++)this.plume.push(e.i(`tail${t}`));let r=e.bind;this.plume.forEach((e,t)=>{let n=this.plume[Math.min(t,this.plume.length-2)],i=n+1,a=r[i*3]-r[n*3],o=r[i*3+1]-r[n*3+1];this.long.push(Math.hypot(a,o)),this.low.push(Math.asin(o/Math.hypot(a,o)))}),this.up=this.plume.map((e,t)=>new Cl(0,110-t*9,15-t*.9)),this.aside=this.plume.map((e,t)=>new Cl(0,100-t*8,14-t*.8)),this.lugs=n(`ear`),this.back=[0,1].map(()=>new Cl(0,260,21)),this.out=[0,1].map(()=>new Cl(0,240,20)),this.blades=n(`blade`),this.claw=n(`claws`),this.whiskers=n(`whisk`),this.fangs=e.i(`fangs`),this.legs=[...n(`f1`),...n(`h1`)]}update(e,t,n,r){let i=this.K,a=this.r,o=e.facing,{look:s,excited:c,state:l}=e,u=l===`happy`&&!!t.film;this.near=o>0?0:1;let d=!this.heard;this.heard=u?this.heard+n:l===`sleep`&&c?4-4*c:0,u&&(e.state=`sleep`);let f=this.heard,p=Tx.includes(e.state);this.glance=J(.3,1.15,f)*(1-J(2.5,3.9,f)),f&&d&&(this.out[this.near].v+=8,this.back[this.near].v-=6),e.state!==this.now&&(this.before=this.now,this.now=e.state,this.search=0),p&&(this.search-=n)<0&&(this.search=.5,this.box=C5(t,r)),i.calm();{let e=p&&s&&!u?K(s.x*o/5,-1,1):0,t=p&&s&&!u?K(s.y/4,0,1):0;this.ahead=Y(this.ahead,e,1.8,n),this.higher=Y(this.higher,t,1.8,n)}if(e.excited=0,p&&(e.look=null),super.update(e,t,n,r),a.tz[a.i(`body`)]-=o*i.inset,a.tz[this.plume[0]]=o*i.inset,e.excited=c,e.look=s,this.mild>.01){let e=this.mild*a5(t.t);for(let[t,n]of o5){let r=a.i(t)*3;a.sc[r+1]*=1+n*e,a.sc[r+2]*=1+.8*n*e}}a.fk(a.i(`body`)),this.head(o);for(let e=0;e<4;e++)i.over[e]>.01&&(S5(y5,-o*i.over[e],a.wa[this.legs[e]]),this.pose(this.legs[e],y5));this.swish(i,e,n,o),this.listen(i,n,t.t),this.small(i,n,t.t),this.gaze(i,e,t,n,o,p),e.state=l,this.born=!1}world(e,t){let n=this.r;b5(t,n.rz[e],n.ry[e],n.rx[e]);for(let r=n.parent[e];r>=0;r=n.parent[r])x5(v5,b5(g5,n.rz[r],n.ry[r],n.rx[r]),t),t.set(v5);return t}P=h5();pose(e,t){let n=this.r,r=this.world(n.parent[e],this.P),i=(e,n)=>r[e]*t[n]+r[e+3]*t[n+3]+r[e+6]*t[n+6];n.ry[e]=-Math.asin(K(i(2,0),-1,1)),n.rx[e]=Math.atan2(i(2,1),i(2,2)),n.rz[e]=Math.atan2(i(1,0),i(0,0))}head(e){let t=this.r,n=t.i(`head`),r=t.i(`neck`),i=t.ry[r]+t.ry[n];this.facing=.12-e*i,S5(y5,i,t.wa[n],e*this.K.tilt),this.pose(n,y5)}swish(e,t,n,r){let i=this.r,a=this.plume.length-1,o=this.plume[0];this.beats+=e.beat*n,i.fk(o,o);let s=i.wy[o],c=i.wx[o],l=0,u=0,d=e.rise,f=e.round,p=t.grounded?0:K(-t.vy/i.size,-4,4)*.09,m=t.grounded?t.slope*r:0,h=t.grounded?.052:-9,g=q(1,e.puff,1);i.scale(o,g),this.plume.forEach((t,o)=>{let g=o/a,_=e.lash*q(.35+.65*g,g**1.6,e.tip),v=this.beats-o*.62;o&&(d+=e.arc*(1-g)+e.hook*g,f=Math.min(3.05,f+e.wrap+e.drape*(n5[o]??0)));let y=t5[o]??-1.45,b=this.up[o],x=this.aside[o],S=q(d,y,e.drape)+.62*_*Math.sin(v)+p*(.4+g),C=r*f+.75*_*Math.cos(v*.5+.6);this.born&&(b.reset(S),x.reset(C));let w=b.step(S,n),T=x.step(C,n),E=this.long[o],D=h+m*(c-E)+.012*Math.sin(g*Math.PI);if(s+E*Math.sin(w)<D){let e=Math.asin(K((D-s)/E,-1,1));w<e&&(w=e,b.x=q(b.x,e,.4))}s+=E*Math.sin(w),c-=E*Math.cos(w)*Math.cos(T);let O=this.low[o]-w;if(!o)this.pose(t,S5(y5,T,O));else{let e=T-u,n=Math.sin(e),r=Math.cos(e),a=Math.sin(O),o=Math.cos(O);i.ry[t]=Math.asin(K(n*o,-1,1)),i.rx[t]=Math.atan2(n*a,r),i.rz[t]=Math.atan2(a,r*o)-l}l=O,u=T})}listen(e,t,n){let r=this.facing,i=J(.75,.95,r),a=(1.2*K(r,0,.8)*(1-i)-.7*i*(1-J(1.2,1.5,r)))*(1-e.flat);this.lugs.forEach((r,i)=>{let o=i?-1:1,s=this.r;this.twitches[i]-=t,this.twitches[i]<0&&(this.twitches[i]=1.8+xl(n*5.3+i*.37)*5,this.out[i].v+=7*(1-e.flat),this.back[i].v+=3*(1-e.flat)),this.born&&(this.back[i].reset(0),this.out[i].reset(e.wide));let c=this.back[i].step(e.flat*.75-.13*e.perk+.1*e.wide,t),l=this.out[i].step(e.flat*.95+e.wide*.6-.05*e.perk,t);s.rz[r]=c,s.rx[r]=o*l,s.ry[r]=o*(.35*l-.12*e.perk-(i===this.near?0:a))})}small(e,t,n){let r=this.r,i=1-Math.exp(-t*16),a=this.beats;for(let t=0;t<2;t++){let o=this.blades[t],s=e.fx[t]-(this.bindX(t)+e.x),c=(1-J(.004,.03,e.fy[t]))*(1-K((s+.03)**2/.07,0,1));r.ty[o]+=(.014*c+e.shrug*(.042*c+.006)-r.ty[o])*i,r.tx[o]+=(K(-s,-.2,.2)*.12-r.tx[o])*i,r.scale(this.claw[t],Math.max(.05,e.claws*(e.fy[t]>.02||t===this.near?1.35:.7)));let l=this.whiskers[t],u=t?-1:1;r.ry[l]=u*.55*e.whisk,r.rz[l]=.12*e.whisk+.015*Math.sin(a*7+t)+.016*this.mild*Math.sin(n*157+t)}let o=Math.max(.05,J(.06,.24,e.jaw));r.scale(this.fangs,o);let s=r.i(`tongue1`),c=r.i(`tongue2`),l=e.lick;l>.01&&(r.scale(s,.12+.78*l,.06+.84*l,.6+.35*l),r.rz[s]=.12*l,r.rz[c]=.4*l,r.ry[c]=r.rx[c]=0,r.scale(c,1))}gaze(e,t,n,r,i,a){let o=this.face,s=this.heard;if(this.mild=Y(this.mild,+!!a,a?1.4:14,r),o.glow*=1-.55*this.mild,o.lids2=s?.34*J(.2,.45,s)+.3*J(.65,1,s)-.64*J(2.1,2.85,s):void 0,!a){t.state!==`tobox`&&(o.lids=e.lids);return}let c=xl(n.t/6.2),l=J(.02,.1,c)*(1-J(.17,.32,c));o.lids=e.lids*(1-l),t.look&&(o.lookX=Y(o.lookX,K(t.look.x*.12,-.5,.5)*(s?2:1),6,r),o.lookY=Y(o.lookY,K(t.look.y*.1,-.3,.3),6,r))}};let T5=.292,Q=new xu([.39,.72],-.02,T5),E5={rows:[[-.16,.1,-.24,.3],[0,.22,-.32,.42],[.16,.3,-.37,.485],[.3,.332,-.38,.505],[.44,.32,-.37,.495],[.56,.265,-.355,.465],[.66,.168,-.345,.415],[.735,.062,-.34,.345],[.785,-.02,-.33,.22]],muzzle:[[.6,.12,-.25,.15],[.7,.062,-.28,.115],[.78,.005,-.305,.1],[.845,-.055,-.325,.09],[.895,-.108,-.33,.082],[.928,-.15,-.32,.072]],lip:[],nose:[[.938,-.222],[.034,.042,.062]],eye:[.735,0,.225],zygoma:[[.7,-.13,.22],[.42,-.1,.41],.06],roll:[[.62,-.355,.02,.18],[.7,-.355,.035,.165],[.79,-.348,.05,.13],[.875,-.343,.055,.09],[.935,-.33,.045,.04]],jaw:[[.44,-.3,-.42,.11],[.54,-.33,-.445,.135],[.64,-.348,-.46,.128],[.735,-.357,-.474,.112],[.815,-.36,-.486,.102],[.878,-.354,-.474,.08]],tongue:[[.46,-.37,.02,.07],[.56,-.36,.025,.085],[.66,-.36,.027,.09],[.74,-.363,.025,.085],[.79,-.37,.018,.06]]},e7=Q.p(.26,.2,.33),t7=.094,n7=[[`fangs`,`head`,Q.p(.865,-.35)]];for(let[e,t]of[[`R`,1],[`L`,-1]])n7.push([`blade${e}`,`chest`,[.2,.63,.06*t]],[`claws${e}`,`f4${e}`,[.27,.045,t7*t]],[`whisk${e}`,`head`,[Q.p(.865,-.3)[0],Q.p(.865,-.3)[1],.03*t]]);let r7={body:[-.03,.53],hips:[-.2,.56],chest:[.1,.56],neck:[.25,.61],head:Q.at,jaw:Q.p2(.36,-.2),tongue:[Q.p2(.53,-.37),Q.p2(.71,-.36)],fore:[[.26,.5],[.18,.345],[.205,.13],[.225,.042]],foreZ:t7,hind:[[-.3,.52],[-.185,.335],[-.405,.19],[-.385,.042]],hindZ:.098,tail:[[-.42,.6],[-.51,.592],[-.6,.582],[-.69,.572],[-.78,.562],[-.87,.553],[-.96,.545],[-1.05,.538],[-1.13,.532]],ear:e7,extra:n7},i7={at:[.325,.665],normal:[.83,.55]},a7=854536,o7=0xcbb29c,s7=8154197,c7=0xe4d4c2,l7=[`head`,`jaw`,`lip`,`corner`,`throat`,`pad`,`cheek`,`nose`],u7=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=Math.min(1,Math.max(0,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a)));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)};function d7(){let[[e,t],[n,r,i]]=E5.nose,[a,o,s]=E5.eye;return[Q.tube(`head`,E5.rows,{tag:`head`,k:.03,box:2.25,cap:[.6,.35],steps:8}),Q.tube(`head`,E5.muzzle,{tag:`head`,k:.018,box:2.3,cap:[.5,.4],steps:8,axis:-.2}),Q.tube([[`head`,.2],[`jaw`,.85]],[[.1,-.2,-.41,.25],[.3,-.25,-.445,.24],[.46,-.3,-.455,.2],[.58,-.33,-.46,.155],[.68,-.345,-.458,.12]],{tag:`throat`,k:.025}),...W(Q.ell(`head`,[.34,-.17,.43],[.2,.21,.15],{k:.04,tag:`cheek`}),Q.ell(`head`,[.54,-.2,.28],[.17,.15,.15],{k:.035,tag:`cheek`}),oc(`head`,Q.p(...E5.zygoma[0]),Q.p(...E5.zygoma[1]),.05*T5,.075*T5,{k:.03,tag:`head`}),Q.ell(`head`,[.27,.25,.27],[.15,.13,.13],{k:.04,tag:`head`,e:[.35,0,0]}),Q.ell(`head`,[a-.075,.09,.2],[.09,.04,.1],{k:.035,tag:`head`,e:[.35,.35,-.7]}),Q.ell(`head`,[a+.075,o-.01,s+.02],[.075,.07,.09],{k:.02,sub:!0}),Q.ell(`head`,[.862,-.325,.083],[.1,.096,.1],{k:.016,tag:`pad`,e:[0,-.3,-.1]}),Q.ell(`head`,[.76,-.31,.15],[.12,.088,.088],{k:.024,tag:`pad`,e:[0,-.45,-.05]}),Q.tube([[`head`,0],[`jaw`,1]],[[.6,-.31,-.36,.02,.165],[.625,-.335,-.38,.018,.16],[.65,-.36,-.4,.014,.15]],{tag:`corner`,k:.008,soft:.012})),U(`head`,Q.p(e,t),Q.r(n*1.05,r,i),{e:Q.e(-.35),k:.006,tag:`nose`}),U(`head`,Q.p(e-n*.3,t+r*.45),Q.r(n,r*.55,i*1.02),{e:Q.e(-.5),k:.006,tag:`nose`}),...W(Q.ell(`head`,[e+n*.75,t-r*.3,i*.62],[n*.6,r*.28,i*.26],{k:.004,sub:!0,tag:`nose`,e:[.5,0,0]})),oc(`head`,Q.p(.968,-.255),Q.p(.958,-.39),.0016,.0022,{k:.004,sub:!0,tag:`pad`})]}let f7=[H([[`rump`,0],[`belly`,.5],[`ribs`,1]],[[-.25,.6,.08,.08,.085],[-.12,.6,.097,.08,.095],[0,.6,.102,.08,.1],[.13,.6,.098,.08,.1]],{k:.05,tag:`trunk`,soft:.09}),U(`ribs`,[.3,.505,0],[.12,.165,.158],{k:.06,tag:`trunk`,e:[0,0,.3]}),U(`neck`,[.375,.58,0],[.09,.1,.135],{k:.06,tag:`neck`}),H([[`belly`,0],[`ribs`,.6]],[[-.26,.43,.05,.06,.09],[-.1,.4,.05,.075,.1],[.06,.385,.05,.075,.1],[.2,.39,.05,.06,.09]],{k:.05,tag:`trunk`}),...W(H([[`f1R`,0],[`f2R`,.25],[`f2R`,.8]],[[.15,.41,.03,.045,.034,t7],[.155,.33,.028,.05,.03,t7],[.172,.25,.022,.034,.022,t7],[.19,.18,.016,.02,.016,t7]],{k:.025,tag:`leg`,soft:.02}),H([[`hips`,0],[`hamR`,.3],[`h1R`,.8]],[[-.4,.57,.05,.05,.06,.07],[-.4,.48,.055,.075,.062,.085],[-.37,.38,.05,.07,.052,.095],[-.36,.28,.04,.04,.034,.1]],{k:.035,tag:`leg`,soft:.03}),U(`bladeR`,[.155,.638,.06],[.14,.072,.04],{k:.05,tag:`trunk`,soft:.07,e:[.35,0,-.22]}))],p7=[[.13,-.1],[.125,.05],[.09,.17],[.04,.28],[-.025,.385],[-.105,.47],[-.2,.55],[-.247,.43],[-.272,.31],[-.274,.18],[-.25,.06],[-.2,-.05],[-.1,-.14],[.03,-.16]],m7=.7,h7=Math.cos(m7),g7=Math.sin(m7),_7=W(cc(`earR`,e7,p7.map(([e,t])=>[e*T5/g7,t*T5]),.013,{e:[0,m7,0],fold:5,tag:`ear`,k:.012,sharp:!0})),v7=e=>{let t=e.x-e7[0],n=Math.abs(e.z)-e7[2],r=(t*h7-n*g7)*g7/T5,i=(e.y-e7[1])/T5,a=9;for(let e=0;e<p7.length;e++)a=Math.min(a,u7(r,i,p7[e],p7[(e+1)%p7.length]));return[r,i,a]},y7=e=>{for(let t=1;t<=6;t++)if(e<=p7[t][1]){let[n,r]=p7[t-1],[i,a]=p7[t];return n+(i-n)*Math.max(0,e-r)/(a-r)}return p7[6][0]},b7=(e,t,n)=>{let[r]=Q.uvw(e,t,n),i=G(.06,.2,t)*(e>.3&&t>.55?G(.1,-.45,r):1);return i?.012*i*(hc(e*14+t*6,t*12,n*18)*.7+hc(e*34,t*24,n*42)*.4):0},x7=e=>{if(e.tag===`tail`)return[-1,-.25+.2*e.ny,.35*e.nz];if(e.tag===`leg`)return[-.45,-1,0];if(e.tag===`paw`||e.tag===`toe`)return[.5,-1,0];let t=G(.05,.6,e.nx)*G(.16,.26,e.x),n=.3+.7*Math.max(G(.8,.1,e.ny),e.tag===`neck`?.6:0);return[-1+.9*t+(e.tag===`neck`?.35:0),-n-.4*t,.15*e.nz]},S7=(e,t,n,r)=>{let i=G(.12,.35,Math.abs(r)),a=G(0,-.25,n);return[-1,.75*G(.55,.8,t)*(1-a)-.55*a-.25*i,Math.sign(r)*(.25+.9*i+.5*a)]},C7=(e,t,n,r,i=0)=>{let a=Math.hypot(t[0],t[1])||1,o=t[0]/a,s=t[1]/a,c=e.x*o+e.y*s,l=e.y*o-e.x*s;return hc(c*n+i,l*r,e.z*r+i*1.7)},w7=(e,t)=>{e.set(0xcc976c,.024,.25).mix(o7,G(0,.35,t),.026).mix(c7,G(.35,.7,t),.03).mix(0xfff3ec,G(.7,1,t),.034)},T7=(e,t)=>{e.set(s7,.02,.25).mix(o7,.4*G(0,.7,C7(e,t,7,18,31)),.024).shade(.5+.26*G(-.4,.7,C7(e,t,22,50,7)))},E7=[[.9,.5,.022,.028,-.035,.285,-.055,.22],[.96,.3,.02,.03,-.034,.21,-.042,.12],[1,.7,.032,.026,-.07,.21,-.078,.14],[.94,.68,.043,.034,-.068,.14,-.064,.07],[.82,.55,.034,.036,-.06,.06,-.062,-.03],[.7,.4,.03,.05,-.066,-.04,-.086,-.13],[.92,.12,.028,.03,-.09,-.16,-.106,-.21],[.9,.92,.02,.036,-.1,.12,-.14,.05],[.8,.14,.045,.06,-.13,.185,-.2,.17],[.76,.24,.045,.07,-.2,.17,-.31,.125],[.9,.74,.036,.042,-.155,.102,-.3,.084],[.78,.66,.03,.065,-.3,.095,-.41,.045],[1.05,.92,.032,.05,-.33,.02,-.43,-.03],[1.08,.74,.032,.036,-.16,-.095,-.29,-.13],[.86,.2,.036,.06,-.18,-.155,-.31,-.185],[.74,.66,.05,.08,-.35,-.06,-.44,-.12],[.7,.54,.06,.13,-.3,-.2,-.46,-.17],[.7,.78,.024,.05,-.16,-.255,-.26,-.255],[.52,.4,.12,.18,-.54,-.04,-.58,-.32],[1.12,.96,.098,.022,-.118,-.372,-.165,-.362],[.72,.95,.024,.03,0,-.46,-.02,-.46],[.54,.5,.01,.06,.18,.115,.29,.125],[.6,.55,.016,.07,.28,.12,.43,.045],[.82,.8,.02,.05,.34,.015,.45,-.035],[.68,.6,.026,.06,.3,-.095,.43,-.1],[.54,.55,.045,.085,.28,-.165,.43,-.165],[.66,.55,.014,.045,.16,-.15,.3,-.13],[.76,1,.022,.045,.12,-.272,.28,-.245],[.48,.4,.1,.16,.54,0,.64,-.2],[.42,.45,.04,.1,.42,-.23,.62,-.3],[.5,.7,.03,.07,.01,-.06,0,-.17]],e9=[[.012,-.135,-.05,-.155,-.12],[.013,-.155,-.12,-.2,-.2],[.014,-.17,-.225,-.26,-.215],[.008,-.12,.1,-.125,.03]],t9=(e,t)=>(t=Math.min(1,Math.max(0,t)),e.mix(a7,G(.66,.84,t),.007,.12),e.mark=t<.84?t:Math.max(0,.84-(t-.84)*9),t);function n9(e){let[t,n,r]=Q.uvw(e.x,e.y,e.z),i=Math.abs(r),a=e.tag,o=l7.includes(a)&&t>-.05;if(a===`tooth`)return e.set(0xefe6d2,.5,.6),0;if(a===`claw`)return e.set(0xd9cdb8,.42,.6),0;if(a===`tongue`)return e.set(0xcf7f86,.02,.7).shade(.75+.25*G(0,.012,Math.abs(e.z))).mix(7351350,.8*G(.66,.52,t),.04),0;if(a===`ear`)return a9(e);if(!o){let t=x7(e),n=.55*C7(e,t,5,24)+.45*C7(e,t,11,46,3),r=hc(e.x*5.2+4,e.y*6.5,e.z*6+1),i=1-G(.14,.28,e.x)*G(.66,.5,e.y),o=.34+.12*G(.12,-.12,e.x);cd(e,...t),T7(e,t),a===`tail`?o=.03:a===`leg`?o=.1+.3*G(.22,.46,e.y):a===`paw`||a===`toe`?o=.24:o*=i*(1-.5*G(.38,.3,e.y))*(e.z<0?1-.35*G(-.02,.1,e.x):1);let s=G(.075,.02,Math.hypot((e.x-.33)*1.3,e.y-.575,(e.z-.135)*.8));return s&&(e.mix(o7,.8*s,.024).mix(c7,s*(.4+.4*n),.03),o=Math.max(o,.95*s)),t9(e,.94-.74*o-(.26*r+.24*n)*G(0,.3,o))}let s=S7(e,t,n,r),c=Math.hypot(n+.18,r),l=Math.atan2(r,n+.18),u=.6*hc(c*5+t*2,l*5.5,1)+.4*hc(c*11+t*4,l*17,9);cd(e,...s,.62+.38*G(.5,.15,t));let d=0,f=1e-6,p=0;for(let[e,t,i,a,o,s,c,l]of E7){let m=u7(r,n,[o,s],[c,l]),h=e*G(i+a,i-a,m+.014*u);d=Math.max(d,h),f+=h*h*h,p+=t*h*h*h}for(let[e,t,i,a,o]of e9)d*=1-.75*G(e+.012,e-.008,u7(r,n,[t,i],[a,o])+.008*u);d*=G(-.1,.2,t)*(a===`throat`?.4:1),w7(e,p/f+.16*hc(c*9,l*30,5)),d<.25&&e.mix(s7,G(.25,.05,d),.016);let m=hc(c*8+3,l*24,4),h=a===`pad`||a===`jaw`,g=t9(e,Math.min(.82,.93-.84*Math.min(d,.5)-(h?.8:.46)*Math.max(0,d-.5)-.06*u+(h?.05:.11)*m*G(.15,.45,d)));return r9(e,t,n,r,i),g}function r9(e,t,n,r,i){let[[a,o],[s,c,l]]=E5.nose,u=.0055,d=(n-o)/c,f=1,p=1117195,m=.007,h=.5;e.tag===`corner`&&(f=-.0055),(e.tag===`pad`||e.tag===`head`)&&e.ny<-.45&&t>.6&&(f=Math.min(f,(e.ny+.72)*.02)),e.tag===`jaw`&&t>.6&&(f=Math.min(f,(X(E5.jaw,t)-.012-n)*T5)),e.tag===`jaw`&&t<.872&&i<.74*X(E5.jaw,t,3)&&n>X(E5.jaw,t)-.05&&(e.nx<.3||e.ny>.5)&&(f=-.0055,p=t>.55?0xa05a58:6040108,m=.012,h=.7);let g=l*(1.12-.42*G(.35,-1,d)),_=(Math.max(Math.hypot(Math.max(0,i/g-.35)/.65,Math.max(0,Math.abs(d)-.2)/.85),0)-1+1.4*Math.max(0,a-s*.9-t)/s)*c*T5;if(_<f&&(f=_,p=1314831,m=.007,h=.75),d<-.7&&t>.93&&e.tag!==`jaw`&&(f=Math.min(f,(i-.008)*T5)),f<u){let t=G(u,-.0022,f);e.mix(p,G(.6*u,-.0055*.6,f),m,h);for(let n=0;n<3;n++)e.lie[n]*=1-t;e.mark*=1-t}d>-1.2&&t>a-s&&e.mix(393987,G(1.2,.7,Math.hypot((d+.3)/.36,(i-l*.66)/(l*.3)))*G(a-s*.4,a+s*.3,t),.004,.1)}let i9=[[-.012,-.222,.024,.018,.2],[-.018,-.246,.017,.021,0],[.006,-.205,.008,.017,.4],[-.033,-.208,.008,.016,-.6],[-.024,-.27,.0105,.015,.35],[-.034,-.292,.0075,.024,.3],[-.04,-.326,.005,.024,.1]].map(([e,t,n,r,i],a)=>{let o=Q.p(.88,t,e),s=Q.p(1.88,t,e),c=Q.p(.88,t+1,e);return{shell:2,from:o,dir:[s[0]-o[0],s[1]-o[1],s[2]-o[2]],r:n*T5,along:[(c[0]-o[0])*r*Math.cos(i)/(n*T5),(c[1]-o[1])*r*Math.cos(i)/(n*T5),-Math.sin(i)*r/n],color:a>4?0xc99a88:0xe2ab8c,tone:.02,gloss:.6}});function a9(e){let t=Math.sign(e.z),n=G(.15,.45,g7*e.nx+h7*e.nz*t),[r,i,a]=v7(e);if(ud(e,(1-a/.035)*G(.6,.35,i)),n<.5)return cd(e,-.2,1,.45*t),e.set(o7,.02,.25),t9(e,.86-.3*Math.max(0,C7(e,[0,1,0],14,40))*G(.4,.1,i));cd(e,.2,.55,t,.25);let o=r-y7(i),s=G(.34,.02,-o+.25*Math.max(0,i-.1))*G(.55,.2,i),c=G(.04,.012,a),l=Math.max(.12+.86*s,.95*G(.12,-.04,i),c);return e.set(4995123,.016,.3).mix(8413274,.75*G(.05,.35,i)*G(.02,.09,a),.02).mix(2759448,.8*G(.16,-.08,i),.009),t9(e,l)}let o9=(e,t=.52)=>{n9(e)+.3*e.noise(120,120,120,3)>t?e.set(a7,.007,.12).mix(2892313,.8*G(.1,.8,e.noise(70,70,70,11)),.008):l7.includes(e.tag)||e.shade(.8)},s9=(e,t,n)=>{e.shade(.8+.4*n+.25*t).mix(a7,.85*G(.15,.35,Math.abs(t-.3-.45*n)))},c9=(e,t)=>e>.02&&(t>-.03&&t<.004||e>.2&&Math.abs(t+.05)<.05),l9=e=>o9(e,.7),u9=(e,t,n)=>{let[,r,i]=p9(e);r>-.25&&Math.abs(i)<.4?e.shade(.88+.2*n+.1*t):s9(e,t,n)},d9={joints:4,edge:.3,deep:.1,hug:.2,spread:.012},f9={...d9,joints:5,hug:0,follow:!1},p9=e=>Q.uvw(e.x,e.y,e.z),m9=[...[[3800,.46,.75,d9],[1900,.3,.46,{...d9,follow:!1}]].map(([e,t,n,r])=>Z(e,0,o9,x7,e=>e.tag!==`trunk`||o4(i7,e)?0:.11*G(-.6,0,e.ny),s9,r,{width:.042,lift:.06,mess:.18,within:[[-.55,t,-.25],[.4,n,.25]]})),Z(2900,0,o9,x7,e=>o4(i7,e)?0:e.tag===`neck`?.12-.045*G(.45,.85,e.ny):e.tag===`trunk`?.13*G(.18,.3,e.x)*G(.32,.42,e.y):0,s9,{...d9,joints:5,hug:0},{width:.05,lift:.15,mess:.24,within:[[.05,.3,-.25],[.5,.85,.25]]}),Z(950,0,o9,e=>[.3,-1,.25*e.nz],e=>e.nx<.1||e.tag===`leg`?0:.16*G(.36,.44,e.y),s9,f9,{width:.07,lift:.3,mess:.24,within:[[.24,.36,-.2],[.52,.68,.2]]}),Z(2600,0,o9,x7,e=>{let t=G(-.2,-.75,e.nx),n=G(-.3,-.8,e.ny);return e.tag===`trunk`?.1*n:e.tag===`leg`?(e.x>0?.09*G(.1,.22,e.y):.11*G(.16,.3,e.y))*t:0},s9,f9,{width:.09,lift:.22,droop:.2,mess:.25,within:[[-.5,.08,-.25],[.45,.6,.25]]}),Z(3e3,0,o9,e=>[-1,-.15+.3*e.ny,.5*e.nz],e=>e.tag===`tail`?.17*G(-.42,-.56,e.x)*(1-.6*G(-1,-1.12,e.x)):0,s9,{...d9,hug:0},{width:.05,lift:.24,mess:.22,within:[[-1.3,.3,-.25],[-.4,.8,.25]]}),Z(720,10,o9,x7,e=>e.y<.27?0:(.075+.03*G(.3,.45,e.y))*G(.75,.35,e.nx),s9,d9,{width:.08,lift:.07,mess:.18}),Z(1150,1,e=>o9(e,p9(e)[1]>-.12&&p9(e)[0]<.45?.25:.52),e=>{let[t,n,r]=p9(e);return e.tag===`neck`?x7(e):S7(e,t,n,r)},e=>{let[t]=p9(e);return e.tag===`neck`||t<.06?.13:e.tag===`throat`&&t<.42||t<.26?.1:0},s9,{...d9,joints:5,hug:.15},{width:.1,lift:.13,mess:.2}),Z(1e3,1,l9,e=>S7(e,...p9(e)),e=>{let[t,n,r]=p9(e),i=q(.7,.8,G(.08,.13,n));return e.tag===`neck`||e.tag===`throat`||t>i||c9(n,r)?0:.028*(.25+.75*G(i,i-.24,t))+.075*G(.6,.34,t)*G(.22,.02,n)*G(.18,.3,Math.abs(r))},u9,{...d9,hug:.2},{width:.15,lift:.11,mess:.1}),Z(420,2,l9,e=>S7(e,...p9(e)),e=>{let[t,n,r]=p9(e),[i,a,o]=E5.eye;return n<.03||c9(n,r)||Math.hypot(t-i,n-a,Math.abs(r)-o)*T5<.043?0:.014+.012*G(.82,.72,t)},u9,{...d9,joints:3,hug:.2},{width:.12,lift:.1,mess:.08,within:t3(Q,[.66,.82],[0,.3],.4)}),Z(900,3,o9,x7,e=>e.tag===`leg`?.036+.02*G(0,-.6,e.nx):e.tag===`paw`?.02*G(.28,.24,e.x):0,s9,{...d9,follow:!1},{width:.17,lift:.1,mess:.2}),Z(700,0,o9,x7,e=>e.tag===`leg`&&e.y>.1?.04+.03*G(0,-.6,e.nx):0,s9,{...d9,follow:!1},{width:.17,lift:.12,mess:.24,within:[[-.5,.08,-.25],[.45,.42,.25]]}),Z(700,8,e=>{a9(e),e.set(a7,.007,.2).mix(s7,.3*G(.2,.7,e.noise(150,150,150)),.02)},e=>[.35,.6,.9*Math.sign(e.z)],e=>{let[t,n]=v7(e),r=Math.sign(e.z);return g7*e.nx+h7*e.nz*r>.3&&n<.3&&t-y7(n)>-.07?.075:0},s9,{joints:4,edge:.3,hug:.1},{width:.07,lift:.1,mess:.3}),...[[760,-.42,.6,!1],[350,-1.3,-.42,!0]].map(([e,t,n,r])=>({count:e,within:[[t,0,-.3],[n,.9,.3]],width:.2,lift:.18,droop:.05,mess:.4,relief:0,bend:{joints:3,turn:.5,flat:.6,wave:.5,sides:1,roll:.25,blunt:.95,spread:.014,card:!0,follow:r},paint:e=>{o9(e),e.band=1},lay:x7,len:e=>o4(i7,e)?0:e.tag===`leg`?.03+.03*G(.2,.4,e.y):e.tag===`trunk`||e.tag===`neck`?.07:e.tag===`tail`?.09:0})),{shell:1,count:700,width:.2,lift:.25,droop:0,mess:.4,relief:0,bend:{joints:3,turn:.4,flat:.6,wave:.4,sides:1,roll:.25,blunt:.9,spread:.006,card:!0},paint:e=>{o9(e),e.band=1},lay:e=>S7(e,...p9(e)),len:e=>{let[t]=p9(e);return e.tag===`neck`||t>.8?0:.026*(.3+.7*G(.8,.55,t))+.02*G(.5,.2,t)}}],h9=[1,-1].flatMap(e=>[[0,.05,0],[.5,.042,.3],[-.6,.038,-.3],[.25,.034,.6],[-.3,.046,.2],[.8,.03,-.5],[-.9,.026,.3]].map(([t,n,r])=>{let i=(p7[6][0]+.02)*T5/g7,a=5*i*i,o=(o,s)=>[e7[0]+h7*i+g7*a+(-.4+.3*t)*n*o-.12*n*o*o,e7[1]+(p7[6][1]-.1)*T5+o*n,(e7[2]-g7*i+h7*a+(.3+.3*r)*n*o)*e,s];return{bones:e>0?`earR`:`earL`,pts:[o(0,.004),o(.45,.0026),o(1,3e-4)],color:a7,tone:.007,gloss:.2}})),g9=[1,-1].flatMap(e=>{let t=[],n=(n,r,i,a,o)=>{let s=Math.hypot(...r),c=Q.p(n[0],n[1],n[2]*e),l=(t,n)=>[c[0]+r[0]/s*i*t,c[1]+r[1]/s*i*t-a*i*t*t,c[2]+r[2]/s*i*t*e,n];t.push({bones:e>0?`whiskR`:`whiskL`,pts:[l(0,o),l(.35,o*.9),l(.7,o*.6),l(1,o*.12)],color:0xf6f3ee,tone:.55,gloss:.4})};for(let[e,t,r,i,a,o]of[[.89,-.275,.115,.1,.3,.2],[.865,-.295,.14,-.1,.12,.26],[.825,-.285,.17,-.35,.2,.25],[.845,-.335,.15,-.25,-.08,.29],[.805,-.335,.175,-.55,-.02,.27],[.825,-.365,.15,-.4,-.3,.25],[.88,-.35,.12,0,-.3,.2]])n([e,t,r],[i,a,1],o,.12,.0014);for(let[e,t,r,i,a,o]of[[.72,.13,.17,.35,1,.09],[.7,.125,.22,.05,.9,.11]])n([e,t,r],[i,a,.4],o,-.1,.0012);return t}),_9=[.135,.064,.061],v9=[.128,.057,.054],y9=W(...[[-.72,-.14,.4],[-.26,.05,.47],[.26,.05,.47],[.72,-.14,.4]].map(([e,t,n])=>U(`f4R`,[.2735+(t+.02)*_9[0],_9[1]*n,t7+e*_9[2]*1.03],[_9[0]*.31,_9[1]*n*1.06,_9[2]*.285],{tag:`toe`,k:.0015}))),b9=W(...[[-.72,-.14],[-.26,.05],[.26,.05],[.72,-.14]].flatMap(([e,t])=>{let n=.233+_9[0]*(.52+t),r=t7+e*_9[2];return[oc(`clawsR`,[n,.034,r],[n+.03,.038000000000000006,r*1.02],.0065,.005,{tag:`claw`,k:.003}),oc(`clawsR`,[n+.03,.038000000000000006,r*1.02],[n+.052,.014000000000000002,r*1.03],.005,.001,{tag:`claw`,k:.003})]})),x9=(e,t,n)=>Q.p(e,t,n),S9=(e,t,n,r,i)=>oc(e,t,n,r*T5,i*T5,{tag:`tooth`,k:.0012}),C9=W(S9(`fangs`,x9(.86,-.335,.078),x9(.878,-.56,.088),.034,.004),...[.014,.036].map(e=>S9(`fangs`,x9(.9,-.34,e),x9(.903,-.368,e),.009,.005))),w9=W(S9(`teeth`,x9(.86,-.39,.052),x9(.884,-.235,.064),.023,.004),...[.012,.03].map(e=>S9(`teeth`,x9(.886,-.38,e),x9(.892,-.335,e),.008,.005))),T9=()=>{let e=s4(Q,{...E5,nose:[[.925,-.22],[.12,.05,.06]]},r7,i7,{res:.0205,paint:n9,prims:[pu([[-.42,.575,.105,.1,.1],[-.35,.555,.18,.15,.148],[-.22,.54,.188,.165,.165],[-.06,.53,.158,.17,.172],[.09,.525,.15,.175,.176],[.21,.535,.162,.175,.165],[.29,.54,.13,.15,.14],[.335,.545,.1,.11,.11]],{cap:[.5,.5]}),...mu([[.12,.555,.15,.17,.165],[.21,.6,.14,.175,.16],[.29,.65,.122,.165,.158],[.36,.69,.098,.14,.142]],{cap:[1,.35]}),...d7(),...gu(r7,.036,_9),...c4(r7,.033,.235,v9),yu(r7,[.045,.058,.07,.078,.082,.08,.07,.052,.024]),...f7],pad:.014,displace:b7},[.0098,.0062,.0122],[.4,.5]),t=e[2],n=t.displace;return t.displace=(e,t,r)=>n(e,t,r)-.003*G(.77,.715,Q.uvw(e,t,r)[0]),e},E9=()=>({scale:3,turn:9,bones:fu(r7),sculpt:{shells:[...T9(),...u4(Q,E5,n9,.0066).slice(0,2),{res:.0034,paint:n9,dim:.4,prims:C9},{res:.0042,paint:n9,dim:.4,prims:w9},{res:.0074,paint:n9,cast:.45,prims:_7},{res:.0045,paint:n9,cast:0,dim:.3,prims:b9},{res:.0205,paint:n9,prims:vu(r7,.235,.15,.034),pad:.012,displace:b7,cast:0,dim:.22},{res:.0084,paint:n9,cast:0,dim:.5,prims:y9}],fur:m9,strips:[...g9,...h9],dots:i9},eyes:{bone:`head`,shell:1,from:Q.p(.55,-.01,.15),dir:[1,.05,.4],snug:!0,r:.06,span:.5,skin:[1.15,.1,1.45,-.5,.15,.16],lash:.2,iris:0xc1cfae,shut:3748140,shut2:0xa08a74,pupil:`slit`,pupilSize:.3,pupilHigh:.6,full:.88,glow:1,glint:.6,round:1.6,slant:.2},coat:{rim:.35,form:.75,edge:.2,hair:.3,sheen:.32,gloss:.8,pelt:bd({fine:!0,card:[30,7,.4,.8],hair:[1.1,380,.03],lock:[.8,85,.11],wave:.04,relief:[3e-4,.0012],mark:[a7,.007,[.6,.58,.56],.45,1],deep:[.42,.35,.28],tip:[1.75,1.66,1.52],warm:.45,soft:.5})},animate:e=>new w5(e,{w:2.9/3,h:2.1/3,thick:.18,whole:.3,speeds:[1,2.2,4.5],strides:[.95,1.4,2.4],floppy:.3,...f4(Q,E5)})}),{uInk:eS,uHaze:tS,uTime:nS}=hs,rS=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8); // turning the noise hides its square grid
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 7.3) * 0.28 + vn(p * 4.3 + 1.7) * 0.17; }
`;function iS(e={}){let t=new po(e.gone?{...sS}:{transparent:e.opacity!==void 0,opacity:e.opacity??1,depthWrite:!e.clear}),n={value:e.edge??.16};return t.onBeforeCompile=t=>{Object.assign(t.uniforms,{uInk:eS,uHaze:tS,uEdge:n},e.gone&&{uGone:e.gone}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aCol; attribute vec2 aTex; attribute float aOcc; varying vec4 vCol; varying vec3 vTx; varying float vOcc;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCol = aCol; vOcc = aOcc; vTx.z = floor((aTex.x + 50.0) / 100.0); vTx.xy = vec2(aTex.x - vTx.z * 100.0, aTex.y);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uInk; uniform vec3 uHaze; uniform float uEdge${e.gone?`, uGone`:``}; varying vec4 vCol; varying vec3 vTx; varying float vOcc;${rS}
float pattern(float k, vec2 q){
  if (k < 0.5) return 0.62 + 0.5 * vn(q * vec2(6.0, 4.0)) + 0.3 * vn(q * 27.0);
  if (k < 1.5) { float w = vn(q * vec2(1.1, 4.0) + 3.1) * 1.6, f = vn(vec2(q.x * 2.4 + w, q.y * 40.0 + w * 4.0)), b = vn(vec2(q.x * 0.9, q.y * 9.0 + w)), s = vn(vec2(q.x * 1.7 + 7.0, q.y * 19.0 + w * 2.0)); return (0.3 + 0.75 * f + 0.6 * b) * (0.25 + 0.75 * smoothstep(0.12, 0.26, s)); }
  if (k < 2.5) { float w = vn(q * vec2(2.0, 3.0)) * 1.5, r = abs(vn(vec2(q.x * 2.6 + w, q.y * 12.0 + w * 2.0)) - 0.5) * 2.0, c = vn(vec2(q.x * 10.0, q.y * 6.0 + w * 3.0)); return 0.12 + 1.9 * sqrt(r) * (0.4 + 0.6 * c); }
  if (k < 3.5) { float f = fbm(q * 2.4), s = vn(q * 31.0), c = abs(fbm(q * 1.5 + 11.0) - 0.5); return (0.25 + 1.2 * f) * (0.7 + 0.55 * s) * (0.35 + 0.65 * smoothstep(0.0, 0.03, c)); }
  if (k < 4.5) { float f = fbm(q * 4.0), d = vn(vec2(q.x * 24.0, q.y * 1.3)), s = vn(q * 43.0); return 0.4 + 0.75 * smoothstep(0.32, 0.66, f) + 0.35 * d * f + 0.3 * (s - 0.4); }
  if (k < 5.5) { float d = fwidth(q.y), f = 0.5 * sin(q.y * 210.0) * smoothstep(0.013, 0.006, d), s = vn(q * vec2(2.0, 34.0)); return 0.77 + 0.10 * f + 0.22 * mix(s, 0.5, smoothstep(0.012, 0.03, d)) + 0.2 * vn(q * 5.0); } // corrugated card; the ribs fade before they get finer than a pixel
  if (k < 6.5) { float r = length(q), a = atan(q.y, q.x), w = vn(q * 7.0) * 0.03, g = 0.5 + 0.5 * sin((r * (1.0 + 0.06 * sin(a * 3.0)) + w) * 150.0), c = vn(vec2(a * 4.4 + 9.0, r * 1.5)); return (0.55 + 0.4 * g + 0.25 * vn(q * 31.0)) * (0.2 + 0.8 * smoothstep(0.1, 0.24, c + max(0.0, 0.08 - r) * 5.0)); }
  if (k < 7.5) return 0.72 + 0.3 * vn(q * 5.0) + 0.16 * vn(q * 37.0);
  float d = max(fwidth(q.x), fwidth(q.y)); return 0.61 + 0.085 * sin(q.x * 330.0) * sin(q.y * 330.0) * smoothstep(0.0065, 0.003, d) + 0.18 * mix(vn(q * 70.0), 0.5, smoothstep(0.005, 0.014, d)) + 0.4 * vn(q * 5.0); // weave and fluff, as long as they are wider than a pixel
}`).replace(`#include <color_fragment>`,`float pP = pattern(floor(vTx.z + 0.5), vTx.xy); diffuseColor.rgb = vCol.rgb * vCol.rgb * (0.35 + 0.7 * pP) * (0.45 + 0.55 * vOcc);`).replace(`#include <opaque_fragment>`,`
        vec3 pN = normalize(vNormal), pV = normalize(vViewPosition); float pE = 1.0 - abs(dot(pN, pV)), up = max(pN.y, 0.0), px = max(abs(dFdx(vViewPosition.x)), abs(dFdy(vViewPosition.y))) + 1e-5;
        float relief = clamp(-dot(vec2(dFdx(pP), dFdy(pP)), vec2(-0.35, 0.94)) / px * 0.012, -0.55, 1.4);
        float tone = vCol.a * vCol.a * pP * (0.62 + 0.55 * pN.y + 0.25 * pN.x * -0.5) * (1.0 + relief);
        vec3 pC = uHaze * vOcc * (tone * 2.0 + (pE * pE * (0.3 + 0.7 * up) + up * up * 0.35) * uEdge * (0.35 + 0.65 * pP + 0.3 * relief));
        ${e.opacity===void 0?``:`diffuseColor.a = clamp(opacity + pE * pE * 0.5 + (pP - 0.9) * 0.25, 0.0, 1.0);`}
        outgoingLight = mix(outgoingLight * (1.0 + 0.35 * relief), max(pC, 0.0), uInk);
        #include <opaque_fragment>${e.gone?aS:``}`)},t.customProgramCacheKey=()=>`props${e.gone?2:e.opacity===void 0?0:1}`,t}let aS=`
        float gI = smoothstep(0.0, 0.8, uGone * 1.4 - (1.0 - pE) * 0.3) * smoothstep(0.0, 0.08, uGone), gB = 1.0 - gI * smoothstep(0.12, 0.8, uGone), gS = mix(0.34 + 0.8 * pE * pE, 0.42 + 0.16 * pE, smoothstep(0.45, 0.85, uGone)) * gI * (1.0 - smoothstep(0.5, 1.0, uGone));
        gl_FragColor = vec4(gl_FragColor.rgb * gB + mix(vec3(1.0, 0.94, 0.82), vec3(1.0), uInk) * gS, gB);`;iS(),iS({edge:.55,opacity:.8}),iS({edge:2.4,opacity:.85}),iS({edge:.9,opacity:.3,clear:!0});let oS=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,sS={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205},cS=e=>typeof e==`number`?`float`:e.isVector2?`vec2`:e.isVector3||e.isColor?`vec3`:`vec4`,lS=e=>new uo({side:2,alphaToCoverage:!0,uniforms:{uInk:eS,uHaze:tS},vertexShader:oS,fragmentShader:`uniform float uInk; uniform vec3 uHaze; varying vec2 vUv;${rS}
void main(){
${e}
#include <colorspace_fragment>
}`});lS(`
  float tw = fract(vUv.x * 9.0 + vUv.y * 0.42), bulge = sin(tw * 3.1416), cov = clamp((0.76 + 0.24 * bulge - abs(vUv.y)) / (fwidth(vUv.y) + 1e-5) + 0.5, 0.0, 1.0); if (cov < 0.02) discard;
  float l = (0.25 + 0.75 * bulge) * (0.55 + 0.45 * vUv.y) * (0.6 + 0.8 * vn(vUv * vec2(24.0, 3.0)));
  gl_FragColor = vec4(mix(vec3(0.30, 0.22, 0.13) * l, uHaze * (0.004 + 0.05 * l * l), uInk), cov);`),lS(`gl_FragColor = vec4(mix(vec3(0.03), uHaze * 0.006, uInk) + uHaze * 0.05 * smoothstep(0.1, 0.9, vUv.y), 1.0);`);let uS=lS(`
  float p = abs(mod(vUv.x * 6.0 + 1.0, 2.0) - 1.0), y = vUv.y * 0.5, d = length(vec2(max(p - 0.3, 0.0), y)), ring = abs(d - 0.305) - 0.07, bar = max(abs(y) - 0.09, 0.4 - p), cov = clamp(0.5 - min(ring, bar) / max(fwidth(vUv.x) * 6.0, fwidth(vUv.y) * 0.5 + 1e-5), 0.0, 1.0); if (cov < 0.02) discard; // oval links; every other one (centre at p = 1) is seen from its edge and passes through its neighbours
  float l = (bar < ring ? 0.4 + 0.8 * smoothstep(0.09, 0.0, abs(y - 0.03)) : 0.5 + 0.5 * smoothstep(-0.3, 0.4, y) + 0.3 * smoothstep(0.06, 0.0, abs(d - 0.3))) * (0.6 + 0.6 * vn(vUv * vec2(31.0, 4.0)));
  gl_FragColor = vec4(mix(vec3(0.10, 0.095, 0.09) * l, uHaze * (0.003 + 0.034 * l), uInk), cov);`);(function(e,t={},n={}){let r=`uniform float uInk; uniform vec3 uHaze; uniform float uTime; varying vec2 vUv;
${Object.entries(t).map(([e,t])=>`uniform ${Array.isArray(t.value)?`${cS(t.value[0])} ${e}[${t.value.length}]`:`${cS(t.value)} ${e}`};`).join(`
`)}
${n.decl??``}
${rS}`;return new uo({...sS,side:2,uniforms:{uInk:eS,uHaze:tS,uTime:nS,...t},vertexShader:n.vert?`${r}
${n.vert}`:oS,fragmentShader:`${r}
void main(){
vec2 uvIn = ${n.ribbon?`vUv`:`clamp(vUv, 0.0, 1.0)`};
#define vUv uvIn
${e}
#undef vUv
gl_FragColor = clamp(gl_FragColor, 0.0, 60.0);
#include <colorspace_fragment>
}`})})(`
  float d = min(abs(vUv.y), 1.0), I = vUv.x * mix(exp(-max(uTime - vArc.x, 0.0) * 15.0), 1.0, vArc.y * (0.55 + 0.45 * vn(vec2(uTime * 31.0, vArc.x * 9.0)))), fw = fwidth(vUv.y) + 1e-4;
  float core = vArc.z * smoothstep(0.4 + fw, 0.4 - fw, d), glow = mix(pow(1.0 - d, 2.4) * 0.3, pow(1.0 - d, 1.5) * 0.7, vArc.z);
  gl_FragColor = vec4((vec3(2.4) * core + mix(vec3(0.35, 0.6, 1.0), vec3(0.75), uInk) * glow) * I, core * min(I, 1.0) * 0.5);`,{},{ribbon:!0,decl:`varying vec3 vArc;`,vert:`attribute vec3 aArc; void main(){ vUv = uv; vArc = aArc; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}),new uo({...sS,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute float aDark; varying vec3 vB; void main(){ vB = vec3(uv, aDark); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vB; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(1.0, 0.45, length(vB.xy)) * vB.z); }`});let dS=new ro(1,1);dS.userData.kept=!0;let fS=.052,pS=.24;var mS=class{stake;length;bound;mesh;x=/* @__PURE__ */ new Float64Array(46);y=/* @__PURE__ */ new Float64Array(46);px=/* @__PURE__ */ new Float64Array(46);py=/* @__PURE__ */ new Float64Array(46);pos=/* @__PURE__ */ new Float32Array(276);uv=/* @__PURE__ */ new Float32Array(184);lean=pS;seg;fresh=!0;held=!0;constructor(e,t,n){this.stake=e,this.length=t,this.bound=n,this.seg=(t+.34)/45;let r=new ti,i=[];for(let e=0;e<45;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}r.setAttribute(`position`,new dr(this.pos,3).setUsage(y)),r.setAttribute(`uv`,new dr(this.uv,2).setUsage(y)),r.setIndex(i);let a=uS.clone();a.uniforms=uS.uniforms,this.mesh=new ia(r,a),this.mesh.frustumCulled=!1,this.mesh.onBeforeRender=()=>{this.mesh.matrixWorld.identity()}}update(e,t,n,r,i,a=0){let{x:o,y:s,px:c,py:l,seg:u}=this,d=e.world?.tagged(`stake`),f=this.stake.y+.018,p=0;this.lean=Y(this.lean,d?.on?-1.12:pS,12,t);let m=this.stake.x-Math.sin(this.lean)*.4,h=this.stake.y+.05+Math.cos(this.lean)*.4;if(this.fresh){this.fresh=!1,p=160;for(let e=0;e<=45;e++)o[e]=c[e]=m+(n-m)*(e/45),s[e]=l[e]=f}let g=p||K(Math.ceil(t*100),1,6),_=p?.01:t/g,v=Math.hypot(o[43]-n,s[43]-r)||1,y=n+(o[43]-n)/v*i,b=r+(s[43]-r)/v*i;for(let e=0;e<g;e++){for(let e=1;e<=45;e++){let t=s[e]<=f+.002,n=(o[e]-c[e])*(t?.72:.992),r=(s[e]-l[e])*.992;c[e]=o[e],l[e]=s[e],o[e]+=n,s[e]=Math.max(f,s[e]+r-9.8*_*_)}o[0]=m,s[0]=h,this.held&&(o[45]=y,s[45]=b);for(let e=0;e<5;e++){for(let e=45;e>0;e--)this.tie(e,e-1);for(let e=1;e<=45;e++)this.tie(e,e-1)}}this.held=this.bound;let x=0;for(let e=0;e<=45;e++){let t=Math.max(0,e-1),n=Math.min(45,e+1),r=o[n]-o[t],i=s[n]-s[t],c=Math.hypot(r,i)||1,l=-i/c*fS*.5,u=r/c*fS*.5,d=-.3+(.32+a)*(e/45),f=e*6,p=e*4;e&&(x+=Math.hypot(o[e]-o[e-1],s[e]-s[e-1])*2.6),this.pos[f]=o[e]+l,this.pos[f+1]=s[e]+u,this.pos[f+3]=o[e]-l,this.pos[f+4]=s[e]-u,this.pos[f+2]=this.pos[f+5]=d,this.uv[p]=this.uv[p+2]=x,this.uv[p+1]=1,this.uv[p+3]=-1}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.uv.needsUpdate=!0}tie(e,t){let{x:n,y:r,seg:i}=this,a=n[t]-n[e],o=r[t]-r[e],s=Math.hypot(a,o);if(s<=i)return;let c=e===0||e===45&&this.held?0:1,l=t===0||t===45&&this.held?0:1;if(!c&&!l)return;let u=(s-i)/s/(c+l);n[e]+=a*u*c,r[e]+=o*u*c,n[t]-=a*u*l,r[t]-=o*u*l}};function hS(e,t,n,r,i){let a=e.root.parent,o=a.parent.position;return e.point(t,n,r,i),i.x=o.x+i.x*a.scale.x*Math.cos(a.rotation.y),i.y=o.y+i.y*a.scale.x,i}var gS=class{kind;me=null;own=.5;seen=``;constructor(e){this.kind=e}find(e,t){let n=e.world?.entities;if(!n)return null;if(this.me&&!this.me.removed)return this.me;let r=1.2;this.me=null;for(let e of n){if(e.kind!==this.kind||e.removed)continue;let n=Math.abs(e.x-t.x)+Math.abs(e.y-t.y);n<r&&(r=n,this.me=e)}return this.me&&(this.own=(this.me.id??1)*.618034%1),this.me}heard(e,t,n=.9){let r=this.me,i=e.world;if(!r||!i)return!1;for(let e of i.events)if(e.type===t&&Math.abs(e.x-r.x)<n&&Math.abs(e.y-r.y)<n+1){let e=`${t}${i.tick}`;return this.seen!==e&&(this.seen=e,!0)}return!1}},_S=class extends uf{perk=0;flat=0;wide=0;hackle=0;snarl=0;shrug=0;deep=0;calm(){this.lids=.82,this.perk=.35,this.flat=this.wide=this.hackle=this.snarl=this.deep=0,this.shrug=.25}};let vS=e=>Math.sin(e*43)*.6+Math.sin(e*71)*.4,yS=(e,t,n,r,i,a=()=>1)=>({name:e,rate:n,out:r,want:(e,n)=>t.includes(e.state)?a(e,n.q,n):0,pose:(e,t)=>i(e,t.q,t)}),bS=(e,t,n)=>n.move,xS=(e,t,n)=>1-n.move,SS=xf.find(e=>e.name===`sit`),CS=[yS(`slink`,[`patrol`],6,6,(e,t,n)=>{let r=n.move,i=Math.sin(n.phase*bl),a=Math.sin(n.on*1.7);e.y-=.05*r,e.pitch-=.035*r,e.neck=q(.12,-.52,r),e.head=q(.02,.06,r),e.roll+=.03*i*r,e.yaw=q(.3+.35*a,.14,r),e.shrug=q(.3,1,r),e.perk=q(1,.5,r),e.tail=q(0,-.06,r),e.hackle=.15,e.lids=.8}),yS(`statue`,[`idle`],9,6,(e,t,n)=>{let r=t.stone,i=t.self.own-.5,a=xl(t.self.own*4.7)-.5;e.neck=q(e.neck,.2+.36*i,r),e.head=q(e.head,-.12-.34*i,r),e.perk=q(.35,1,r),e.pitch+=.03*r,e.yaw=q(e.yaw+.25*Math.sin(n.t*.6+i*9),.15+.5*a,r),e.shrug=.5,e.tail+=.3*a*r;for(let n=0;n<4;n++)e.fx[n]+=.1*r*(xl(t.self.own*6.3+n*.37)-.5)+[-.06,.07,0,0][n]}),yS(`perch`,[`idle`],6,11,(e,t,n)=>{SS.pose(e,n),e.neck+=.06,e.head-=.12,e.yaw=.12,e.perk=1,e.wag=e.pant=e.jaw=e.tongue=0,e.lids=.8},(e,t)=>+(t.stone>.5&&!t.alpha&&t.self.own>.2&&t.self.own<.3)),yS(`sit`,[`sit`],6,8,(e,t,n)=>{if(SS.pose(e,n),!t.mild)return;let r=Math.sin(n.t*1.9);e.jaw=.24+.03*Math.sin(n.t*17),e.tongue=.85,e.pant=1,e.wag=.9,e.perk=0,e.wide=.4,e.flat=.15,e.tilt=.14*r,e.yaw=.25,e.lids=.6,e.hackle=0}),yS(`seek`,[`seek`,`home`],7,7,(e,t,n)=>{let r=n.move;n.p.state===`home`?(e.neck-=.1*r,e.perk=.1,e.tail-=.08):(e.neck=q(.32,.02,r),e.head=.05+.05*Math.sin(n.t*9)*(1-r),e.yaw=q(.15+.35*Math.sin(n.t*1.3),.1,r),e.perk=1,e.tail+=.2,e.hackle=.4)}),yS(`food`,[`food`],7,9,(e,t,n)=>{e.y-=.03,e.neck=-.62,e.head=-.16+.03*Math.sin(n.t*16),e.pitch-=.03,e.perk=.8,e.tail+=.15,e.shrug=.9}),yS(`alert`,[`alert`],15,9,(e,t,n)=>{let r=J(0,.12,n.on);e.y+=.012*r,e.x-=.025*r,e.pitch=.05*r,e.flex=0,e.neck=.62,e.head=-.02,e.yaw=.16,e.perk=1,e.tail=.5-.35*t.mild,e.curl=.03,e.hackle=.85*r*(1-t.mild),e.shrug=0,e.tilt=.2*t.mild*Math.sin(n.on*4),e.lids=1,e.fy[0]=.075*r,e.fc[0]-=.75*r,e.fp[0]=-.9*r,e.fx[0]+=.12*r,e.fx[1]-=.05*r}),yS(`sprint`,[`chase`],12,10,(e,t,n)=>{t.mild?(e.jaw=Math.max(e.jaw,.3),e.tongue=.8,e.wide=.35,e.flat=.3,e.perk=0,e.yaw=.2,e.tail+=.35,e.lids=.62):(e.neck-=.04,e.head+=.03*Math.sin(n.phase*bl),e.jaw=Math.max(e.jaw,.26+.1*Math.sin(n.phase*bl+1)),e.snarl=.75,e.flat=.8,e.perk=0,e.hackle=.55,e.shrug=.6,e.yaw=.08,e.tongue=0,e.lids=.8)},bS),yS(`snarl`,[`chase`],11,9,(e,t,n)=>{let r=t.snap,i=n.t;e.y=-.075-.02*r,e.x=.02+.075*r,e.pitch=-.11+.1*r,e.flex=.05,e.neck=-.42+.3*r+.012*vS(i),e.head=.05+.18*r,e.yaw=.12,e.jaw=.2+.03*vS(i)+.42*r,e.tongue=0,e.snarl=1,e.flat=1,e.perk=0,e.hackle=1,e.shrug=1,e.tail=.72,e.curl=.03,e.lids=.72;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?.075:-.05)+(t%2?.05:0),e.fy[t]=e.fp[t]=0,e.fc[t]=t<2?.2:-.2;e.fy[0]=.03*r},xS),yS(`chained`,[`chase`],8,9,(e,t,n)=>{let r=t.snap,i=Math.sin(n.t*9);e.x=.02+.03*r,e.pitch=.3+.14*r,e.flex=-.06,t.seat(e,t.bindX(2)+.1+.02*i,.655),e.neck=-.3+.2*r,e.head=-.2+.24*r;for(let r=0;r<2;r++)t.leg(e,r,.55+.35*Math.sin(n.t*9+r*2.6),.82,.1+.5*Math.sin(n.t*9+r*2.6-.9),-.5);for(let t=2;t<4;t++)e.fx[t]=n.rest[t]+(t===2?.05:.14),e.fy[t]=0,e.fc[t]=-.35},(e,t,n)=>t.chained*(1-n.move)),yS(`lunge`,[`leap`,`pounce`],19,15,(e,t,n)=>{let r=K(n.p.vy/t.r.size/4.6,-1,1),i=J(0,.9,r),a=J(0,.9,-r),o=1-i-a,s=(e,t,n)=>e*i+t*o+n*a;e.x=.03,e.y=0,e.pitch=s(.32,.05,-.24),e.flex=s(-.2,-.14,.12),e.neck=s(-.32,-.3,-.1),e.head=s(.08,.14,.12),e.jaw=s(.4,.62,.5),e.tongue=0,e.tail=s(.9,1.1,1.4),e.curl=-.04,e.snarl=1,e.flat=1,e.perk=0,e.hackle=.7,e.lids=.95,e.yaw=.06;for(let n=0;n<4;n++){let r=n%2;n<2?t.leg(e,n,s(1.25,1.42,.8)-r*.24,s(.86,.98,.96),s(.9,1.25,.6),s(0,.7,.5)):t.leg(e,n,s(-.95,-1.12,.2)+r*.24,s(.99,.94,.7),s(-.9,-1.2,-.2),s(-1.5,-1.65,-.4))}}),yS(`stagger`,[`stagger`],30,8,(e,t,n)=>{let r=n.on,i=1-J(.08,.4,r),a=Math.sin(r*27)*J(.1,.22,r)*Math.exp(-Math.max(0,r-.2)*1.7),o=Math.sin(r*5.5)*Math.exp(-r*1.1);e.x-=.06*i,e.y=-.05-.05*i,e.pitch=.2*i-.05*(1-i),e.flex=.16,e.roll=.09*o+.05*a,e.neck=q(-.52,.28,i),e.head=q(-.22,.4,i),e.yaw=.15+.5*a,e.tilt=.3*a,e.jaw=.12+.3*i,e.tongue=0,e.flat=.55,e.wide=.8,e.perk=0,e.tail=-.3,e.curl=-.09,e.lids=.35+.3*(1-i),e.hackle=0;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+[.09,0,.02,.13][t]+.03*o,e.fy[t]=t===0?.05*i:0,e.fp[t]=0,e.fc[t]=t<2?.2:-.3},e=>+!!e.grounded),yS(`tumble`,[`stagger`],14,14,(e,t,n)=>{let r=t.self.own*6.3,i=n.on*(9+3*t.self.own)+r,a=J(0,.4,n.on),o=t.self.own>.5?1:.45;e.x=e.y=0,e.pitch=-.95*a*o,e.roll=.22*Math.sin(i*.3)*a,e.flex=.1*Math.sin(i*.5),e.neck=.35+.1*Math.sin(i*.6),e.head=.2,e.yaw=.2,e.jaw=.3,e.tongue=0,e.flat=.2,e.wide=.6,e.perk=0,e.tail=1.3+.2*Math.sin(i*.7),e.curl=.03,e.hackle=1,e.lids=1;for(let n=0;n<4;n++){let r=i+n*2.1;t.leg(e,n,(n<2?.55:-.35)+.6*Math.sin(r),.8+.12*Math.cos(r),(n<2?.7:-.6)+.4*Math.cos(r),n<2?.3:-.8)}},e=>+!e.grounded),yS(`eat`,[`eat`],7,9,(e,t,n)=>{let r=xl(n.on/1.7),i=J(.28,.36,r)*(1-J(.46,.58,r)),a=J(.56,.64,r)*(1-J(.93,1,r)),o=Math.sin(n.t*24);e.pitch=-.13+.05*i,e.y=-.06,e.x=-.03*i+.01,e.flex=.06,e.neck=-1.1+.36*i+.3*a,e.head=-.62+.1*o*i+.3*a,e.yaw=.12+.2*o*i,e.aim=(1-i)*(1-a),e.mx=.62,e.my=.075,e.jaw=.2*(1-i)*(.5+.5*Math.sin(n.t*13))+.05,e.snarl=.4*i,e.flat=.7,e.perk=0,e.shrug=1,e.hackle=.3,e.tail=.12,e.wag=0;for(let t=0;t<2;t++)e.fx[t]=n.rest[t]+(t?0:.14),e.fc[t]=t?.05:.5},(e,t)=>+!t.over),yS(`over`,[`eat`],12,8,(e,t,n)=>{let r=n.on,i=J(.1,.9,r),a=Math.sin(r*7)*Math.exp(-r*.8);e.x=-.05*J(0,.4,r),e.y=-.03*(1-i)+.004*a,e.pitch=-.02,e.flex=.02,e.neck=q(-.1,.26,i),e.head=q(-.12,-.16,i),e.yaw=q(.15,.75,J(.35,1.2,r)),e.tilt=0,e.jaw=0,e.tongue=0,e.snarl=0,e.flat=.45,e.wide=.3,e.perk=0,e.hackle=1-J(0,.7,r),e.shrug=.3,e.tail=-.12,e.lids=q(.8,.55,i)},(e,t)=>+!!t.over),yS(`lie`,[`sleep`],5,9,(e,t,n)=>{let r=Math.sin(n.t*1.55+t.self.own*6);e.deep=1,e.pitch=-.02,e.flex=.32,e.y=(t.alpha?-.36:-.4)+.005*r,e.roll=0,e.neck=-.95+.75*t.up,e.head=.02,e.yaw=.3,e.tilt=.05,e.lids=.6*t.up,e.bend=.34,e.sag=1,e.splay=.34,e.chin=.9*(1-t.up),e.tail=-.8,e.curl=-.06,e.swirl=.42,e.perk=.2,e.wide=.15,e.hackle=0,e.shrug=0,e.jaw=0;let i=t.joint(e,2).x;for(let n=0;n<4;n++)e.fy[n]=e.fp[n]=0,n<2?(e.fx[n]=t.bindX(n)+.26-.06*n,e.fc[n]=1.35):(e.fx[n]=i+(n===2?.24:.2),e.fc[n]=1.45)}),yS(`hop`,[`seek`],28,9,(e,t,n)=>{let r=n.p.vy/3.4,i=J(-.2,.6,r),a=J(-.1,-.5,r);e.pitch=.2*i-.06*(1-i),e.neck=q(.2,.62,i),e.head=q(.1,.42,i),e.yaw=.1,e.jaw=q(.62,.02,a),e.tongue=0,e.snarl=1,e.flat=1,e.perk=0,e.hackle=1,e.tail=.5,e.lids=.8},(e,t)=>t.alpha&&!e.grounded?1:0),yS(`howl`,[`idle`,`alert`,`seek`,`sit`,`patrol`,`howl`],9,5,(e,t,n)=>{let r=t.howled,i=J(0,.3,r),a=J(.25,.4,r)*(1-J(1.7,2.2,r));e.x-=.02*i,e.pitch=.09*i,e.flex=.03,e.neck=.86+.02*Math.sin(r*5),e.head=.82+.03*Math.sin(r*6)+.006*vS(r),e.yaw=.1,e.jaw=.3*a,e.snarl=0,e.tongue=0,e.flat=.75,e.perk=0,e.wide=0,e.hackle=0,e.tail=.02,e.curl=0,e.lids=.35;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?.02:-.02)+(t%2?.05:0),e.fy[t]=e.fc[t]=e.fp[t]=0},(e,t,n)=>t.howled>0&&t.howled<2.2?1-n.move:0),yS(`dead`,[`dead`],13,12,(e,t,n)=>{let r=t.tune,i=n.p,a=n.lie,o=t.r.bind[t.r.i(`body`)*3+1],s=K(i.angle*i.facing*.35,-.5,.5)*(1-a),c=(1-a)*.45;e.pitch=s,e.roll=i.facing*1.52*a,e.aside=i.facing*.42*a,e.x=0,e.y=q(r.h*.42,r.thick-.07,a)-o,e.flex=.06,e.neck=q(-.45,-.16,a),e.head=q(-.5,-.1,a),e.jaw=.1,e.tongue=0,e.tail=.55,e.curl=-.03,e.swirl=e.bend=e.yaw=e.tilt=e.wag=e.ear=0,e.lids=0,e.loose=1,e.squash=1,e.aim=e.wall=0,e.wide=0,e.flat=.9*a,e.perk=0,e.hackle=-.4,e.shrug=0;for(let t=0;t<4;t++){let n=t<2,r=t%2?-.3:.12,i=t*3;e.slack[i]=q(s+(n?.75:-.38)+r,0,c),e.slack[i+1]=q(s+(n?1:-.2)+r,0,c),e.slack[i+2]=q(s+(n?.6:-.62)+r,0,c)}})],wS=/* @__PURE__ */ new Set([`sleep`,`idle`,`patrol`,`sit`]),TS=/* @__PURE__ */ new Set([`sleep`,`patrol`,`home`,`food`,`eat`,`idle`,`stagger`,`dead`]),ES=[[[.383,.088],[.155,.182],[.122,.129]],[[.45,.152],[.142,.178],[.129,.134]]];var eC=class extends vf{alpha;self=new gS(`wolf`);stone=0;up=0;howled=0;snap=0;chained=0;mild=0;over=!1;fresh=!0;fell=0;stood=9;was=``;slept=!1;beat=0;lugs;back;out;flick=[1.7,3.1];blades;mane;fangs;teeth;ribs;hackles=0;lip=0;collar;worn=-1;chain=null;ring={x:0,y:0};constructor(e,t,n=!1){super(e,{sitAfter:0,wag:.4,...t}),this.alpha=n,this.K=new _S;let r=t=>[e.i(`${t}R`),e.i(`${t}L`)];this.layers=new wd(xf.filter(e=>![`stalk`,`crouch`,`push`,`pull`,`bite`,`swim`,`swing`,`dig`,`bark`,`flinch`,`bow`,`lean`].includes(e.name)),CS,new _S),this.layers.lasting=!0,this.lugs=r(`ear`),this.back=[0,1].map(()=>new Cl(0,230,19)),this.out=[0,1].map(()=>new Cl(0,210,18)),this.blades=r(`blade`),this.mane=[1,2,3,4].map(t=>e.i(`mane${t}`)),this.fangs=e.i(`fangs`),this.collar=e.i(`collar`),this.teeth=e.i(`teeth`),this.ribs=[`ribs`,`belly`,`rump`].map(t=>e.i(t))}update(e,t,n,r){let i=this.K,a=this.r,o=this.self.find(t,r),{look:s,bite:c,state:l,vy:u}=e,d=Math.abs(e.vx)<.3;if(this.fresh){this.fresh=!1;let n=this.self.own;if(this.phase=this.c0=n*6,this.flick[0]+=n*4,this.flick[1]-=n*2,wS.has(l))for(let n=0;n<60;n++)this.update(e,t,1/30,r)}i.calm(),e.bite=!1,this.over=!!o&&!o.ate;let f=!!o&&o.awake===!1&&l===`idle`;this.slept&&!f&&l!==`dead`&&!this.mild&&(this.howled=.001),this.slept=f,this.stone=Y(this.stone,+!!f,f?30:5,n),this.self.heard(t,`wolfHowl`)&&!this.howled&&(this.howled=.001),l===`howl`&&!this.howled&&(this.howled=.001),this.howled&&=l===`chase`||l===`dead`||!d||this.howled>2.3?0:this.howled+n,this.beat-=n,l!==this.was&&(this.was=l,l===`chase`&&(this.beat=.05)),(l===`chase`&&this.beat<0||this.self.heard(t,`wolfGrowl`))&&(this.snap=1,this.beat=1.1),this.snap=Math.max(0,this.snap-n*3.2);let p=o?.def?.chain,m=o?.def?.style===`guarddog`;this.mild=m&&!p?1:0,this.worn!==+m&&a.scale(this.collar,Math.max(.001,this.worn=+m)),this.chained=Y(this.chained,p&&l===`chase`&&d&&Math.abs(o.x-p.x)>p.length-.35?1:0,8,n);let h=e.slope,g=l===`dead`?this.c.lie:0;TS.has(l)&&(e.look=null),e.slope*=1-g,e.vy=this.fell=e.grounded?this.fell:this.stood<.15?Y(this.fell,u,12,n):u,this.stood=e.grounded?this.stood+n:0,super.update(e,t,n,r),e.look=s,e.bite=c,e.slope=h,e.vy=u,g>0&&sf(a,this.L,e.facing,.13*g),of(a,Math.atan(h*e.facing)*g),this.self.heard(t,`heard`)&&this.flick.fill(0),this.up=Y(this.up,+(l===`sleep`&&(o?.ears??0)>1.7),5,n),this.listen(i,n,t.t),this.small(i,n,l===`dead`),(l===`chase`||l===`leap`)&&(this.face.lids=i.lids),this.alpha&&(this.face.lids2=Math.min(this.face.lids,.52))}listen(e,t,n){let r=this.r;this.lugs.forEach((i,a)=>{let o=a?-1:1,s=1-e.flat;(this.flick[a]-=t)<0&&(this.flick[a]=1.5+xl(n*5.3+a*.37+this.self.own*7)*5,this.out[a].v+=6*s,this.back[a].v+=4*s);let c=this.back[a].step(1.18*e.flat-.16*e.perk+.12*e.wide,t),l=this.out[a].step(.3*e.flat+.95*e.wide-.06*e.perk,t);r.rz[i]=c,r.rx[i]=o*l,r.ry[i]=o*(.3*e.wide-.1*e.perk)})}small(e,t,n){let r=this.r,i=1-Math.exp(-t*15);this.hackles=Y(this.hackles,e.hackle,9,t),this.lip=Y(this.lip,e.snarl,14,t);let a=q(this.alpha?.95:.6,this.alpha?1.75:2,this.hackles),o=Math.max(0,e.neck)*+!n;this.mane.forEach((e,t)=>{r.scale(e,1,n?.2:t<2?a:Math.min(a,1.3-.3*o),1),t<2&&(r.rz[e]=-(t?.35:.8)*o)});let s=Math.max(.02,this.lip);r.scale(this.fangs,1,s,.6+.4*s);let c=Math.max(this.lip,J(.05,.16,e.jaw));r.scale(this.teeth,Math.max(.05,c*(1-.55*this.mild)));for(let t=0;t<2;t++){let a=this.blades[t],o=e.fx[t]-(this.bindX(t)+e.x),s=n?0:(1-J(.004,.03,e.fy[t]))*(1-K((o+.03)**2/.09,0,1));r.ty[a]+=(e.shrug*(.04*s+.004)-r.ty[a])*i,r.tx[a]+=(K(-o,-.2,.2)*.12-r.tx[a])*i}if(e.deep>.01){let n=Math.sin(this.c0+=t*1.55)*e.deep;this.ribs.forEach((e,t)=>{let i=e*3;r.sc[i+1]*=1+n*[.055,.045,.02][t],r.sc[i+2]*=1+n*[.05,.05,.02][t],cf(r,e,ES[+this.alpha][t],this.c.slope,this.alpha?.07:.02)})}}lead(e,t){if(this.worn!==1)return;let{r:n,collar:r,ring:i}=this,a=this.self.me,o=a.def.chain??t.world?.tagged(`stake`);o&&(this.chain||(this.chain=new mS({x:o.x,y:a.def.chain?a.def.y:o.y},5.6,!!a.def.chain),n.root.parent.parent.add(e),e.position.set(0,0,0),e.add(this.chain.mesh)),hS(n,r,n.bind[r*3]+.015,n.bind[r*3+1]-.02,i),this.chain.update(t,Math.min(t.dt,.1),i.x,i.y,.13*n.size,n.root.parent.parent.position.z))}c0=0};let tC={rows:[[-.12,.03,-.2,.12],[.03,.1,-.29,.2],[.15,.135,-.315,.245],[.28,.14,-.31,.25],[.4,.115,-.3,.215],[.5,.075,-.285,.17],[.58,.04,-.27,.135],[.64,.01,-.26,.11]],muzzle:[[.46,.02,-.265,.12],[.62,-.005,-.265,.1],[.78,-.028,-.262,.088],[.9,-.045,-.255,.08],[.99,-.06,-.235,.07],[1.04,-.09,-.18,.05]],lip:[[.46,-.3],[.62,-.292],[.8,-.28],[.94,-.262],[1.04,-.262]],nose:[[1.02,-.082],[.042,.045,.052]],eye:[.53,.02,.165],flews:.25,cheeks:1.1,brows:.75,square:2.6},nC=[[-.05,-.03],[-.05,.03],[-.034,.088],[-.001,.15],[.029,.092],[.046,.035],[.044,-.03]],rC=[[-.05,-.03],[-.05,.03],[-.044,.062],[-.014,.058],[-.01,.112],[.001,.136],[.029,.088],[.046,.035],[.044,-.03]];function iC(e){let t=+!!e,n=.335+.02*t,r=.34-.08*t,i=.262,a=[.205,.735+.025*t],o=[a[0]+Math.cos(r)*i,a[1]+Math.sin(r)*i],s=new xu(o,-.14,n,Tu(tC)),c=s.p(.12,.1,.125),l={body:[-.05,.64],hips:[-.25,.7],chest:[.07,.7],neck:a,head:o,jaw:s.p2(.4,-.2),tongue:ad(s),ear:c,fore:[[.2,.625],[.105,.455],[.125,.19],[.147,.045]],foreZ:.072+.012*t,hind:[[-.355,.68],[-.235,.45],[-.445,.245],[-.42,.045]],hindZ:.076,tail:[[-.475,.745],[-.55,.7],[-.605,.6],[-.63,.49],[-.632,.385],[-.612,.285]]},u=[[o[0]-.05,o[1]+.055],[a[0]+.1,a[1]+.125],[a[0]-.005,.85+.04*t],[.05,.835+.03*t],[-.12,.8]],d=[[`fangs`,`head`,s.p(.8,-.24)],[`collar`,`neck2`,[a[0]+.1,a[1]+.02,0]],[`mane1`,`neck2`,[u[1][0],u[1][1]-.02,0]],[`mane2`,`neck`,[u[2][0],u[2][1]-.02,0]],[`mane3`,`chest`,[u[3][0],u[3][1]-.02,0]],[`mane4`,`body`,[u[4][0],u[4][1]-.02,0]],...[`R`,`L`].map(e=>[`blade${e}`,`chest`,[.12,.8,e===`R`?.05:-.05]])],f=[[-.5,.768,.645,.052],[-.44,.802,.585,.092],[-.34,.82,.575,.104],[-.2,.802,.585,.082],[-.06,.812,.535,.104],[.06,.842+.03*t,.475,.122+.014*t],[.155,.872+.05*t,.44,.12+.02*t],[.245,.858+.04*t,.46,.104+.02*t],[.315,.81+.02*t,.53,.078+.02*t]].map(([e,t,n,r])=>[e,(t+n)/2,(t-n)/2,(t-n)/2,r]),p=1+.16*t,m=e=>[a[0]+(o[0]-a[0])*e,a[1]+(o[1]-a[1])*e],h=t=>{let n=G(-.2,.75,t.ny),r=G(.1,-.7,t.ny);if(t.set(e?3880499:6116942,e?.011:.014,.22).mix(e?1512724:2828068,.75*n,.008).mix(0xa79c8b,(e?.25:.6)*r,.022),(t.tag===`leg`||t.tag===`paw`||t.tag===`toe`)&&t.mix(e?4866876:9997177,.65*G(.5,.3,t.y),.018),t.tag===`tail`&&t.mix(1709846,.8*G(.42,.3,t.y),.007),t.tag===`head`||t.tag===`jaw`){let[n,r,i]=s.uvw(t.x,t.y,t.z);t.mix(e?7037529:0xb5aa98,.75*G(-.1,-.24,r)*G(.1,.35,n),.03).mix(2104346,.5*G(.02,.1,r)*G(.12,.05,Math.abs(i)),.008)}t.tag===`ear`&&t.mix(2301467,.6*G(c[1]+.06,c[1]+.15,t.y),.007).mix(0x9c8f80,.4*G(.2,.7,t.nx),.02),t.tag===`crest`&&(t.nx=-.15,t.ny=.1,t.nz=t.z<0?-1:1),t.shade(1+.22*t.noise(26,13,26)),od(t,s,tC,{lips:1182988,lipTone:.006,nose:526087,noseTone:.012,rim:920073})},g=[pu(f,{cap:[.5,.45]}),...mu([[a[0]-.1,a[1]-.045,.155*p,.225,.096*p],[a[0],a[1],.13*p,.168*p,.088*p],[...m(.56),.1*p,.128*p,.076*p],[...s.p2(.04,-.09),n*.235,n*.27,n*.225]],{cap:[1,.4]}),...ed(s,tC),...gu(l,.0265+.004*t,[.125,.05,.046],{bulk:1.12+.12*t}),..._u(l,.0262+.002*t,.238,[.115,.046,.042]),yu(l,[.034,.05,.058,.052,.034,.012]),...W(U(`hips`,[-.315,.79,.062],[.042,.034,.024],{k:.03,tag:`trunk`,e:[0,0,.35]}),H([[`bladeR`,0],[`bladeR`,.55],[`chest`,1]],[[.105,.885+.045*t,.02,.022,.016,.036],[.125,.84+.03*t,.046,.05,.024,.062],[.165,.75,.056,.05,.028,.082]],{k:.035,tag:`trunk`,soft:.022,grip:2.4,cap:[.9,.6]}))],_=(e,t,n)=>{let r=G(-.13,-.05,e)*G(.13,.06,e)*G(.52,.58,t)*G(.79,.72,t)*G(.05,.08,Math.abs(n));return r>.01?-.006*r*(.5+.5*Math.sin((e+(t-.6)*.35)*150)):0},v=W(...[[.86,.105,.072,.02],[.77,.04,.082,.017],[.7,.045,.088,.018],[.625,.055,.094,.022],[.55,.045,.1,.02]].map(([e,t,r,i])=>oc(`fangs`,s.p(e,-.235,r),s.p(e-.012,-.262-t,r-.004),i*n,.004*n,{tag:`tooth`,k:.003}))),y=W(...[[.79,.05,.07,.017],[.72,.04,.078,.017],[.65,.045,.084,.018],[.58,.04,.09,.018]].map(([e,t,r,i])=>oc(`teeth`,s.p(e,-.3,r),s.p(e-.008,-.262+t,r),i*n,.004*n,{tag:`tooth`,k:.003}))),b=(e,t,n)=>cc(e,[c[0],c[1],c[2]*n],t,.02,{e:[.3*n,-.42*n,.06],fold:-5*n,tag:`ear`,k:.01}),x=(e,[t,n],r)=>oc(e,[c[0],c[1]-.012,(c[2]-.004)*r],[c[0]+t*.8,c[1]+n*1.08,(c[2]+n*.33)*r],.046,.003,{tag:`ear`,k:.012}),S=[{res:.0172,fine:[...s.fine(.0098),[1,0,.055,.0105],[2,-.1,.1,.012]],paint:h,prims:g,displace:_,pad:.001},{res:.0082,paint:h,prims:[td(s)]},{res:.0068,paint:h,prims:[b(`earR`,nC,1),b(`earL`,e?rC:nC,-1),x(`earR`,nC[3],1),x(`earL`,e?rC[5]:nC[3],-1)],cast:.3},{res:.0044,paint:h,prims:nd(s,1).concat(y)},{res:.0044,paint:h,prims:v,cast:0},{res:.0165,paint:h,cast:0,dim:0,prims:vu(l,.238,.1,.026)},{res:.016,paint:h,cast:0,dim:0,prims:[H([[`mane1`,0],[`mane2`,.36],[`mane3`,.66],[`mane4`,1]],u.map(([e,t],n)=>[e,t-.03,.02,.02,[.02,.03,.036,.03,.014][n]]),{tag:`crest`,cap:[.8,.8]})]}],C=[-.45,-1,0],w=/* @__PURE__ */ new Set([`paw`,`toe`,`nose`,`jaw`,`ear`]),T={count:e?1300:1500,width:.27,lift:.2,droop:.1,mess:.55,relief:.4,lay:e=>e.tag===`leg`?[-.5,-1,0]:e.tag===`tail`?[-.35,-1,0]:e.tag===`neck`||e.x>.22?e.ny<.1?C:[-1,-.35,0]:[-1,-.45,0],len:t=>w.has(t.tag)||e&&Math.max(t.blob([.02,.665,.13],[.07,.085,.06],.02),t.blob([-.33,.7,-.1],[.08,.05,.05],.02))>.4?0:t.tag===`head`?.05*G(.4,.16,s.uvw(t.x,t.y,t.z)[0]):t.tag===`tail`?.05+.03*G(.72,.5,t.y):t.tag===`neck`?.06+.035*G(.2,-.7,t.ny):t.tag===`leg`?t.y<.24?0:.016+.045*G(-.3,-.8,t.nx)*G(.28,.45,t.y):.03+.045*G(-.3,-.8,t.ny)+.05*G(.22,.32,t.x)},E={count:e?330:230,within:[[.16,.44,-.2],[o[0]+.12,1,.2]],width:.21,lift:.4,droop:.2,mess:.6,relief:.55,lay:e=>[-.55+.5*G(.3,.9,e.nx),-1,0],len:t=>t.tag===`head`?.085*G(.36,.2,s.uvw(t.x,t.y,t.z)[0])*G(.12,-.05,s.uvw(t.x,t.y,t.z)[1]):w.has(t.tag)||t.tag===`leg`?0:(e?.15:.115)*G(.65,.1,t.ny)},D={count:170,within:[[-.75,.2,-.15],[-.52,.72,.15]],width:.2,lift:.24,droop:.1,mess:.45,relief:.4,lay:()=>[-.25,-1,0],len:e=>e.tag===`tail`?.12:0},O={shell:6,count:e?120:84,width:e?.2:.24,lift:.12,droop:0,mess:.5,relief:.4,lay:()=>[-.8,.8,0],len:t=>(e?.17:.105)*(.6+.4*G(-.12,.08,t.x))*(1-.6*G(a[0]+.02,o[0]-.04,t.x))},k=(e,t,n,r)=>({from:e,dir:t,r,along:n,color:9273208,tone:.075,gloss:.35}),A=(e,t,n,r)=>{let i=Math.hypot(e,t,n)/r;return[e/i,t/i,n/i]},j=e?[k(s.p(.5,0,0),[0,.35,-1],A(.35,1,0,9),.0042),k(s.p(.72,-.1,0),[0,.3,-1],A(1,.55,0,7),.0042),k(s.p(.8,-.1,0),[0,.3,-1],A(1,.6,0,6),.0036),k(s.p(.7,-.1,0),[0,.4,1],A(1,-.7,0,8),.0042),k([-.01,.67,0],[0,.1,1],A(.55,1,0,15),.0046),k([.022,.665,0],[0,.1,1],A(.55,1,0,17),.0046),k([.054,.665,0],[0,.1,1],A(.6,1,0,12),.0044),k([-.33,.7,0],[0,0,-1],A(1,-.7,0,15),.0048)]:[],M;return{bones:[...fu(l),...d],extras:[{bone:`body`,at:[l.body[0],l.body[1],0],make:()=>{let e=new wt;return e.userData.wolf=M,e},update:(e,t,n)=>e.userData.wolf.lead(e,n)}],sculpt:{shells:S,dots:j,bands:[{at:[a[0]+.1,a[1]+.035,0],normal:[Math.cos(r+.25),Math.sin(r+.25),0],width:.042,thick:.03,color:4860440,tone:.05,gloss:.6,segments:40,grip:()=>[[`collar`,1]]}],fur:[T,E,D,O]},scale:e?1.2:1,turn:e?11:17,eyes:{bone:`head`,...Eu(s,tC,[.75,.12,1]),r:.0152,iris:0xd9a534,pupilSize:.42,glow:1,slant:.42,round:.8,lid:657158},coat:{rim:.5,form:.6,hair:.5,far:.5},animate:t=>M=new eC(t,{w:1.2,h:.88,thick:e?.235:.2,crouch:.2,...wu(s,tC),speeds:[1.5,3.2,5.6],shift:5,strides:[.92,1.6,2.75],flex:.36,bounce:.045,lift:.12,neck:-.12,head:0,tail:0,curl:0,tailRun:1.05,curlRun:-.02,neckRun:-.26,pant:.25,floppy:.7},e)}}let aC=()=>iC(!1),oC=()=>iC(!0);var sC=class extends uf{perk=0;flat=0;wide=0;rise=0;arc=0;hook=0;round=0;wrap=0;lash=0;beat=0;tip=0;swift=0;puff=0;hackle=0;claws=0;fangs=0;shrug=0;deep=0;turn=0;arch=0;calm(){this.lids=.85,this.flat=this.wide=this.round=this.wrap=this.puff=this.hackle=this.claws=this.fangs=this.deep=this.turn=this.arch=this.swift=0,this.perk=.4,this.rise=-.55,this.arc=.14,this.hook=.13,this.lash=.22,this.beat=2.4,this.tip=.7,this.shrug=.3}};let cC=[[.33,.25],[.3,.226],[.235,.2]],lC=e=>Math.sin(e*47)*.6+Math.sin(e*79)*.4,uC=(e,t,n,r,i,a=e=>+!!e.grounded)=>({name:e,rate:n,out:r,want:(e,n)=>t.includes(e.state)?a(e,n.q,n):0,pose:(e,t)=>i(e,t.q,t)}),dC=(e,t,n,r)=>{e.x=0,e.y=r,e.pitch=.02,e.roll=0,e.flex=t.king?.25:.72,e.arch=t.king?.02:.075,e.sag=1,e.splay=.32;let i=t.joint(e,2).x,a=t.joint(e,0).x;for(let n=0;n<4;n++)e.fy[n]=e.fp[n]=0,n<2?(e.fx[n]=a+(t.king?.03:0)-.03*n,e.fy[n]=.02,e.fc[n]=-1.25):(e.fx[n]=i+(n===2?.17:.14),e.fc[n]=1.45)},fC=e=>e.king?-.235:-.395,pC=[uC(`home`,[`home`],6,6,(e,t,n)=>{e.neck-=.12*n.move,e.shrug=.7,e.rise=-.35,e.hook=.3,e.lash=.2,e.beat=4}),uC(`sit`,[`sit`,`idle`],6.5,11,(e,t,n)=>{let r=t.tune,i=t.king,a=r.h*(i?.325:.2),o=t.shY*(i?1.06:1.02)-a;e.flex=i?.34:.46,e.pitch=Math.asin(K(o/t.span,0,.86)),t.seat(e,0,a),e.x+=t.bindX(0)-.03-t.joint(e,0).x;let s=t.joint(e,2).x,c=Math.sin(n.t*.55+t.seed0),l=Math.sin(n.t*.9+t.seed0*2);for(let t=0;t<4;t++)e.fy[t]=e.fp[t]=0,t<2?(e.fx[t]=n.rest[t]+(t?.012:-.02)-.02,e.fc[t]=.03):(e.fx[t]=s+(t===2?.17:.14)*(i?1.2:1),e.fc[t]=1.4);e.splay=.4,e.arch=i?.02:.045,e.sag=i?.9:.35,e.neck=i?.06:.16,e.head=i?-.1:-.08,e.yaw=.42+.3*J(.2,.8,c)-.3*J(.2,.8,-c),e.tilt=.06*l,e.perk=.7,e.shrug=.1,e.lids=i?.62:.9,e.rise=-.95,e.arc=.06,e.hook=.1,e.round=.5,e.wrap=i||xl(t.self.own*3.7)>.5?.42:.12,e.lash=.5,e.beat=i?1.9:2.8,e.tip=1.1}),uC(`sulk`,[`sit`,`idle`],5,8,(e,t,n)=>{let r=t.self.own,i=n.t+r*37,a=xl(i/(5+4*r)),o=J(0,.04,a)*(1-J(.12,.17,a)),s=t.sulk;if(s===`loaf`&&dC(e,t,n,fC(t)+.02),s===`high`)e.neck=t.king?.14:.3,e.head=t.king?.12:.2;else if(s===`low`)e.arch=.075,e.pitch-=.12,e.neck=-.34,e.head=-.16;else if(s===`loaf`)e.neck=-.2,e.head=-.1;else{let t=xl(i/7),r=J(.55,.62,t)*(1-J(.9,.97,t)),a=Math.sin(i*(r>.5?5.5:12)),s=1-o;e.neck=q(.1,-.2-.1*r,s),e.head=q(-.05,-.5+.09*a-.2*r,s),e.tilt=.3*r*s,e.fx[0]=n.rest[0]+q(.1,.17-.05*r+.012*a,s),e.fy[0]=q(.24,.47+.02*a+r*(.13+.07*a),s),e.fc[0]=q(1.2,2.2,s),e.fp[0]=.5}e.yaw=q(s===`wash`?.3:-.2+.12*Math.sin(i*.7),.95,o),e.lids=q(s===`wash`?.25:.42,.95,o),e.perk=.4*o,e.wide=.8*(1-o),e.flat=.12,e.puff=-.34,e.hackle=-.25,e.lash=.16,e.beat=6,e.tip=1.6},(e,t)=>+!!t.sulk),uC(`stalk`,[`stalk`],9,9,(e,t,n)=>{let r=n.move,i=(1-r)*Math.sin(n.t*13);e.y-=q(.16,.125,r)*(t.king?.5:1),e.pitch=-.05-.04*(1-r),e.neck=-.78,e.head=.12,e.yaw=.12,e.roll+=.03*Math.sin(n.phase*bl)*r+.04*i,e.shrug=1,e.perk=1,e.lids=.78,e.rise=-.28,e.arc=.03,e.hook=.12,e.lash=.6,e.beat=9,e.tip=1.3;for(let t=0;t<4;t++)e.fc[t]+=(1-r)*(t<2?.55:-.4);if(r<.5)for(let t=2;t<4;t++)e.fy[t]=.02*Math.max(0,t===2?i:-i)}),uC(`hiss`,[`hiss`],30,9,(e,t,n)=>{let r=t.tune,i=t.king,a=J(0,.09,n.on),o=t.coil,s=n.t,c=a*(1-.75*o);e.x=-.03*a-.05*o,e.y=q((i?.02:.055)*a,i?-.13:-.2,o),e.pitch=q(.08*a,-.1,o),e.flex=q((i?.34:.62)*a,.12,o),e.roll=0,e.neck=q(-.42,-.62,o)+.01*lC(s),e.head=q(-.1,.1,o),e.yaw=.42,e.tilt=.1*a,e.jaw=.85*c*(1+.04*lC(s)),e.lids=.72;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+((t<2?-.05:.13)*(i?.6:1)+(t%2?.045:-.02))*q(1,.5,o),e.fy[t]=0,e.fc[t]=(t<2?.02:-.12)+(t<2?.6:-.45)*o,e.fp[t]=0;i&&(e.fy[0]=.13*c,e.fx[0]+=.05*c,e.fc[0]=.9*c,e.fp[0]=.3*c),e.flat=1,e.claws=a,e.fangs=1,e.hackle=a,e.puff=a,e.shrug=.4,e.rise=q(i?.7:1.3,.25,o),e.arc=i?.06:.02,e.hook=q(-.12,.1,o),e.lash=.3,e.beat=17,e.tip=.6,e.swift=1.4,e.turn=.12,e.arch=q((i?.05:.105)*a,0,o),e.pant=0,r.w&&(e.tongue=0)}),uC(`pounce`,[`pounce`,`leap`],30,18,(e,t,n)=>mC(e,t,n,!0),()=>1),uC(`land`,[`land`],26,8,(e,t,n)=>{let r=n.on,i=J(0,.05,r)*(1-J(.16,.45,r));e.x-=.03*i,e.y=(t.king?-.13:-.2)*i,e.pitch=-.1*i,e.flex=.1*i,e.neck=q(-.3,-.6,i),e.head=.1,e.yaw=.2,e.jaw=.2*i,e.flat=.7,e.claws=1-J(.2,.4,r),e.shrug=1,e.rise=q(-.2,.75,i),e.arc=.02,e.hook=.1,e.lash=.4,e.beat=8,e.puff=.5;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?.11:.07)*i+(t%2?.05:-.01),e.fy[t]=e.fp[t]=0,e.fc[t]=(t<2?.55:-.35)*i}),uC(`flee`,[`flee`],16,9,(e,t,n)=>{let r=n.move;e.y-=(t.king?.03:.07)*r,e.neck=q(-.7,-.34,r),e.head=.06,e.yaw=.05,e.flat=1,e.puff=1,e.hackle=.7,e.lids=1.05,e.rise=q(.2,.12,r)+.12*Math.sin(n.phase*bl),e.arc=.05,e.hook=.03,e.lash=.12,e.beat=13,e.tip=.2,e.claws=.4,e.jaw=0,e.shrug=.7,r<.5&&(e.y-=.12*(1-r),e.flex=.35*(1-r))}),uC(`food`,[`food`],8,9,(e,t,n)=>{e.neck=-.34,e.head=.06+.03*Math.sin(n.t*19),e.pitch-=.02,e.perk=1,e.rise=1.15,e.arc=.03,e.hook=.32,e.lash=.18,e.beat=6,e.tip=.9,e.shrug=.6,e.lids=1}),uC(`eat`,[`eat`],8,9,(e,t,n)=>{let r=Math.sin(n.t*15),i=J(.6,.95,Math.sin(n.t*2.3));e.y=t.king?-.12:-.31,e.x=-.02*i,e.pitch=-.17,e.flex=.26,e.arch=.03,e.neck=-1.05+.14*i+.7*n.slope,e.head=-.35+.05*r+.12*i+.3*n.slope,e.aim=1-i,e.mx=.55,e.my=.06+.55*n.slope,e.yaw=.16+.08*r*i,e.jaw=.16+.12*r,e.wide=.5,e.flat=.3,e.perk=0,e.shrug=1,e.lids=.6,e.rise=-.7,e.arc=.05,e.hook=.06,e.round=.3,e.wrap=.14,e.lash=.4,e.beat=3,e.tip=1;for(let t=0;t<4;t++)e.fx[t]=n.rest[t]+(t<2?.06-.03*t:.09),e.fy[t]=e.fp[t]=0,e.fc[t]=t<2?.75:-.75}),uC(`sleep`,[`sleep`],4,10,(e,t,n)=>{dC(e,t,n,fC(t)),e.deep=1,e.neck=(t.king?-.36:-.3)+.5*t.up,e.head=(t.king?-.3:-.34)*(1-t.up),e.chin=(t.king?.5:.45)*(1-t.up),e.yaw=.72,e.bend=.1,e.lids=.7*t.up,e.perk=.2+.8*t.up,e.wide=.14,e.shrug=.2,e.rise=-1.25,e.arc=0,e.hook=0,e.round=.5,e.wrap=.42,e.lash=.14,e.beat=1.3,e.tip=1.2}),uC(`lie`,[`lie`],6,10,(e,t,n)=>{dC(e,t,n,fC(t)+.02),e.neck=-.12+.02*Math.sin(n.t*1.5),e.head=-.08,e.yaw=.7+.25*Math.sin(n.t*.5),e.tilt=.06*Math.sin(n.t*.7),e.lids=.5,e.perk=.5,e.rise=-1.25,e.arc=0,e.hook=0,e.round=.5,e.wrap=.36,e.lash=.3,e.beat=1.7,e.tip=1.2}),uC(`air`,[`home`,`food`,`flee`,`stalk`,`sit`,`land`,`hiss`,`lie`,`sleep`,`eat`],20,20,(e,t,n)=>mC(e,t,n,!1),e=>+!e.grounded),uC(`dead`,[`dead`],13,12,(e,t,n)=>{let r=t.tune,i=n.p,a=n.lie,o=t.r.bind[t.r.i(`body`)*3+1],s=K(i.angle*i.facing*.35,-.5,.5)*(1-a),c=(1-a)*.45;e.pitch=s,e.roll=i.facing*1.52*a,e.aside=i.facing*(t.king?.4:.55)*a,e.x=0,e.y=q(r.h*.42,r.thick,a)-o,e.flex=.1,e.neck=-.3,e.head=-.2,e.jaw=.08,e.lids=0,e.loose=1,e.yaw=e.tilt=e.bend=e.sag=e.splay=0,e.aim=e.wall=0,e.wide=.4,e.perk=0,e.hackle=-.6,e.puff=0,e.rise=-.12,e.arc=e.hook=-.02,e.lash=0,e.shrug=0;for(let t=0;t<4;t++){let n=t<2,r=t%2?-.3:.12,i=t*3;e.slack[i]=q(s+(n?.5:-.4)+r,0,c),e.slack[i+1]=q(s+(n?.75:-.2)+r,0,c),e.slack[i+2]=q(s+(n?.2:-.65)+r,0,c)}},()=>1)];function mC(e,t,n,r){let i=K(n.p.vy/t.r.size/(t.king?7:10),-1,1),a=J(0,.9,i),o=J(0,.9,-i),s=1-a-o,c=(e,t,n)=>e*a+t*s+n*o;e.x=e.y=0,e.pitch=c(.5,.06,-.38),e.flex=c(-.22,-.16,.22),e.roll=0,e.neck=c(-.4,-.42,-.12),e.head=c(.02,.06,.02),e.yaw=r?.25:.1,e.jaw=r?c(.4,.8,.9):0,e.lids=1;for(let n=0;n<4;n++){let i=n%2;n<2?t.leg(e,n,r?c(1.55,1.72,1.15)-i*.3:c(1.2,1.3,.7)-i*.22,c(.86,1,1),r?c(1.6,1.5,1.2):.9,r?c(1.9,1.3,1):.4):t.leg(e,n,c(-1,-1.15,.25)+i*.22,c(1,.92,.62),c(-1,-1.2,-.1),c(-1.5,-1.65,-.4))}e.flat=r?1:.3,e.claws=r?1:.2,e.fangs=+!!r,e.puff=r?.75:.1,e.hackle=r?.6:0,e.shrug=0,e.rise=c(-.35,.12,.95),e.arc=.03,e.hook=c(.12,.05,-.05),e.lash=.15,e.beat=7,e.tip=.5}let hC=[`low`,`high`,`wash`,`loaf`,`high`,`low`,`high`],gC=/* @__PURE__ */ new Set([`sleep`,`sit`,`lie`]),_C=/* @__PURE__ */ new Set([`sleep`,`home`,`food`,`eat`,`flee`,`dead`,`lie`]),vC=/* @__PURE__ */ new Set([`hiss`,`pounce`,`leap`,`land`,`stalk`]);var yC=class extends vf{king;self=new gS(`cat`);coil=0;up=0;seed0;sulk=``;fresh=!0;fell=0;stood=9;lugs;back;out;flick=[1.4,2.9];tail;puffs=[];manes=[];blades;claw;whisk;jaws;ribs;puffed=0;raised=0;lip=0;out2=0;c0=0;constructor(e,t,n,r){super(e,{pant:0,sitAfter:0,wag:0,...t}),this.king=n,this.K=new sC,this.layers=new wd([],pC,new sC),this.layers.lasting=!0;let i=t=>[e.i(`${t}R`),e.i(`${t}L`)],a=t=>{let n=[];for(let r=1;e.i(`${t}${r}`,!0)>=0;r++)n.push(e.i(`${t}${r}`));return n};this.lugs=i(`ear`),this.back=[0,1].map(()=>new Cl(0,260,20)),this.out=[0,1].map(()=>new Cl(0,240,19)),this.tail=new lf(e,a(`tail`),n?[5,.36]:[7,.36],r*.9),this.puffs=a(`puff`),this.manes=a(`mane`),this.blades=i(`blade`),this.claw=i(`claws`),this.whisk=i(`whisk`),this.jaws=[e.i(`fangs`),e.i(`teeth`)],this.ribs=[`ribs`,`belly`,`rump`].map(t=>e.i(t)),this.seed0=n?2:0}update(e,t,n,r){let i=this.K,a=this.r,o=this.self.find(t,r),{look:s,excited:c,bite:l,state:u,vy:d}=e;if(o&&!this.seed0&&(this.seed0=(o.id??1)*1.7),this.fresh){this.fresh=!1;let n=this.self.own,i=String(o?.def.tag??``);if(i.startsWith(`wet`)&&(this.sulk=hC[+i[3]]??`high`),this.phase=this.c0=n*6,this.flick[0]+=n*4,this.flick[1]-=n*2,this.tail.start(n*20),gC.has(u))for(let n=0;n<60;n++)this.update(e,t,1/30,r)}i.calm(),e.excited=0,e.bite=!1,this.coil=u===`hiss`?Y(this.coil,o?+(o.t<.17):0,24,n):0;let f=e.slope,p=u===`dead`?this.c.lie:0;(_C.has(u)||this.sulk)&&(e.look=null),e.slope*=1-p,e.vy=this.fell=e.grounded?this.fell:this.stood<.15?Y(this.fell,d,12,n):d,this.stood=e.grounded?this.stood+n:0,super.update(e,t,n,r),e.look=s,e.excited=c,e.bite=l,e.slope=f,e.vy=d,p>0&&sf(a,this.L,e.facing,(this.king?.05:.17)*p),of(a,Math.atan(f*e.facing)*p);let m=a.i(`body`);a.ry[m]-=e.facing*i.turn,i.arch?(a.ty[this.ribs[1]]+=i.arch,a.ty[this.manes[2]]=i.arch):a.ty[this.manes[2]]=0,this.tail.step(i,e,n),this.self.heard(t,`heard`)&&this.flick.fill(0),this.up=Y(this.up,+(u===`sleep`&&(o?.ears??0)>1.7),5,n),this.listen(i,n,t.t),this.small(i,n,t.t),vC.has(u)&&(this.face.lids=i.lids)}listen(e,t,n){let r=this.r;this.lugs.forEach((i,a)=>{let o=a?-1:1,s=1-e.flat;(this.flick[a]-=t)<0&&(this.flick[a]=1.2+xl(n*4.7+a*.41+this.self.own*7)*4.5,this.out[a].v+=8*s,this.back[a].v+=3*s);let c=this.back[a].step(.95*e.flat-.14*e.perk+.12*e.wide,t),l=this.out[a].step(.75*e.flat+.8*e.wide-.05*e.perk,t);r.rz[i]=c,r.rx[i]=o*l,r.ry[i]=o*(.35*l-.1*e.perk)})}small(e,t,n){let r=this.r,i=1-Math.exp(-t*16),a=this.king;this.puffed=Y(this.puffed,e.puff,15,t),this.raised=Y(this.raised,e.hackle,13,t),this.lip=Y(this.lip,Math.max(e.fangs,J(.1,.4,e.jaw)),18,t),this.out2=Y(this.out2,e.claws,20,t);let o=q(a?.62:.34,a?1.35:1.2,this.puffed),s=Math.max(.03,q(a?.5:.34,a?1.45:1.5,this.raised));this.puffs.forEach((e,t)=>r.scale(e,1,o,o*(1+.04*Math.sin(n*31+t)*this.puffed)));for(let e of this.manes)r.scale(e,1,s,1);for(let e of this.jaws)r.scale(e,Math.max(.04,this.lip));for(let e of this.claw)r.scale(e,Math.max(.04,this.out2));for(let t=0;t<2;t++){let a=this.blades[t],o=e.fx[t]-(this.bindX(t)+e.x),s=(1-J(.004,.03,e.fy[t]))*(1-K((o+.03)**2/.08,0,1));r.ty[a]+=(e.shrug*(.05*s+.006)-r.ty[a])*i,r.tx[a]+=(K(-o,-.2,.2)*.12-r.tx[a])*i;let c=this.whisk[t];r.rz[c]=.25*e.flat-.1*e.perk+.02*Math.sin(n*9+t)}if(e.deep>.01){let n=Math.sin(this.c0+=t*(a?1.5:2.1))*e.deep;this.ribs.forEach((e,t)=>{let i=e*3;r.sc[i+1]*=1+n*[.05,.055,.02][t],r.sc[i+2]*=1+n*[.04,.05,.02][t]})}a&&this.ribs.forEach((e,t)=>cf(r,e,cC[t],this.c.slope))}};let bC={L:.226,at:[.405,.768],J:{body:[-.05,.6],hips:[-.24,.625],chest:[.1,.62],neck:[.215,.665],fore:[[.215,.56],[.13,.395],[.16,.15],[.178,.036]],foreZ:.062,hind:[[-.33,.59],[-.205,.39],[-.42,.205],[-.398,.036]],hindZ:.066},tail:{from:[-.43,.665],step:.108,n:9,r:[.03,.02,.017,.015,.012],hair:.085,count:380},line:[[-.46,.7,.61,.036],[-.4,.735,.535,.074],[-.3,.74,.51,.084],[-.17,.705,.525,.066],[-.03,.695,.47,.084],[.08,.715,.43,.094],[.17,.74,.43,.088],[.25,.725,.5,.064]],neck:[[[.13,.63],.1,.16,.074],[[.22,.675],.085,.122,.066],[[.32,.725],.075,.1,.062],[[.42,.75],.06,.08,.06]],head:{rows:[[-.14,.1,-.24,.2],[.02,.27,-.36,.34],[.2,.355,-.42,.44],[.39,.34,-.43,.455],[.56,.235,-.41,.39],[.69,.12,-.385,.29],[.78,.04,-.36,.2]],muzzle:[[.54,.12,-.36,.22],[.69,.06,-.4,.2],[.8,0,-.415,.185],[.88,-.05,-.385,.15],[.925,-.105,-.3,.095]],lip:[[.56,-.43],[.69,-.425],[.81,-.41],[.93,-.39]],nose:[[.915,-.09],[.03,.036,.052]],eye:[.645,.055,.265]},ear:[.2,.25,.27],pinna:[[[-.066,-.03],[-.074,.015],[-.056,.078],[-.014,.146],[.022,.1],[.055,.045],[.07,-.02]],[[-.066,-.03],[-.074,.015],[-.062,.062],[-.036,.06],[-.037,.1],[-.012,.136],[.022,.095],[.055,.045],[.07,-.02]]],turn:[.26,.62,.05],cheek:[[.4,-.17,.33],[.18,.16,.13]],leg:[.0205,.0195],thigh:.17,foot:[.082,.036,.034],side:.07,coat:[760,.044],crest:[[.31,.765],[.2,.752],[.08,.708],[-.08,.69],[-.28,.732]],hackle:.12,eye:.0185,res:.0185,bones:!0},xC={L:.34,at:[.4,.735],J:{body:[-.05,.5],hips:[-.23,.52],chest:[.12,.52],neck:[.22,.59],fore:[[.25,.47],[.17,.32],[.2,.13],[.222,.046]],foreZ:.12,hind:[[-.32,.47],[-.19,.315],[-.41,.175],[-.39,.046]],hindZ:.13},tail:{from:[-.475,.55],step:.09,n:8,r:[.062,.052,.046,.042,.034],hair:.085,count:520},line:[[-.53,.61,.46,.075],[-.46,.685,.39,.14],[-.34,.715,.335,.185],[-.18,.7,.285,.21],[-.01,.71,.26,.22],[.12,.765,.27,.215],[.23,.79,.325,.195],[.31,.765,.42,.145]],neck:[[[.17,.57],.19,.22,.19],[[.265,.625],.145,.2,.175],[[.4,.71],.1,.15,.145]],head:{rows:[[-.14,.12,-.3,.26],[.02,.28,-.44,.44],[.2,.35,-.5,.53],[.38,.33,-.51,.54],[.54,.225,-.47,.44],[.66,.115,-.43,.32],[.74,.04,-.4,.23]],muzzle:[[.52,.12,-.42,.27],[.67,.065,-.45,.24],[.78,.005,-.455,.225],[.86,-.045,-.42,.185],[.9,-.1,-.33,.12]],lip:[[.56,-.48],[.68,-.475],[.8,-.46],[.91,-.44]],nose:[[.89,-.085],[.03,.036,.058]],eye:[.63,.05,.3]},ear:[.17,.27,.29],pinna:[[[-.085,-.04],[-.092,.03],[-.062,.115],[-.014,.195],[.034,.12],[.07,.04],[.084,-.03]],[[-.085,-.04],[-.092,.03],[-.07,.092],[-.036,.1],[-.042,.135],[-.014,.18],[.034,.115],[.07,.04],[.084,-.03]]],turn:[.36,.6,0],cheek:[[.34,-.26,.42],[.24,.23,.18]],leg:[.045,.04],thigh:.23,foot:[.12,.06,.06],side:.2,coat:[1500,.066],crest:[[.31,.785],[.2,.795],[.06,.745],[-.14,.705],[-.36,.715]],hackle:.13,eye:.021,res:.0225,bones:!1};function SC(e,t){let n=new xu(e.at,t?-.1:-.08,e.L),r=n.p(...e.ear),i=Array.from({length:e.tail.n},(t,n)=>[e.tail.from[0]-e.tail.step*n,e.tail.from[1]]),a={...e.J,head:e.at,jaw:n.p2(.38,-.26),ear:r,tail:i,tongue:[n.p2(.5,-.4),n.p2(.76,-.395)]},o=[[`fangs`,`head`,n.p(.82,e.head.lip[2][1])]];for(let t=0;t<4;t++){let n=e.crest[t],r=e.crest[t+1];o.push([`mane${t+1}`,[`neck2`,`chest`,`body`,`hips`][t],[(n[0]+r[0])/2,(n[1]+r[1])/2-.03,0]])}for(let t=0;t<e.tail.n-1;t++)o.push([`puff${t+1}`,`tail${t+1}`,[i[t][0],i[t][1],0]]);for(let[t,r]of[[`R`,1],[`L`,-1]])o.push([`blade${t}`,`chest`,[e.J.fore[0][0]-.04,.71,r*e.J.foreZ*.8]],[`claws${t}`,`f4${t}`,[e.J.fore[3][0]+e.foot[0]*.45,e.foot[1]*.6,r*e.J.foreZ]],[`whisk${t}`,`head`,n.p(.8,-.28,r*.13)]);let s=e=>Math.sin(e.x*(t?34:46)+Math.sin(e.y*13)*1.6+1.5*e.noise(6,6,6))*.5+.5,c=r=>{let i=r.tag;if(i===`tooth`)r.set(0xe9e0cc,.62,.5);else if(i===`claw`)r.set(0xc9bda6,.3,.6);else if(i===`crest`)r.set(t?4860436:1380880,.007,.2),r.nx=-.1,r.ny=.1,r.nz=r.z<0?-1:1;else{if(t?r.set(9065766,.0085,.2).mix(4859666,.75*G(.45,.8,s(r)),.005).mix(0xcdbca4,.75*G(-.25,-.75,r.ny),.014):r.set(3880238,.0085,.2).mix(1315087,.8*G(.45,.8,s(r)),.005).mix(8155748,.45*G(-.25,-.75,r.ny),.012),(i===`paw`||i===`toe`)&&r.mix(t?0xb9a891:1709587,.7,t?.012:.006),i===`tail`&&r.mix(1314830,.75*G(.2,.7,Math.sin(r.x*40)),.007),i===`ear`&&r.mix(0x9a6f62,.5*G(.25,.75,r.nx),.012),i===`head`||i===`jaw`||i===`nose`){let[a,o,s]=n.uvw(r.x,r.y,r.z),c=Math.abs(s),[[l,u],[d,f,p]]=e.head.nose;r.mix(t?0xd8c9b2:9076592,.6*G(.62,.8,a)*G(0,-.2,o),.014).mix(1183244,.8*G(.055,.02,Math.hypot(a-e.head.eye[0],o-e.head.eye[1])-.55*e.eye/e.L)*G(.1,.16,c),.007),Math.hypot((a-l)/d,(o-u)/f,s/p)<1.6&&r.set(t?8211008:3809308,.014,.6),i===`jaw`&&r.ny>.35&&r.set(8006702,.03,.6),i===`head`&&r.ny<-.5&&a>.55&&r.mix(1707789,.8,.007)}r.shade(1+.2*r.noise(30,16,30))}},l=e.line.map(([e,t,n,r])=>[e,(t+n)/2,(t-n)/2,(t-n)/2,r]),[u,d]=e.cheek,f=e.head.eye,[[p,m],[h,g,_]]=e.head.nose,v=t?[[.36,-.35,-.52,.22],[.54,-.41,-.545,.21],[.68,-.42,-.53,.18],[.785,-.41,-.495,.12]]:[[.37,-.315,-.46,.17],[.55,-.375,-.49,.165],[.7,-.385,-.485,.145],[.805,-.375,-.455,.1]],y=[n.tube(`head`,e.head.rows,{tag:`head`,k:.03,box:2.2,cap:[.7,.35],steps:8}),n.tube(`head`,e.head.muzzle,{tag:`head`,k:.016,box:2.4,cap:[.5,.35],steps:8,axis:-.2}),n.ell(`head`,[p,m,0],[h,g,_],{k:.006,tag:`nose`}),n.tube([[`head`,.2],[`jaw`,.9]],[[.14,v[0][1]+.02,v[0][2]+.03,.2],[.34,v[0][1],v[0][2],.19],[.5,v[1][1],v[1][2],.16]],{tag:`head`,k:.03}),...W(n.ell(`head`,u,d,{k:.04,tag:`head`}),n.ell(`head`,[f[0]-.06,f[1]+.1,f[2]*.85],[.1,.035,.08],{k:.022,tag:`head`,e:[.2,.3,-.35]}),n.ell(`head`,[f[0]+.07,f[1]-.01,f[2]+.05],[.09,.065,.08],{k:.02,sub:!0}),n.ell(`head`,[.81,e.head.lip[2][1]+.1,.085],[.09,.09,.09],{k:.014,tag:`head`}))],b=[pu(l,{cap:[.5,.45]}),...mu(e.neck.map(([e,t,n,r])=>[e[0],e[1],t,n,r]),{cap:[1,.4]}),...y,...gu(a,e.leg[0],e.foot,{bulk:t?1.15:1}),..._u(a,e.leg[1],e.thigh,e.foot.map(e=>e*.94)),yu(a,e.tail.r),...W(H([[`bladeR`,0],[`bladeR`,.55],[`chest`,1]],[[a.fore[0][0]-.09,e.line[6][1]+(t?-.03:.012),.02,.02,.014,e.J.foreZ*.5],[a.fore[0][0]-.06,.7,.045,.05,.022,e.J.foreZ*.85],[a.fore[0][0]-.01,.61,.05,.05,.024,e.J.foreZ*1.1]],{k:.03,tag:`trunk`,soft:.02,grip:2.4,cap:[.9,.6]})),...e.bones?W(U(`hips`,[-.345,.72,.045],[.036,.026,.018],{k:.022,tag:`trunk`,e:[0,0,.4]})):[U(`belly`,[-.07,.335,0],[.22,.09,.17],{k:.08,tag:`trunk`})]],x=e.bones?(e,t,n)=>{let r=G(-.42,-.36,e)*G(.2,.12,e)*G(.62,.68,t)*G(.035,.008,Math.abs(n)),i=G(-.09,-.02,e)*G(.15,.09,e)*G(.48,.53,t)*G(.68,.62,t);return .006*r*Math.sin(e*130)-.004*i*(.5+.5*Math.sin((e+(t-.5)*.3)*190))}:void 0,S=e.head.lip[2][1],C=W(oc(`fangs`,n.p(.825,S+.03,.095),n.p(.82,S-.18,.09),.026*e.L,.003*e.L,{tag:`tooth`,k:.002}),oc(`fangs`,n.p(.86,S+.02,.045),n.p(.862,S-.05,.045),.011*e.L,.004*e.L,{tag:`tooth`,k:.002})),w=W(oc(`teeth`,n.p(.81,S-.05,.075),n.p(.818,S+.095,.078),.021*e.L,.003*e.L,{tag:`tooth`,k:.002})),T=W(...[-.62,-.05,.52].map(n=>{let r=a.fore[3][0]+e.foot[0]*.62,i=e.J.foreZ+n*e.foot[2],o=t?.05:.044;return H(`clawsR`,[[r,e.foot[1]*.62,.0062,.0062,.0045,i],[r+o*.6,e.foot[1]*.62,.0045,.0045,.0034,i*1.02],[r+o,e.foot[1]*.1,.0012,.0012,.001,i*1.03]],{tag:`claw`,k:.001,cap:[.3,.3]})})),E=(n,i,a)=>cc(n,[r[0],r[1],r[2]*a],i,t?.02:.013,{e:[e.turn[0]*a,e.turn[1]*a,e.turn[2]],fold:5*a,tag:`ear`,k:.008,sharp:!0}),D=Array.from({length:e.tail.n-1},(t,n)=>[`puff${n+1}`,(n+.5)/(e.tail.n-1)]),O=(t,n,i)=>{let[a,o]=n.reduce((e,t)=>t[1]>e[1]?t:e),s=(n[n.length-1][0]-n[0][0])*.33;return oc(t,[r[0],r[1]-.01,(r[2]-.006)*i],[r[0]+a*.85-o*.03,r[1]+o*.82,(r[2]+o*.82*Math.sin(e.turn[0]))*i],s,.008,{tag:`ear`,k:.01})},k=[{res:e.res,fine:[...n.fine(t?.0125:.0105),[1,0,.06,t?.013:.0105],[2,-e.J.foreZ*1.4,e.J.foreZ*1.4,t?.018:.0125]],paint:c,prims:b,displace:x,pad:.001},{res:t?.0105:.0085,paint:c,prims:[n.tube(`jaw`,v,{tag:`jaw`,box:2.3})]},{res:t?.008:.0064,paint:c,prims:[E(`earR`,e.pinna[0],1),E(`earL`,e.pinna[1],-1),O(`earR`,e.pinna[0],1),O(`earL`,e.pinna[1],-1)],cast:.3},{res:.0036,paint:c,prims:w},{res:.0036,paint:c,prims:C,cast:0},{res:.0036,paint:c,prims:T,cast:0},{res:e.res,paint:c,cast:0,dim:0,prims:vu(a,e.thigh,e.side,e.leg[1])},{res:.014,paint:c,cast:0,dim:0,prims:[H([[`mane1`,.08],[`mane2`,.36],[`mane3`,.64],[`mane4`,.95]],e.crest.map(([e,t],n)=>[e,t-.03,.017,.017,[.014,.024,.03,.028,.014][n]]),{tag:`crest`,cap:[.8,.8]})]},{res:t?.02:.0125,paint:c,cast:0,dim:0,prims:[H(D,i.map(([t,n],r)=>{let a=e.tail.r[Math.min(e.tail.r.length-1,Math.floor(r/i.length*e.tail.r.length))]*.82;return[t,n,a,a,a]}),{tag:`tail`,soft:.02})]}],A=/* @__PURE__ */ new Set([`paw`,`toe`,`nose`,`jaw`,`ear`,`tail`,`claw`]),[j,M]=e.coat,ee={count:j,width:t?.24:.2,lift:t?.2:.26,droop:.15,mess:.6,relief:.35,lay:e=>e.tag===`leg`?[-.5,-1,0]:e.tag===`neck`?[-.8,-.8,0]:[-1,-.4,0],len:e=>A.has(e.tag)?0:e.tag===`head`?M*.9*G(.42,.18,n.uvw(e.x,e.y,e.z)[0]):e.tag===`leg`?e.y<.2?0:M*(.35+.6*G(-.3,-.8,e.nx)):M*(.6+.7*G(-.3,-.8,e.ny)+(t?.4*G(.2,.32,e.x):0))},N={count:t?220:90,within:[n.p(.02,-.55,-.7),n.p(.55,.05,.7)].map((e,t)=>t?[e[0],e[1],Math.abs(e[2])]:[e[0],e[1],-Math.abs(e[2])]),width:.2,lift:.35,droop:.1,mess:.4,relief:.4,lay:e=>[-.7,-.8,Math.sign(e.z)*.4],len:e=>e.tag===`head`||e.tag===`neck`?(t?.085:.05)*G(.15,.6,Math.abs(e.nz)):0},P={shell:8,count:e.tail.count,width:.16,lift:.62,droop:0,mess:.4,relief:.35,lay:()=>[-1,0,0],len:t=>e.tail.hair*(.75+.35*t.noise(20,20,20))*G(e.tail.from[0]+.02,e.tail.from[0]-.06,t.x)},F={shell:7,count:t?110:90,width:.17,lift:.16,droop:0,mess:.45,relief:.35,lay:()=>[-1,.6,0],len:n=>e.hackle*(.7+.4*G(-.3,0,n.x))*G(t?.3:.22,t?.12:.08,n.x)},te=[1,-1].flatMap(e=>[[.83,-.24,.12,.15,.24,.17],[.8,-.28,.15,-.15,.02,.2],[.77,-.32,.165,-.35,-.22,.18]].map(([t,r,i,a,o,s])=>{let c=n.p(t,r,i*e),l=(t,n)=>[c[0]+(a+.75)*s*t,c[1]+o*s*t-.05*t*t,c[2]+e*s*.75*t,n];return{bones:e>0?`whiskR`:`whiskL`,pts:[l(0,.0022),l(.5,.0017),l(1,5e-4)],color:0xcfc8bc,tone:.2}}));return{bones:[...fu(a),...o],scale:t?1:.64,turn:t?13:24,yaw:.16,sculpt:{shells:k,fur:[ee,N,P,F],strips:te},eyes:{bone:`head`,from:n.p(f[0]-.09,f[1]-.01,f[2]*.45),dir:[.85,.08,1],r:e.eye,iris:t?0xc88a2a:0xa9b64a,pupil:`slit`,pupilSize:.34,glow:1,slant:t?.5:.36,round:.72,lid:657158},coat:{rim:.5,form:.6,hair:.5,far:.5},animate:r=>new yC(r,{w:1.12,h:t?.8:.76,thick:t?.3:.135,crouch:.2,...wu(n,e.head),speeds:t?[1.5,2.9,5]:[1.6,3.7,7.5],shift:5,strides:t?[.8,1.35,2.1]:[.86,1.55,3],flex:t?.26:.46,bounce:t?.05:.035,lift:t?.08:.11,neck:t?-.05:-.08,neckRun:-.3,floppy:.3},t,e.tail.r[0])}}let CC=()=>SC(bC,!1),wC=()=>SC(xC,!0),TC=.17,EC=.29,ew=.68,tw=[0,.2,.17,.07];function nw(e){let t=(t,n=EC)=>[e[0]+n*Math.cos(t),e[1]+n*Math.sin(t)*Math.sin(ew),e[2]+n*Math.sin(t)*Math.cos(ew)],n=Array.from({length:16},(e,n)=>t(n/16*Math.PI*2)),r={color:9077362,tone:.012},i=(e,n)=>{let[r,i,a]=t(e,EC*Math.sqrt(1-.94*n*n));return[r,i-.52*n,a,.0042]};return{bones:[[`net1`,`stick`,e],[`net2`,`net1`,[e[0],e[1]-TC,e[2]]],[`net3`,`net2`,[e[0],e[1]-2*TC,e[2]]]],prims:n.map((e,t)=>oc(`stick`,e,n[(t+1)%16],.0115,.0115,{k:.002,tag:`hoop`})),strips:[...Array.from({length:10},(e,t)=>({bones:[[`stick`,0],[`net1`,.16],[`net2`,.5],[`net3`,.85]],pts:[0,.36,.7,1].map(e=>i(t/10*Math.PI*2+e*.5,e)),across:[0,0,1],...r})),...Array.from({length:10},(e,t)=>({bones:[[`stick`,0],[`net1`,.16],[`net2`,.5],[`net3`,.85]],pts:[0,.36,.7,1].map(e=>i(t/10*Math.PI*2-e*.5,e)),across:[1,0,0],...r})),...[.3,.6,.86].map((e,t)=>({bones:`net${t+1}`,pts:Array.from({length:13},(t,n)=>i(n/12*Math.PI*2,e)),across:[0,1,0],...r}))]}}var rw=class{b;x=/* @__PURE__ */ new Float64Array(4);y=/* @__PURE__ */ new Float64Array(4);px=/* @__PURE__ */ new Float64Array(4);py=/* @__PURE__ */ new Float64Array(4);fresh=!0;side=1;constructor(e){this.b=[1,2,3].map(t=>e.i(`net${t}`))}floor(e,t,n){return t.y+n*(this.x[e]-t.x)+tw[e]}step(e,t,n,r,i=0){let{b:a,x:o,y:s,px:c,py:l}=this,u=a[0];e.fk(u,u);let d=t.x+n*e.wx[u],f=t.y+e.wy[u];if(this.fresh||n!==this.side||Math.hypot(d-o[0],f-s[0])>2.5){this.fresh=!1,this.side=n;for(let e=0;e<4;e++)o[e]=c[e]=d,s[e]=l[e]=Math.max(this.floor(e,t,i),f-e*TC)}let p=Math.min(6,Math.max(1,Math.ceil(r/.012))),m=r/p,h=o[0],g=s[0];for(let e=1;e<=p;e++){o[0]=h+(d-h)*e/p,s[0]=g+(f-g)*e/p;for(let e=1;e<4;e++){let n=(o[e]-c[e])*.975,r=(s[e]-l[e])*.975;c[e]=o[e],l[e]=s[e],o[e]+=n,s[e]=Math.max(this.floor(e,t,i),s[e]+r-9.8*m*m)}for(let e=0;e<3;e++)for(let e=1;e<4;e++){let t=o[e]-o[e-1],n=s[e]-s[e-1],r=Math.hypot(t,n)||1e-6,i=(r-TC)/r;e===1?(o[e]-=t*i,s[e]-=n*i):(o[e]-=t*i*.5,s[e]-=n*i*.5,o[e-1]+=t*i*.5,s[e-1]+=n*i*.5)}}for(let t=0;t<3;t++){let r=a[t],i=e.parent[r];e.rz[r]=Math.atan2(s[t+1]-s[t],(o[t+1]-o[t])*n)+Math.PI/2-e.wa[i],e.fk(r,r)}}},iw=class{range;man;glass;group=new wt;u;free;power=1;a={x:0,y:0,z:0};b={x:0,y:0,z:0};at={x:.5,y:1.15};world=null;constructor(e,t,n){this.range=e,this.man=t,this.glass=n;let r=[],i=[];for(let e=0;e<=10;e++){let t=(e/10)**1.6;if(r.push(t,-1,0,t,1,0),e){let t=e*2;i.push(t-2,t-1,t,t-1,t+1,t)}}let a=r.length/3;r.push(-1,-1,1,1,-1,1,1,1,1,-1,1,1),i.push(a,a+1,a+2,a,a+2,a+3);let o=new ti;o.setAttribute(`position`,new mr(r,3)),o.setIndex(i),this.free=e,this.u={uInk:hs.uInk,uTime:hs.uTime,uFrom:{value:new L},uDir:{value:new ye(1,0,e,0)},uPower:{value:1},uEnd:{value:e}};let s=new ia(o,new uo({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1,vertexShader:`uniform vec3 uFrom; uniform vec4 uDir; varying vec3 vP; varying vec2 vW; void main(){ vP = position; vec3 p; if (position.z > .5) p = vec3(uFrom.xy + position.xy * .34, uFrom.z + .03); else { float d = position.x * uDir.z, w = .035 + d * ${Math.tan(.15).toFixed(4)}; p = vec3(uFrom.xy + uDir.xy * d + normalize(vec2(-uDir.y, uDir.x) + 1e-5) * w * position.y, mix(uFrom.z, -0.62, smoothstep(0., .9, d))); } vec4 q = modelMatrix * vec4(p, 1.); vW = q.xy; gl_Position = projectionMatrix * viewMatrix * q; }`,fragmentShader:`uniform float uInk, uTime, uPower, uEnd; uniform vec4 uDir; varying vec3 vP; varying vec2 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
        void main(){ float a; if (vP.z > .5) { float r = length(vP.xy); a = (exp(-r * r * 38.) * .9 + .22 * pow(max(0., 1. - r), 3.)) * mix(.3, 1.6, uDir.w); }
          else { float d = vP.x * uDir.z, e = 1. - abs(vP.y), fog = .72 + .56 * vn(vW * vec2(.9, 1.6) + vec2(-uTime * .22, uTime * .05)) * vn(vW * 2.3 + uTime * .13 + 7.); a = smoothstep(0., .62, e) * (.62 + .38 * e * e) * mix(1., .4, smoothstep(.0, .8, vP.x)) * smoothstep(1., .86, vP.x) * smoothstep(uEnd, uEnd - .5, d) * fog * .3 + exp(-d * 9.) * e * .35; }
          gl_FragColor = vec4(mix(vec3(1., .93, .74), vec3(1.), uInk) * a * uPower, 1.); }`}));s.renderOrder=4,s.frustumCulled=!1,s.name=`torchlight`,s.onBeforeRender=()=>this.alone(),this.group.add(s),this.group.userData.torch=this}follow(e){let{a:t,b:n,u:r,man:i,glass:a}=this,o=i.r,s=o.root.parent,c=s.parent,l=o.i(`torch`);this.group.parent!==c&&(c.add(this.group),this.group.position.set(0,0,0)),this.world=e.world,t.x=a[0],n.x=a[0]+1,t.y=n.y=a[1],t.z=n.z=a[2],o.carry(l,-1,t),o.carry(l,-1,n);let u=Math.cos(s.rotation.y),d=Math.sin(s.rotation.y),f=t.x*u+t.z*d,p=n.x*u+n.z*d;t.z=t.z*u-t.x*d,n.z=n.z*u-n.x*d,t.x=f,n.x=p,this.at.x=Math.abs(t.x),this.at.y=t.y,r.uFrom.value.set(t.x,t.y,t.z),this.point(n.x-t.x,n.y-t.y,n.z-t.z,t.x,t.y,e.dt);let m=i.light;this.power=Y(this.power,m,m<this.power?16:6,e.dt),r.uPower.value=this.power}point(e,t,n,r,i,a){let{u:o,range:s}=this,c=this.man.self.me,l=this.world;if(o.uDir.value.set(e,t,Math.max(.05,s-Math.abs(r)),K(n,0,1)**2),!l||!c){o.uEnd.value=s;return}let u=c.x+r,d=c.y+i,f=Math.sign(e)||1,p=0,m=s;if(l.sees(u,d,u+f*m,d))p=m;else for(let e=0;e<6;e++){let e=(p+m)/2;l.sees(u,d,u+f*e,d)?p=e:m=e}this.free=Y(this.free,p/Math.max(.2,Math.hypot(e,t)),18,a),o.uEnd.value=this.free+.25}alone(){let e=this.man.r.root.parent,t=this.man.self.me,{u:n,at:r}=this;e&&!e.visible&&t&&this.world&&(n.uFrom.value.set(t.facing*r.x,r.y,0),n.uPower.value=this.power=t.isBlind(this.world)?.2:q(this.power,1,.1),this.point(t.facing,-.05,0,t.facing*r.x,r.y,1/60))}};let aw=(e,t,n,r)=>t===`dead`?(1-J(.5,2.2,n))*(Math.sin(r*31)+Math.sin(r*47)>.2?1:.35):e?.2+.05*Math.sin(r*9)*Math.sin(r*2.3):1;var ow=class extends Cd{x=0;y=0;lean=0;bend=0;chest=0;neck=0;face=0;yaw=0;tilt=0;jaw=0;lids=1;turn=0;twist=0;aside=0;shrug=0;fx=/* @__PURE__ */ new Float64Array(2);fy=/* @__PURE__ */ new Float64Array(2);fa=/* @__PURE__ */ new Float64Array(2);hx=/* @__PURE__ */ new Float64Array(2);hy=/* @__PURE__ */ new Float64Array(2);fist=/* @__PURE__ */ new Float64Array(2);index=0;hold=0;px=.2;py=1.71;sa=0;two=0;gd=-.3;floor=0;gone=0;lx=0;ly=0;la=0;aim=0;shoe=1;lay=0};let sw=.3617,cw=[-.12,.055],lw=[.055,.055],uw=(e,t,n,r)=>{e.hx[t]=.3164*Math.sin(n)+sw*Math.sin(n+r),e.hy[t]=-.3164*Math.cos(n)-sw*Math.cos(n+r)},dw=(e,t,n,r)=>{e.hx[t]=n,e.hy[t]=r},fw=(e,t,n,r=0,i=0)=>{e.fx[0]=t,e.fx[1]=n,e.fy[0]=e.fy[1]=0,e.fa[0]=r,e.fa[1]=i},pw=(e,t,n,r,i,a=()=>1)=>({name:e,rate:n,out:r,want:(e,n)=>t.includes(e.state)?a(e,n.q,n):0,pose:(e,t)=>i(e,t.q,t)}),mw=e=>Math.sin(e*23)*.6+Math.sin(e*37+1)*.4,hw=(e,t,n,r)=>{let i=xl(e/t);return J(n,n+.06,i)*(1-J(r,r+.12,i))},gw=(e,t)=>{dw(e,0,.17,-.12),e.fist[0]=1,e.two=e.floor=0,e.sa=t.role===`catcher`?2.62:2.5},_w=(e,t,n,r)=>{let i=Math.sin(n.phase*bl*2+.6)*n.move;dw(e,0,.1+.02*i,.06+.03*i),e.two=1,e.gd=-.3,e.floor=0,e.fist.fill(1),e.sa=(t.role===`catcher`?1.95:2.05)+.07*i+r*.16*mw(n.t*.6)},vw=(e,t)=>e<t?Math.acos(Math.max(0,e/t)):0,yw=(e,t,n,r)=>r>0?Math.max(e,vw(t-.03,n)):Math.min(e,-vw(t-.03,n)),bw=(e,t)=>e.look?K(Math.atan2(e.look.y+1.44-t.eyeY,Math.max(.5,Math.abs(e.look.x))),-1.05,.8):-.12,xw=[pw(`stand`,[`stand`,`idle`],5,8,(e,t,n)=>{let r=n.t+t.seed;if(e.yaw=.3+.25*Math.sin(r*.43),t.role===`broom`){let t=J(-.25,.1,Math.sin(r*.5)),n=Math.sin(r*2.9);e.floor=1,e.two=1,e.gd=q(-.4,-.3,t),e.fist.fill(1),dw(e,0,q(.36,.24+.08*n,t),0),e.sa=q(-1.5,-1.08+.17*n,t),e.lean-=q(.12,.05+.03*n,t),e.bend-=.07,e.chest-=.15,e.face=q(-.12,-.6,t),e.twist=.12*n*t,e.y-=.02,e.neck-=.08,fw(e,.2,q(-.12,0,t))}else t.role===`catcher`?(gw(e,t),e.sa=2.5+.03*Math.sin(r*.7),e.lean-=.03,uw(e,1,.08,.18),e.face=-.1):t.role===`thrower`&&(uw(e,0,.12,.5),uw(e,1,-.35,1.15),e.face=-.1)}),pw(`patrol`,[`patrol`,`walk`,`trot`],6,8,(e,t,n)=>{let r=n.t+t.seed,i=1-n.move;t.stick&&gw(e,t),t.role===`flashlight`&&(e.aim=-.05+.1*Math.sin(r*.8)+.05*Math.sin(r*2.1)+i*.1*Math.sin(r*1.5),e.face=-.1+e.aim*.8),e.yaw=.16+.3*i*Math.sin(r*1.3)}),pw(`notice`,[`notice`],26,9,(e,t,n)=>{let r=n.on,i=J(0,.05,r)*(1-J(.1,.24,r)),a=J(.12,.26,r),o=bw(n.p,t);e.y+=.035*i,e.x=-.05*i,e.lean=q(.1,-.16,a),e.bend*=1-.6*i,e.chest=q(.05,e.chest,a),e.shrug=.06*i+.02,e.face=q(.1,o,a),e.yaw=.12,e.jaw=J(.06,.16,r),fw(e,.2,-.16,0,.35*i),dw(e,1,q(.22,.66*Math.cos(o*.8),a),q(-.12,.66*Math.sin(o*.8)+.05,a)),e.index=a,e.fist[1]=a,t.stick?(dw(e,0,.04-.1*i,-.42+.26*i),e.two=0,e.floor=0,e.sa=2.05+.3*i,e.fist[0]=1):t.role===`thrower`&&uw(e,0,-.5-.3*i,1.2),e.aim=q(.35,o,a)}),pw(`chase`,[`chase`,`run`],13,9,(e,t,n)=>{let r=1-n.move,i=bw(n.p,t);e.face=q(-.1,i,.75),e.yaw=.08,e.jaw=.45*hw(n.t+t.seed,1.1,.1,.45),e.lean-=.05*r,t.stick?_w(e,t,n,r):t.role===`flashlight`&&(dw(e,1,.42+.05*mw(n.t*.3),-.02),e.fist[1]=0),e.aim=q(-.05,i,.8)+.05*Math.sin(n.phase*bl*2)*n.move,r>.02&&(e.y+=r*.02*Math.abs(Math.sin(n.t*9)),e.fx[0]=q(e.fx[0],.26,r),e.fx[1]=q(e.fx[1],-.12,r))}),pw(`windup`,[`windup`],24,30,(e,t,n)=>{let r=J(0,.2,n.on);e.x=-.06*r,e.y=-.06*r,e.lean=.12*r,e.bend=.12*r,e.chest=.2*r,e.face=q(-.1,bw(n.p,t)*.8,.8),e.yaw=.1,e.jaw=r,fw(e,.3,-.24,0,.3*r),e.fy[0]=.12*r,e.fa[0]=-.25*r,t.stick?(dw(e,0,q(.05,-.13,r)+.9*r*(1-r),q(.1,.57,r)),e.two=1,e.gd=-.26,e.floor=0,e.fist.fill(1),e.sa=q(2.1,2.5,r)):(dw(e,0,-.1-.12*r,.3),dw(e,1,.25,.42*r),e.fist[1]=0,e.aim=1.1*r)}),pw(`swing`,[`swing`],60,9,(e,t,n)=>{let r=n.on,i=K(r/.085,0,1)**1.7,a=J(.34,.6,r),o=Math.exp(-Math.max(0,r-.085)*13)*Math.sin(Math.max(0,r-.085)*42),s=i*(1-.55*a);e.x=q(-.06,.2,s),e.y=q(-.06,-.2,s),e.lean=q(.12,-.42,s),e.bend=q(.12,-.24,s),e.chest=q(.2,-.3,s),e.neck=-.1,e.face=q(-.1,-.6,s),e.yaw=.1,e.jaw=1-s,fw(e,q(.35,.68,i),-.26,0,.75*s),t.stick?(dw(e,0,q(-.13,t.role===`catcher`?.22:.34,s),q(.57,-.36,s)),e.two=1,e.gd=-.3,e.floor=0,e.fist.fill(1),e.sa=q(2.5,t.role===`catcher`?-.56:-.72,i)+.13*o+.75*a):(dw(e,0,q(-.2,.55,s),q(.35,-.3,s)),dw(e,1,q(.25,.6,s),q(.4,-.22,s)),e.fist[1]=J(.07,.12,r),e.aim=q(1.1,-.9,s))}),pw(`throw`,[`throw`,`stand`],14,9,(e,t,n)=>Sw(e,t,n),(e,t)=>e.state===`throw`||t.lob?1:0),pw(`seek`,[`seek`],7,8,(e,t,n)=>{let r=n.t+t.seed,i=Math.sin(r*1.9);e.y-=.06,e.lean-=.12,e.bend-=.1,e.chest-=.12,e.neck-=.06,e.face=-.22+.1*Math.sin(r*1.3),e.yaw=.2+.4*i,t.stick?(dw(e,0,.3,-.34),e.two=1,e.gd=-.3,e.floor=0,e.fist.fill(1),e.sa=-.32+.12*i):t.role===`flashlight`?e.aim=-.1+.2*Math.sin(r*2.6):uw(e,0,.1,.9)}),pw(`look`,[`look`],8,8,(e,t,n)=>{let r=n.t+t.seed;e.lean-=.1,e.neck-=.1,e.face=-.12+.12*Math.sin(r*2.1),e.yaw=.25+.35*Math.sin(r*1.7),fw(e,.2,-.08),t.role===`flashlight`&&(e.aim=-.02+.22*Math.sin(r*2.4)),e.hold=1,e.px=.225,e.py=1.785,e.fist[1]=0,t.stick&&(dw(e,0,.06,-.42),e.two=e.floor=0,e.fist[0]=1,e.sa=t.role===`catcher`?2.25:1.98)},(e,t)=>+!t.busy),pw(`mend`,[`look`],9,8,(e,t,n)=>{let r=t.beat?xl(t.beat):xl(n.t*1.4),i=J(.12,.7,r)*(1-J(.86,1,r));e.lean-=.06-.1*i,e.chest+=.12*i,e.face=-.25,e.yaw=.05,fw(e,.22,-.1),dw(e,1,q(.5,.16,i),q(-.4,.38,i)),e.fist[1]=1,e.x=-.02*i,t.stick&&(dw(e,0,.12,-.4),e.two=0,e.sa=-1.5,e.floor=1,e.fist[0]=1)},(e,t)=>+(t.busy===`mender`)),pw(`freeze`,[`look`],16,8,(e,t,n)=>{let r=Math.sin(n.t*2.3),i=mw(n.t*.3)*.02;e.y=-.13,e.x=.02*r,e.lean=-.1+.03*r,e.bend=-.12,e.chest=-.04+i,e.neck=-.2,e.face=-.95,e.yaw=.2,fw(e,.27,-.25,.45,.3),e.shrug=.06,dw(e,0,.27,-.3+i),e.two=1,e.gd=-.36,e.floor=0,e.fist.fill(1),e.sa=.07*r+i*3,e.aside=.05*Math.sin(n.t*1.9)},(e,t)=>+(t.busy===`bather`)),pw(`above`,[`look`],12,8,(e,t,n)=>{let r=J(0,.25,n.on);e.y-=.1*r,e.lean=.1*r,e.chest=.14*r,e.neck=.1*r,e.face=+r,e.yaw=.35,e.jaw=r,fw(e,.2,-.16),dw(e,1,.1,.48*r),e.fist[1]=0,t.stick&&(dw(e,0,.22,.12*r),e.two=e.floor=0,e.sa=.5)},(e,t)=>t.busy===`catcher`&&e.grounded?1:0),pw(`home`,[`home`],6,8,(e,t,n)=>{let r=hw(n.on,9,.02,.1);if(e.face=-.24,e.yaw=.14,e.chest-=.05,t.stick&&gw(e,t),e.aim=-.24+.04*Math.sin(n.phase*bl),r>0){let t=.12*Math.sin(n.on*15)*r;dw(e,1,q(e.hx[1],.24+t,r),q(e.hy[1],.12,r)),e.fist[1]*=1-r,e.jaw=.5*r}}),pw(`stagger`,[`stagger`],26,6,(e,t,n)=>Cw(e,t,n)),pw(`quarrel`,[`quarrel`],9,8,(e,t,n)=>{let r=t.role!==`thrower`,i=n.t+t.seed,a=hw(i,1.7,.02,.6),o=mw(i*.85)*a;e.lean=r?.06:-.3,e.chest=r?.1:-.16,e.face=r?.55:-.7,e.yaw=.18,e.jaw=.8*a,fw(e,.24,-.14,0,.25*a),e.y+=.02*a,dw(e,1,(r?.36:.5)+.04*o,(r?.4:.06)+.07*o+.1*a),e.fist[1]=1,t.stick?(dw(e,0,.05,-.4+.08*a),e.two=e.floor=0,e.sa=1.98+.12*o):uw(e,0,-.45,1.5)}),pw(`shoe`,[`quarrel`],16,7,(e,t,n)=>Sw(e,t,n),(e,t)=>+(t.war>=0&&(t.throwing>0||t.since<.42))),pw(`caged`,[`caged`],7,8,(e,t,n)=>{let r=n.on%2.3,i=(1-J(.45,.7,r))*(n.on>.3),a=Math.sin(n.on*62)*i;e.turn=1.12,e.x=.03*a,e.y=-.05-.03*(1-i),e.lean=q(-.2,-.08,i)+.02*a,e.chest=q(-.3,-.14,i),e.neck=-.2,e.face=q(-.45,.1,i),e.yaw=-.35,e.jaw=.8*i,fw(e,.2,.02),dw(e,0,.46,.08),dw(e,1,.46,.12),e.fist.fill(1),e.two=e.floor=0,e.gone=1,e.lx=-.75,e.ly=.08,e.la=.11}),pw(`sleep`,[`sleep`],5,9,(e,t,n)=>{let r=Math.sin(n.t*1.55);e.turn=.95,e.x=-.34,e.y=-.4,e.lean=.34+.012*r,e.bend=-.16,e.chest=-.3+.045*r,e.neck=-.5,e.face=-.85+.07*r,e.yaw=-.25,e.tilt=.4,e.jaw=.35+.35*J(0,1,r),e.lids=0,fw(e,.33,.2,0,0),e.fa[0]=-.3,e.fy[0]=.055,e.fy[1]=.03,dw(e,0,.3,-.5),dw(e,1,.2,-.46),e.fist.fill(.25),e.two=e.floor=0,e.gone=1,e.lx=.42,e.ly=.47,e.la=1.82;let i=J(0,.5,n.p.excited);e.neck+=.3*i,e.face+=.45*i,e.tilt-=.55*i,e.chest+=.1*i,e.jaw*=1-i}),pw(`swim`,[`swim`],9,7,(e,t,n)=>{let r=n.t,i=Math.sin(r*7.8),a=Math.sin(r*7.8+2.4),o=hw(r,2.7,0,.35);e.y=0,e.x=0,e.lean=-.1+.04*i,e.chest=.05,e.face=.3+.1*i,e.yaw=.5*Math.sin(r*1.1),e.jaw=.4+.6*o;for(let t=0;t<2;t++){let n=r*5+t*Math.PI;e.fx[t]=.12+.24*Math.sin(n),e.fy[t]=.12+.1*Math.cos(n),e.fa[t]=.7}dw(e,0,.42+.1*a,.05+.2*i),dw(e,1,.36-.1*i,q(.05+.2*a,.55,o)),e.fist.fill(0),e.gone=2,e.shrug=.05}),pw(`air`,[`stand`,`patrol`,`notice`,`chase`,`windup`,`swing`,`throw`,`seek`,`home`,`stagger`,`look`,`quarrel`],12,16,(e,t,n)=>{let r=n.p.vy,i=J(5,9,Math.abs(t.top)),a=n.t;for(let n=0;n<2;n++){let r=a*11+n*Math.PI;if(e.fx[n]=q(n?-.16:.24,.1+.34*Math.sin(r),i),e.fy[n]=q(.12+(n?.1:.2),.2+.14*Math.cos(r),i),e.fa[n]=q(.5,.8,i),i>0){let r=e.hx[n],o=e.hy[n];uw(e,n,2.3+.9*Math.sin(a*13+n*2.6),.5),dw(e,n,q(r,e.hx[n],i),q(o,e.hy[n],i)),e.fist[n]=q(e.fist[n],t.stick&&!n?1:0,i)}}e.lean=q(e.lean,.18*K(r/8,-1,1)-.1,.7),e.bend=q(e.bend,.05,i),e.chest=q(e.chest,.1,i),e.jaw=Math.max(e.jaw,i),e.shrug=.05*i,e.floor=0,t.stick&&i>0&&(e.two*=1-i,e.sa=q(e.sa,1.2+.8*Math.sin(a*9),i))},e=>+!e.grounded),pw(`dead`,[`dead`],16,12,(e,t,n)=>{let r=n.s,i=J(0,.24,r),a=n.down*J(.12,.55,r),o=a**.55;e.lay=a,e.yaw=.1,e.tilt=.35*a,e.jaw=.25,e.lids=0,e.fist.fill(.2),e.index=e.two=e.floor=e.shrug=e.twist=0,e.y=q(-.4*i,t.role===`thrower`?-.8:-.835,a),e.x=q(.1*i,.12,a),e.lean=q(-.12,-1.47,a),e.bend=q(-.3,.04,a),e.chest=q(-.35,.02,a),e.neck=-.35+.25*a,e.face=q(-.9,-1.62,a),fw(e,q(.05,-.79,o),q(-.06,-.77,o),q(.9*i,1.5,a),q(.9*i,1.38,a)),dw(e,0,q(.05,.655,a),q(-.55,-.12,a)),dw(e,1,q(0,-.64,a),q(-.55,-.12,a)),e.gone=J(0,.4,r),e.lx=.35,e.ly=t.role===`catcher`?.11:.065,e.la=t.role===`catcher`?.15:.085})];function Sw(e,t,n){let r=t.throwing>0?t.throwing:0,i=r?1-r/.35:0,a=r?9:t.since,o=r?J(0,.6,i)*(1-J(.62,1,i)):0,s=r?J(.6,1,i):1-J(.12,.42,a),c=r?0:J(.3,.55,a)*(1-J(.8,1.05,a));e.lean=(t.busy===`quarrel`?-.12:0)-.03+.26*o-.36*s-.5*c,e.bend=-.06+.12*o-.14*s-.3*c,e.chest=-.12+.2*o-.2*s-.2*c,e.twist=.5*o-.4*s,e.y=-.02-.03*o-.08*s-.16*c,e.x=-.08*o+.12*s,e.neck=-.12,e.face=q(bw(n.p,t),-.9,c),e.yaw=.08,e.jaw=.8*s,fw(e,q(.2,.42,Math.max(s,.4*c)),-.16,0,.55*s),e.fy[0]=.13*o,e.fa[0]=-.3*o,e.hx[0]=q(q(q(.06,-.36,o),.52,s),.3,c),e.hy[0]=q(q(q(-.05,.28,o),r?.32:q(.32,-.5,J(0,.14,a)),s),-.62,c),dw(e,1,q(q(.34,.52,o),.05,Math.max(s,c)),q(q(-.2,.2,o),-.45,Math.max(s,c))),e.fist[0]=1-(r?0:1-J(.45,.6,a))*.8,e.fist[1]=0,e.index=o,e.shoe=r||a>.55?1:0}function Cw(e,t,n){let r=n.on,i=t.reels,a=n.p.vx*n.p.facing<0?-1:1,o=J(.8,1.2,i),s=J(0,.06,r)*(1-J(.16,.36,r)),c=o*J(.12,.34,r)*(1-J(i*.6,i*.92,r)),l=o*J(.3,.5,r),u=Math.sin(n.t*5.5),d=Math.max(s,c),f=1.5*c*(1-c),p=Math.sin(K(r/.42,0,1)*Math.PI);e.lay=c,e.x=.05*s*a-.12*c,e.y=-.03-.06*s-(t.role===`thrower`?.75:.81)*c,e.lean=q(-.05,-a*.42,s*(1-c))+.2*c*(1+.15*u*l),e.bend=-.12-.12*s-.1*c,e.chest=-.12-.14*c+.05*u*l,e.neck=-.12+.1*u*l,e.face=q(-.2,.2,s)-.15*c,e.yaw=.25*u*l,e.jaw=Math.max(s,.4*l),e.shrug=.05*s,e.index=0,fw(e,q(.22,.62,c),q(-.14,.46,c)),e.fy[0]=.22*p*(1-c),e.fa[0]=-.35*d,e.fa[1]=-.2*c,dw(e,1,q(.12,q(.42,-.4,c),d),q(-.5,q(.3,-.5,c),d)-f),e.fist[1]=0,e.hold=l*(1-c),e.px=0,e.py=1.74,t.stick?(dw(e,0,q(.16,.34,d),q(-.26,q(.16,-.24,c),d)),e.two=e.floor=0,e.fist[0]=1,e.sa=q(1.5,q(.9,.25,c),d)):dw(e,0,q(.1,q(.36,t.role===`thrower`?-.44:-.34,c),d),q(-.4,q(.28,t.role===`thrower`?-.43:-.5,c),d)-f),e.aim=q(-.2,1.2,s)+.3*c}let ww=/* @__PURE__ */ new Set([`stand`,`patrol`,`look`,`sleep`,`quarrel`,`caged`]),Tw=/* @__PURE__ */ new Set([`stand`,`patrol`,`notice`,`chase`,`seek`,`look`,`home`,`quarrel`,`throw`,`sleep`,`caged`]);var Ew=class{r;tune;face={lids:1,glow:1,lookX:0,lookY:0};K=new ow;self=new gS(`human`);seed=0;role;stick;busy=``;beat=0;throwing=0;since=9;lob=!1;war=-1;reels=.7;top=0;eyeY=1.6;style=``;light=1;layers=new wd([],xw,new ow);c;was=``;v=0;blink=2;I={};legs;arms;hem=[];rags=[];bag=null;lag=new Cl(0,90,13);o={x:0,y:0};wind=0;fresh=!0;first=!0;staff=NaN;hands=[NaN,0,NaN,0];upper=[NaN,NaN];short=1;constructor(e,t){this.r=e,this.tune=t;let n=t=>this.I[t]=e.i(t,!0);this.role=t.role,this.stick=!!t.tool,this.c={p:null,t:0,dt:0,v:0,move:0,run:0,phase:0,on:0,s:0,q:this,down:0},this.layers.lasting=!0;for(let e of[`body`,`spine`,`chest`,`neck`,`head`,`jaw`,`stick`,`torch`,`shoe`,`f1`,`f2`,`b1`,`b2`,`robe`,`straw`,`derby`])n(e);this.legs=[`R`,`L`].map(t=>[1,2,3,4].map(n=>e.i(`l${n}${t}`))),this.arms=[`R`,`L`].map(t=>[`a1`,`a2`,`p`,`a3`,`g1`,`i1`].map(n=>e.i(n+t))),this.I.f1>=0&&(this.hem=[0,1,2,3].map(e=>new Cl(0,e%2?70:120,e%2?8:13)));for(let[t,n]of[[`cap1`,1],[`cap2`,1],[`cap3`,1],[`belt1`,.6],[`belt2`,.8],[`brace`,.7]])e.i(t,!0)>=0&&this.rags.push({b:e.i(t),s:new Cl(0,70,6),k:n});e.i(`net1`,!0)>=0&&(this.bag=new rw(e))}update(e,t,n,r){let i=this.c,a=this.K;this.r;let o=this.self.find(t,r),s=e.vx*e.facing<-.05?-1:1;if(o&&!this.seed&&(this.seed=(o.id??1)*2.3),this.dress(o?.def.style||`robe`),this.first&&(this.first=!1,ww.has(e.state)))for(let n=0;n<60;n++)this.update(e,t,1/30,r);e.state===this.was?i.s+=n:(this.was=e.state,i.s=0,e.state===`stagger`&&(this.reels=o?Math.max(.5,(o.t??0)+(o.clock??0)):1.5));let c=o?.def.tag??``,l=t.world?.vars;this.busy=e.state===`quarrel`?`quarrel`:e.state===`look`&&(c===`mender`&&e.clock<=.11||c===`bather`&&e.clock<=.11||c===`catcher`&&!o?.awake)?c:``,this.beat=this.busy===`mender`?(l?.mend??0)*1.4:0,e.state===`stagger`&&(this.reels=c===`warden`?Math.max(this.reels,l?.stun??0):c===`gardener`&&l?.war?.9:this.reels),this.war=this.busy===`quarrel`&&this.role===`thrower`?l?.war??0:-1,this.time(e,o,l,n),this.v=Y(this.v,Math.abs(e.vx),16,n),i.p=e,i.t=t.t,i.dt=n,i.v=this.v,i.move=Y(i.move,e.grounded?J(.08,.6,this.v):0,15,n),i.run=J(1.9,3.4,this.v),i.phase+=s*this.v*n/(.62+.46*this.v),this.top=e.grounded?Y(this.top,0,8,n):Math.max(this.top,Math.abs(e.vy)),i.down=e.state===`dead`?Y(i.down,+!!e.grounded,7,n):0,this.base(a,i),this.layers.run(a,e,i,n),this.solve(a,e,n,r),this.eyes(a,n,t.t),this.role===`flashlight`&&(this.light=aw(!!o&&!!t.world&&o.isBlind(t.world),e.state,i.s,t.t))}time(e,t,n,r){this.since+=r;let i=this.throwing,a=n&&!n.war?n.tiff??0:0;if(this.lob=this.role===`thrower`&&e.state===`stand`&&a>1.12&&a<2.8,this.lob)this.throwing=K(1.5-a,0,.35),a>1.5&&(this.since=a-1.5);else if(this.war>=0){let e=3.1-this.war%3.1;this.throwing=e<.35?e:0,this.war%3.1<1.3&&(this.since=this.war%3.1)}else if(t)this.throwing=e.state===`throw`?Math.max(0,t.throwT??0):0;else{let t=e.clock%1.7;this.throwing=e.state===`throw`&&t<.35?.35-t:0}i>0&&!this.throwing&&(this.since=0)}dress(e){if(e===this.style)return;this.style=e;let{I:t,r:n}=this,r=(e,r)=>{t[e]>=0&&n.scale(t[e],Math.max(r,.001))};r(`robe`,+(e===`robe`)),r(`straw`,+(e===`hat`)),r(`derby`,+(e===`suit`));for(let t of[`trunks`,`trunksR`,`trunksL`]){let r=n.i(t,!0);r>=0&&n.scale(r,e===`shorts`?1:.001)}let i=n.i(`belt1`,!0);if(i>=0&&n.scale(i,e===`robe`?1:.001),this.role===`broom`)for(let r of[`f1`,`b1`])e===`shorts`?n.scale(t[r],.001):n.scale(t[r],e===`robe`?1:e===`suit`?.78:.88,this.short=e===`robe`?1:e===`suit`?.46:.62,e===`robe`?1:.9)}base(e,t){let{move:n,run:r,v:i}=t,a=this.tune.hunch,o=t.t+this.seed,s=Math.sin(o*1.7),c=q(.62,.37,r),l=(.62+.46*i)*c,u=Math.cos(4*Math.PI*(t.phase-c/2));e.fist.fill(this.stick?1:.35),e.index=e.hold=e.turn=e.aside=e.shrug=e.two=e.floor=e.gone=e.lay=e.jaw=e.tilt=0,e.lids=1,e.shoe=1,e.gd=-.3,e.sa=1.5,this.role!==`broom`&&this.role!==`catcher`&&(e.fist[0]=1),e.x=q(.012*Math.sin(o*.6),.02*r,n),e.y=q(-.015+.003*s,q(-.035+.02*u,-.075-.045*u,r),n),e.lean=q(-.03,q(-.07,-.26-.03*Math.max(0,i-4),r),n),e.bend=-.2*a-.05*r*n,e.chest=-.5*a+.012*s-.08*r*n,e.neck=-.3*a-.05*n,e.face=-.06,e.yaw=.14,e.twist=-.16*Math.cos(t.phase*bl)*n*(1+.5*r),e.aim=-.06;for(let i=0;i<2;i++){let a=xl(t.phase+.5*i),o=i?0:.19,s,u=0,d;if(a<c){let e=a/c;s=l*(.5-e),d=q(.62,.85,r)*J(.55,1,e)-.28*(1-J(0,.16,e))*(1-r)}else{let e=(a-c)/(1-c);s=l*(J(-.08,1.02,e)-.5),u=q(.075,.25,r)*Math.sin(Math.PI*e**.8),d=q(q(.62,.85,r),-.28*(1-r),J(.1,.95,e))+.75*r*Math.sin(Math.PI*Math.min(1,e*1.35))}e.fx[i]=q(o,s+q(.07,-.02,r),n),e.fy[i]=u*n,e.fa[i]=d*n;let f=-Math.cos(bl*(a-.06));uw(e,i,q(.03+.03*i,f*q(.34,.75,r)+.06,n),q(.16,q(.22+.1*f,1.15+.35*f,r),n))}this.role===`flashlight`&&(e.hx[0]=.33+.02*u*n,e.hy[0]=-.22+.015*u*n)}solve(e,t,n,r){let{r:i,I:a}=this,o=t.facing,s=t.grounded?t.slope*o:0,c=K(e.lay,0,1),l=s*(1-c),u=a.body,d=1-Math.exp(-n*16);i.rz[0]=0,i.tx[u]=e.x,i.ty[u]=e.y+Math.min(0,l*.16*Math.sign(l)*-1),i.rz[u]=e.lean,i.ry[u]=-o*e.turn,i.rx[u]=e.aside,i.rz[a.spine]=e.bend,i.rz[a.chest]=e.chest,i.ry[a.chest]=-e.twist,i.rz[a.neck]=e.neck,i.fk(0,a.neck);let f=this.lag.step(K(-t.vy*.03,-.3,.3),n);i.rz[a.head]=K(e.face-i.wa[a.neck]+.5*f,-1.3,1.25),i.ry[a.head]=-o*e.yaw,i.rx[a.head]=o*e.tilt,i.rz[a.jaw]=-.42*K(e.jaw,0,1.2),i.fk(a.head,a.jaw),this.eyeY=i.wy[a.head]+.1;let p=0,m=0,h=0,g=0;for(let t=0;t<2;t++){let n=this.legs[t],r=n[0],a=n[1],o=n[2],s=n[3],c=e.fa[t],u=Math.cos(c),d=Math.sin(c),f=c>=0,_=Math.atan(l)*(1-.6*J(0,.08,e.fy[t])),v=Math.cos(_),y=Math.sin(_),b=f?cw[0]*u+cw[1]*d:-.175+lw[0]*u+lw[1]*d,x=.028+(f?-cw[0]*d+cw[1]*u:-lw[0]*d+lw[1]*u);i.fk(r,r),i.reach(r,a,o,e.fx[t]+b*v-x*y,e.fy[t]+l*e.fx[t]+b*y+x*v,_-c,-1),i.rz[s]=f?c*.92:0;let S=Math.atan2(i.wx[a]-i.wx[r],i.wy[r]-i.wy[a]),C=Math.atan2(i.wx[o]-i.wx[a],i.wy[a]-i.wy[o]);(!t||S>p)&&(p=S,h=C),(!t||S<m)&&(m=S,g=C)}let _=this.tune.tool?.[0]??0,v=this.tune.tool?.[1]??0,y=e.two,b=e.sa+Math.atan(l)*Math.max(0,Math.cos(e.sa))*(1-e.floor),x=t.grounded&&Tw.has(t.state),S=x?11*n:t.state===`stagger`?18*n:99,C=t.grounded&&t.state===`stagger`?15*n:x&&!(this.throwing>0||this.since<.4)?10*n:99,w=this.hands,T=this.staff=Number.isNaN(this.staff)?b:this.staff+K(b-this.staff,-S,S),E=e.floor*J(.45,.75,Math.abs(Math.sin(T))),D=0,O=0;for(let r=0;r<2;r++){let o=this.arms[r],s=o[0],c=o[1],u=o[2],f=o[3],p=o[4],m=o[5],h=r?-1:1;i.tx[s]=0,i.ty[s]+=(e.shrug-i.ty[s])*d,i.rx[s]=h*.27*y,i.fk(s,s);let g=i.wx[s]+e.hx[r],b=i.wy[s]+e.hy[r];if(!r&&this.stick&&E>0){let e=T<0?v:-_;b=q(b,-e*Math.sin(T)+.02+l*(g+e*Math.cos(T)),E)}r&&this.stick&&y>0&&(g=q(g,D+e.gd*Math.cos(T),y),b=q(b,O+e.gd*Math.sin(T),y)),r&&e.hold>0&&(i.point(a.head,e.px,e.py,this.o),g=q(g,this.o.x,e.hold),b=q(b,this.o.y,e.hold));{let e=r*2,t=g-w[e],n=b-w[e+1],i=Math.hypot(t,n);i>C&&(g=w[e]+t*C/i,b=w[e+1]+n*C/i),w[e]=g,w[e+1]=b}i.reach(s,c,u,g,b,0,1),this.steady(r,s,c,u,g,b,t.state===`swing`?9:42*n),i.rz[f]=.1+(r?1.15*e.hold:0),i.rx[p]=h*(.3+1.75*e.fist[r]),i.rx[m]=r?q(i.rx[p]*.92,-.04,e.index):i.rx[p]*.92,i.fk(c,c),i.fk(f,f),r||(D=i.wx[u],O=i.wy[u])}if(this.stick){let t=a.stick,n=q(.205,.13,y),r=K(e.gone,0,1);i.tx[t]=q(D,e.lx,r)-i.ox[t],i.ty[t]=q(O,e.ly,r)-i.oy[t],i.tz[t]=n,i.rz[t]=q(T,e.la,r),i.scale(t,e.gone>1.02?.001:1),i.fk(t,t)}if(a.torch>=0){let t=a.torch;i.fk(t,t),i.rz[t]=e.aim-i.wa[i.parent[t]],i.fk(t,t)}a.shoe>=0&&i.scale(a.shoe,e.shoe>.5?1:.001),this.cloth(t,n,Math.max(0,p),Math.min(0,m),h,g),s&&c&&(i.rz[0]=Math.atan(s)*c,i.fk(0)),this.bag?.step(i,r,o,n,t.grounded?t.slope:0)}steady(e,t,n,r,i,a,o){let{r:s,upper:c}=this,l=Sl(s.rz[t]-c[e]);Math.abs(l)>o&&(s.rz[t]=Sl(c[e]+K(l,-o,o)),s.fk(t,t),s.fk(n,n),s.rz[n]=Sl(Math.atan2(a-s.wy[n],i-s.wx[n])-Math.atan2(s.oy[r],s.ox[r])-s.wa[t]),s.fk(n,n),s.rz[r]=Sl(-s.wa[n]),s.fk(r,r)),c[e]=s.rz[t]}cloth(e,t,n,r,i,a){let{r:o,I:s,hem:c}=this,l=s.b1,u=this.wind=Y(this.wind,K(e.vx*e.facing,-5,5),6,t),d=e.grounded?0:K(-e.vy*.05,-.4,.6),f=o.wa[s.body],p=this.c.t,m=this.c.down*J(.12,.55,this.c.s);if(c.length&&l>=0){o.fk(s.f1,s.f1),o.fk(l,l);let h=.03*Math.sin(p*11)*K(Math.abs(u)/3,0,1),g=n*.92,_=r*.95,v=.38*this.short,y=(.6-(this.tune.hem??.45))*this.short,b=e.grounded?o.wy[s.f1]:9,x=e.grounded?o.wy[l]:9,S=c[0].step(g-.02*u+d,t),C=c[2].step(_-.055*u-d+h,t),w=m>.25?-1:1,T=yw(q(Math.max(g,S),-1.6,m),b,v,w),E=yw(q(Math.min(c[1].step(Math.max(.05,i)-.03*u+d,t),T+.1),T-.06,m),b-v*Math.cos(T),y,w),D=yw(q(Math.min(_,C),-1.33,m),x,v,-1),O=yw(q(Math.min(a*.75,c[3].step(Math.min(-.02,a*.8)-.09*u-1.6*d+2*h,t)),-1.25,m),x-v*Math.cos(D),y,-1);o.rz[s.f1]=T-f,o.rz[s.f2]=K(E-T,-1.4,1.4),o.rz[s.b1]=D-f,o.rz[s.b2]=K(O-D,-1.5,.3)}let h=0;for(let e of this.rags){o.fk(o.parent[e.b],o.parent[e.b]);let n=o.wa[o.parent[e.b]],r=e.k===1,i=(r?h?q(.62,-.08,m):q(.95,-1.5,m)-n:q(-n,.05,m))-.06*u*e.k*(r?-1:1)-d*(r?1.6:.6)+.05*Math.sin(p*2.3+h);this.fresh&&e.s.reset(i),o.rz[e.b]=K(e.s.step(i,t),-1.9,2.4),o.fk(e.b,e.b),h++}this.fresh=!1}eyes(e,t,n){(this.blink-=t)<0&&(this.blink=2.2+xl(n*3.7+this.seed)*4);let r=this.face;r.lids=e.lids*(this.blink<.11?.1:1),r.glow=1}};let eT=[-.01,1.43,.16],tT=[-.045,1.1155,.2],nT=[.02,.7597,.205],rT=[.003,.85,.205],iT=[0,.95,.082],aT=[.03,.51,.088],oT=[-.015,.085,.09],sT=[.105,.03,.092],cT=[.9,1.25,0],lT=[0xb08d78,.0135],uT=(e,t,n)=>[`R`,`L`].map(r=>[e+r,/^[alip]\d?$/.test(t)||t===`a3`?t+r:t,[n[0],n[1],r===`R`?n[2]:-n[2]]]),dT=[[`base`,``,[0,0,0]],[`body`,`base`,[0,.97,0]],[`spine`,`body`,[-.005,1.1,0]],[`chest`,`spine`,[-.02,1.27,0]],[`neck`,`chest`,[-.015,1.49,0]],[`head`,`neck`,[.045,1.585,0]],[`jaw`,`head`,[.065,1.63,0]],...uT(`a1`,`chest`,eT),...uT(`a2`,`a1`,tT),...uT(`p`,`a2`,nT),...uT(`a3`,`a2`,rT),...uT(`g1`,`a3`,[.012,.768,.205]),...uT(`i1`,`a3`,[.036,.768,.205]),...uT(`l1`,`body`,iT),...uT(`l2`,`l1`,aT),...uT(`l3`,`l2`,oT),...uT(`l4`,`l3`,sT)],fT=[[`f1`,`body`,[.02,.98,0]],[`f2`,`f1`,[.05,.6,0]],[`b1`,`body`,[-.02,.98,0]],[`b2`,`b1`,[-.05,.6,0]]],pT=[`stick`,`base`,cT],mT=(e,t,n,r,i,a,o,s=14,c=0)=>{let l=e=>{let i=e/s*Math.PI*2,o=n*Math.cos(i),l=c*Math.cos(i);return[t[0]+o*Math.cos(a)-l*Math.sin(a),t[1]+o*Math.sin(a)+l*Math.cos(a),t[2]+r*Math.sin(i)]};return Array.from({length:s},(t,n)=>oc(e,l(n),l(n+1),i,i,{tag:o,k:.012}))};function hT(e){let t=e.jaw??1,n=e.ears??1,r=e.neck??1;return{skin:[H([[`chest`,0],[`neck`,.35],[`head`,.8]],[[-.03,1.43,.045*r,.05*r,.05*r],[0,1.52,.038*r,.04*r,.04*r],[.055,1.62,.042,.042,.043]],{tag:`skin`}),U(`head`,[.072,1.692,0],[.101,.083,.074],{tag:`skin`,k:.025,e:[0,0,-.16]}),U(`head`,[.122,1.65,0],[.047,.066,.05],{tag:`skin`,k:.03}),U(`head`,[.152,1.69,0],[.022,.012,.044],{tag:`skin`,k:.012}),cc(`head`,[.15,1.66,0],e.nose,e.thick,{tag:`nose`,k:.012}),U(`head`,[.15,1.628,0],[.026,.017,.034],{tag:`skin`,k:.018}),...W(U(`head`,[.128,1.673,.052],[.018,.012,.012],{tag:`skin`,k:.012}),U(`head`,[.05,1.665,.079],[.022*n,.036*n,.0085],{tag:`skin`,k:.006,e:[.25,.55,-.2]})),sc(`head`,[.182,1.55,0],[.095,.06,.1],.006,{sub:!0,k:.012})],jaw:[H(`jaw`,[[.046,1.622,.03,.03*t,.053],[.095,1.602,.028,.022*t,.043],[.13+.014*(t-1),1.596,.026,.016*t,.026*t]],{tag:`skin`,cap:[.8,.9]}),U(`jaw`,[.138+.014*(t-1),1.59-.006*(t-1),0],[.013,.017*t,.02*t],{tag:`skin`,k:.014}),sc(`jaw`,[.17,1.672,0],[.085,.06,.1],.006,{sub:!0,k:.01})]}}let gT=(e=1)=>{let[t,n,r]=[rT[0],rT[1],rT[2]],i=(e,i,a,o)=>oc(e,[t+i,n-.082,r],[t+i*1.3,n-.082-a,r-.012],o,o*.72,{tag:`skin`,k:.006});return[oc(`a3R`,[t-.002,n+.03,r],[t+.004,n-.02,r],.021,.022,{tag:`skin`,k:.02}),U(`a3R`,[t+.009,n-.052,r],[.032*e,.045*e,.0165],{tag:`skin`,k:.02}),oc(`a3R`,[t+.022,n-.025,r-.008],[t+.066,n-.085,r-.022],.014,.0105,{tag:`skin`,k:.012}),i(`i1R`,.034,.092*e,.0125),i(`g1R`,.01,.1*e,.013),i(`g1R`,-.015,.088*e,.0125)]},_T=[[`a1R`,0],[`a1R`,.38],[`a2R`,.56],[`a2R`,1]],vT=(e,t,n=!0,r=1)=>{let i=e=>tT[1]+(rT[1]-tT[1])*e*r,a=(e,t,n,r,i=1)=>[e,t,n,n*i,n*.96,r];return H(_T,[a(eT[0],eT[1]+.012,e[0],eT[2]),a(-.024,1.3,e[1],.176,1.05),a(tT[0],tT[1],e[2],tT[2],1.06),a(-.026,i(.42),e[3],.203,1.1),a(-.002,i(.98),e[4],.205,1.12)],{tag:t,folds:!0,k:.012,cap:[1,n?.12:1]})},yT=e=>sc(`body`,[0,e-.2,0],[.7,.2,.6],.002,{sub:!0,k:.004}),bT=[[`body`,0],[`l1R`,.12],[`l1R`,.4],[`l2R`,.56],[`l2R`,.94],[`l3R`,1]],xT=[[`body`,0],[`l1R`,.12],[`l1R`,.4],[`l2R`,.56],[`l2R`,1]],ST=(e,t,n=0)=>{let r=n?n-.05:.09;return H(n?xT:bT,[[iT[0],iT[1]+.03,e[0],e[0]*1.06,e[0]*.95,iT[2]],[.018,.74,e[1],e[1]*1.04,e[1],.085],[aT[0],aT[1],e[2],e[2],e[2],aT[2]],[.006,.34,e[3],e[3]*1.25,e[3],.089],[oT[0],r+.01,e[4],e[4]*1.1,e[4],oT[2]]],{tag:t,folds:!0,k:.02,cap:[1,.8],soft:.013})},CT=(e=0)=>[H([[`l3R`,0],[`l3R`,.45],[`l4R`,.68]],[[-.082,.04,.026,.034,.034,.09],[-.035,.05,.034,.046,.041,.09],[.05,.048,.032,.044,.045,.091],[.135,.036,.03,.033,.05,.093],[.192,.04,.024,.027,.04,.093]],{tag:`shoe`,k:.02,box:2.4,soft:.013}),...e?[H([[`l2R`,0],[`l3R`,.6]],[[-.002,.09+e,.05,.056,.053,.09],[-.012,.075,.045,.05,.046,.09]],{tag:`shoe`,cap:[.15,1],k:.02,soft:.013}),sc(`l3R`,[-.052,.014,.09],[.034,.014,.034],.006,{tag:`shoe`,k:.006})]:[]],wT=e=>{let t=t=>1.02+(e.low-.03-1.02)*t,n=(t,n)=>e.top[n]+(e.end[n]-e.top[n])*t,r=e=>H(e>0?[[`f1`,0],[`f1`,.42],[`f2`,.72]]:[[`b1`,0],[`b1`,.42],[`b2`,.72]],[0,.35,.7,1].map(r=>{let i=e>0?n(r,0):n(r,1),a=i*.62;return[e*(i-a),t(r),e>0?a:a*.9,e>0?a*.9:a,n(r,2)*.97]}),{tag:`coat`,cap:[.4,.4],k:.09,soft:.07,box:2.3});return[r(1),r(-1),yT(e.low)]},TT=(e,t,n,r=.05)=>({shell:e,count:n,within:[[-.6,t-.03,-.4],[.6,t+.05,.4]],len:e=>e.y<t+.035&&e.ny>-.6?r*(.35+.65*Math.abs(e.noise(9))):0,lay:()=>[0,-1,0],lift:.1,width:.3,mess:.5,droop:.1,relief:.6}),ET=(e,[t,n,r=.15],i=0)=>{let a=e.noise(7,2.4,7),o=e.noise(38);e.set(t,n*(1+.35*a),r).shade(.9+.12*a+.05*o),i&&e.mix(1775379,i*G(.7,.1,e.y)*(.6+.4*a),n*.7)},eE=(e,t)=>n=>{let r=e[n.tag]??e.coat??lT;if(n.tag===`skin`||n.tag===`nose`){n.set(lT[0],lT[1],.3).shade(.92+.1*n.noise(20)).mix(9062970,n.tag===`nose`?.45:0,lT[1]*.9);let e=Math.hypot(n.x-.15,n.y-1.672,Math.abs(n.z)-.034);n.mix(2759190,.75*G(.03,.012,e),.006)}else n.tag===`shoe`||n.tag===`wood`||n.tag===`metal`||n.tag===`hoop`?n.set(r[0],r[1],r[2]??.4).shade(.92+.12*n.noise(26)):ET(n,r,.5);t?.(n)},tE=[[1,1.57,1.8,.0075]],nE=[[1,0,.1,.0115]],rE=[[1,.62,.86,.0085],[2,.18,.23,.0085],[2,-.23,-.18,.0085]],iE=e=>{let t;return{bones:[...dT,...e.bones??[]],turn:e.turn??12,yaw:.16,extras:e.extras?.(()=>t),sculpt:{shells:e.shells,fur:e.fur,strips:e.strips,bands:e.bands},eyes:{bone:`head`,from:[.085,1.672,.02],dir:[.97,-.02,.2],r:.0088,iris:0xe8e0c8,glow:1,lid:657158},coat:{rim:.4,form:.5,hair:.08,sheen:.06,far:.45},animate:n=>t=new Ew(n,e.tune)}},aE=()=>{let e=hT({nose:[[-.02,.05],[.014,.034],[.042,.012],[.062,-.016],[.06,-.031],[.042,-.03],[.018,-.02],[-.02,-.022]],thick:.036,jaw:.8,neck:.95}),t={coat:[5917278,.0085],legs:[5133667,.008],shoe:[7028533,.008,.2],trunks:[8018490,.009],wood:[7163699,.012],straw:[0xa8864a,.016],cap:[9080732,.0095],belt:[4076354,.007],derby:[2038816,.006]},[n,r]=cT,i=[H([[`chest`,0],[`chest`,.42],[`spine`,.62],[`body`,.86]],[[-.012,1.485,.045,.062,.078],[-.03,1.435,.078,.1,.15],[-.035,1.34,.094,.122,.17],[-.022,1.22,.092,.112,.158],[-.005,1.08,.092,.098,.143],[0,.97,.104,.108,.15],[0,.9,.095,.1,.145]],{tag:`coat`,soft:.05,cap:[.5,.5]}),...mT([[`chest`,0],[`chest`,1]],[.004,1.478,0],.076,.084,.021,-.5,`coat`,14,0)],a=[U(`robe`,[.06,1.715,0],[.112,.082,.085],{tag:`cap`,e:[0,0,.1]}),...mT(`robe`,[.068,1.712,0],.107,.083,.0135,.18,`cap`),H([[`robe`,0],[`cap1`,.14],[`cap2`,.42],[`cap3`,.72]],[[.03,1.745,.07,.072,.066],[0,1.8,.052,.054,.052],[-.012,1.89,.04,.04,.038],[-.014,1.99,.027,.027,.026],[-.014,2.08,.016,.016,.016]],{tag:`cap`,k:.035}),U(`cap3`,[-.014,2.105,0],[.032,.034,.032],{tag:`cap`,k:.004})],o=[U(`straw`,[.062,1.765,0],[.1,.07,.088],{tag:`straw`,k:.012}),U(`straw`,[.068,1.738,0],[.215,.013,.2],{tag:`straw`,k:.02,e:[0,0,-.08]})],s=[U(`derby`,[.058,1.758,0],[.1,.092,.086],{tag:`derby`,k:.01}),U(`derby`,[.066,1.732,0],[.15,.0125,.118],{tag:`derby`,k:.012,e:[0,0,-.1]})],c=[oc(`stick`,[n-.46,r,0],[n+.8,r+.012,0],.0135,.0125,{tag:`wood`}),H(`stick`,[[n+.66,r+.008,.02,.02,.02],[n+.72,r+.01,.036,.034,.036],[n+.82,r+.012,.05,.047,.055],[n+.95,r+.014,.074,.068,.082],[n+1,r+.014,.082,.076,.09]],{tag:`straw`,k:.008,cap:[.8,.3]})];return iE({bones:[...fT,pT,[`robe`,`head`,[.06,1.7,0]],[`cap1`,`robe`,[0,1.775,0]],[`cap2`,`cap1`,[-.01,1.865,0]],[`cap3`,`cap2`,[-.014,1.965,0]],[`straw`,`head`,[.06,1.73,0]],[`derby`,`head`,[.06,1.73,0]],[`trunks`,`body`,[0,.95,0]],[`trunksR`,`l1R`,[iT[0],iT[1],iT[2]]],[`trunksL`,`l1L`,[iT[0],iT[1],-iT[2]]],[`belt1`,`body`,[.088,1.05,.09]],[`belt2`,`belt1`,[.092,.88,.1]]],tune:{role:`broom`,hunch:.62,tool:[.46,1.1],hem:.43},shells:[{res:.012,fine:tE,prims:e.skin,paint:eE(t)},{res:.009,prims:e.jaw,paint:eE(t)},{res:.0165,prims:i,paint:eE(t)},{res:.019,prims:wT({low:.43,top:[.102,.112,.15],end:[.128,.142,.19]}),paint:eE(t),displace:(e,t,n)=>.006*Math.sin(Math.atan2(n,e)*9)*G(.95,.4,t),pad:.007},{res:.0125,fine:rE,prims:W(vT([.068,.062,.055,.058,.066],`coat`),...gT()),paint:eE(t)},{res:.0165,fine:nE,prims:W(ST([.085,.064,.042,.034,.024],`legs`),U(`l2R`,[.045,.505,.088],[.036,.042,.04],{tag:`legs`,k:.03,soft:.013}),...CT()),paint:eE(t,e=>{e.tag===`legs`&&e.y<.2&&e.set(...lT)})},{res:.02,prims:W(H([[`trunks`,0],[`trunksR`,.25]],[[0,1,.09,.095,.075,.07],[.006,.85,.092,.098,.086,.082],[.02,.62,.082,.086,.08,.088]],{tag:`trunks`,cap:[.5,.05],k:.03,soft:.02})),paint:eE(t)},{res:.011,prims:c,paint:eE(t)},{res:.014,prims:a,paint:eE(t)},{res:.017,fine:[[1,1.715,1.76,.007]],prims:o,paint:eE(t)},{res:.0155,fine:[[1,1.71,1.75,.007]],prims:s,paint:eE(t)}],fur:[TT(3,.43,180),{shell:7,count:340,len:e=>e.tag===`straw`&&e.x>n+.8?.11*G(n+.78,n+.97,e.x)+.02:0,lay:()=>[1,0,0],lift:.12,width:.1,mess:.28,droop:0,relief:.9},{shell:9,count:110,within:[[-.3,1.7,-.3],[.4,1.76,.3]],len:e=>Math.hypot(e.x-.068,e.z)>.18?.035:0,lay:e=>[e.x-.068,0,e.z],lift:.05,width:.22,mess:.6,droop:.1,relief:.8}],bands:[{shell:2,at:[0,1.055,0],normal:[.04,1,0],width:.034,thick:.009,color:4076354,tone:.006,segments:40}],strips:[0,.028].map(e=>({bones:[[`belt1`,0],[`belt2`,.5]],pts:[[.09-e,1.05,.108,.012],[.094-e*1.3,.94,.114,.013],[.096-e*1.5,.8+e,.118,.014],[.098-e*1.6,.7+e*3,.118,.017]],color:4076354,tone:.006,wave:.006}))})},oE=()=>{let e=hT({nose:[[-.02,.04],[.012,.022],[.035,.008],[.049,-.009],[.044,-.026],[.02,-.027],[-.02,-.024]],thick:.05,jaw:1.35,ears:1.25,neck:1.2}),t={coat:[0xb9b2a4,.0125],legs:[3817808,.008],shoe:[3812386,.008],sock:[0x9a9284,.012],prop:[4862242,.0085,.5]},[n,r,i]=nT,a=[oc(`shoe`,[n,r+.06,i],[n,r-.07,i],.04,.042,{tag:`prop`,k:.02}),oc(`shoe`,[n,r-.088,i],[n+.15,r-.098,i],.042,.033,{tag:`prop`,k:.03}),sc(`shoe`,[n-.012,r-.133,i],[.03,.012,.03],.004,{tag:`prop`,k:.004}),sc(`shoe`,[n+.1,r-.13,i],[.085,.008,.034],.004,{tag:`prop`,k:.004})],o=[H([[`chest`,0],[`chest`,.4],[`spine`,.64],[`body`,.88]],[[-.012,1.47,.05,.058,.07],[-.026,1.43,.074,.09,.145],[-.028,1.33,.094,.11,.158],[-.006,1.2,.122,.104,.156],[.012,1.08,.168,.1,.163],[.01,1,.152,.1,.158],[0,.94,.11,.1,.145]],{tag:`coat`,soft:.05,cap:[.5,.6]})],s=[H([[`spine`,0],[`body`,.3]],[[.004,1.035,.112,.112,.155],[0,.95,.105,.115,.158],[0,.88,.09,.1,.145]],{tag:`legs`,cap:[.1,.8],k:.02}),...W(ST([.088,.078,.062,.058,.058],`legs`,.19)),yT(.19)],c=W(oc(`l2R`,[-.004,.27,.09],[-.014,.1,.09],.031,.024,{tag:`sock`,k:.004,soft:.013})),l=dc([H([[`l3R`,0],[`l3R`,.45],[`l4R`,.68]],[[-.066,.034,.02,.03,.026,.09],[-.02,.044,.032,.04,.03,.09],[.06,.034,.026,.03,.033,.091],[.15,.024,.015,.02,.034,.093],[.185,.03,.012,.014,.022,.093]],{tag:`sock`,k:.02})]),u=[[0,0,.012],[.024,.012,-.008],[-.018,-.012,.028]].map(([e,t,n])=>({bones:`head`,pts:[[.095+e,1.764-Math.abs(e)*.5,n,.0034],[.045+e,1.788+t*.6,n*1.2,.0034],[e-.012,1.78+t,n*1.4,.003],[e*.5-.064,1.754+t*1.7,n*1.6,.0012]],color:3813417,tone:.006})),d=(e,t)=>({bones:`brace`,pts:[[-.05,1.03,e,.011],[-.055,1.03-t*.6,e*1.12,.011],[-0,1.03-t,e*1.16,.011],[.055,1.03-t*.6,e*1.12,.011],[.06,1.03,e,.011]],across:[1,0,0],color:2762274,tone:.006});return iE({bones:[[`shoe`,`pR`,nT],[`brace`,`body`,[0,1.03,0]]],tune:{role:`thrower`,hunch:.42},turn:13,shells:[{res:.012,fine:tE,prims:e.skin,paint:eE(t)},{res:.009,prims:e.jaw,paint:eE(t)},{res:.0165,prims:o,paint:eE(t,e=>{e.y<1.06&&e.x>.02&&e.set(...lT)})},{res:.0165,prims:s,paint:eE(t)},{res:.0125,fine:rE,prims:W(vT([.052,.04,.033,.034,.023],`skin`,!1),...gT(1.12)),paint:eE(t)},{res:.0115,prims:[...c,...CT(.08),...l],paint:eE(t)},{res:.0105,prims:a,paint:eE(t)}],strips:[...u,d(.15,.3),d(-.15,.34)]})},sE=()=>{let e=hT({nose:[[-.02,.05],[.016,.034],[.04,.006],[.062,-.018],[.036,-.023],[.014,-.022],[-.02,-.02]],thick:.028,jaw:1}),t={coat:[3752268,.008],legs:[2303790,.007],shoe:[1512463,.006],hat:[1843760,.0065],metal:[2763308,.008,.7]},[n,r,i]=nT,a=[n+.17,r,i],o=[H([[`chest`,0],[`chest`,.42],[`spine`,.62],[`body`,.86]],[[-.012,1.49,.05,.064,.085],[-.026,1.44,.086,.094,.162],[-.03,1.33,.108,.112,.18],[-.016,1.2,.106,.106,.165],[-.002,1.06,.1,.102,.152],[0,.95,.11,.112,.158],[0,.89,.1,.104,.15]],{tag:`coat`,soft:.05,cap:[.5,.5]}),...mT([[`chest`,0],[`neck`,1]],[.004,1.5,0],.072,.078,.019,-.42,`coat`,14),...mT([[`chest`,0],[`neck`,1]],[.012,1.545,0],.073,.082,.015,-.6,`coat`,14)],s=[H(`head`,[[.04,1.735,.092,.098,.086],[.038,1.79,.082,.09,.078],[.03,1.845,.062,.07,.062]],{tag:`hat`,cap:[.1,.4],k:.01}),U(`head`,[.062,1.738,0],[.178,.0135,.15],{tag:`hat`,k:.018,e:[0,0,-.2]})];return iE({bones:[...fT,[`torch`,`pR`,nT]],tune:{role:`flashlight`,hunch:.5,hem:.5},turn:9,shells:[{res:.012,fine:tE,prims:e.skin,paint:eE(t)},{res:.009,prims:e.jaw,paint:eE(t)},{res:.0165,prims:o,paint:eE(t)},{res:.018,prims:wT({low:.5,top:[.11,.115,.158],end:[.15,.165,.198]}),paint:eE(t)},{res:.0125,fine:rE,prims:W(vT([.072,.061,.052,.05,.05],`coat`),...gT()),paint:eE(t)},{res:.0175,prims:[...W(ST([.085,.068,.054,.05,.05],`legs`,.085)),yT(.085)],paint:eE(t)},{res:.0115,prims:W(oc(`l2R`,[-.01,.16,.09],[-.014,.09,.09],.026,.026,{tag:`legs`}),...CT(.02)),paint:eE(t)},{res:.0115,fine:[[1,1.7,1.78,.0075]],prims:s,paint:eE(t)},{res:.0075,prims:[oc(`torch`,[n-.075,r,i],[n+.105,r,i],.018,.018,{tag:`metal`}),oc(`torch`,[n+.105,r,i],[n+.15,r,i],.022,.036,{tag:`metal`,k:.006})],paint:e=>{eE(t)(e),e.x>n+.165&&e.set(0xfff4cc,1)}}],extras:e=>[{bone:`torch`,at:a,make:()=>new iw(9,e(),a).group,update:(e,t,n)=>e.userData.torch.follow(n)}]})},cE=()=>{let e=hT({nose:[[-.02,.05],[.02,.038],[.036,.018],[.05,-.012],[.05,-.028],[.03,-.026],[-.02,-.022]],thick:.034,jaw:1.25,neck:1.05}),t={coat:[3951172,.0075],legs:[2238243,.007],shoe:[1315085,.006],hat:[2502698,.0065],peak:[789516,.012,.9],wood:[7035458,.0105],hoop:[7827556,.012]},[n,r]=cT,i=nw([n+1.08,r,0]),a=[H([[`chest`,0],[`chest`,.42],[`spine`,.62],[`body`,.86]],[[-.012,1.49,.055,.07,.09],[-.028,1.445,.09,.106,.176],[-.036,1.34,.112,.13,.196],[-.022,1.2,.108,.118,.176],[-.004,1.06,.1,.104,.154],[0,.95,.11,.114,.16],[0,.89,.1,.105,.152]],{tag:`coat`,soft:.05,cap:[.5,.5]}),...[0,1,2].flatMap(e=>mT([[`chest`,0],[`neck`,1]],[-.006+e*.012,1.495+e*.045,0],.076+e*.006,.08+e*.006,.02-e*.002,-.34,`coat`,14))],o=[H(`head`,[[.05,1.728,.1,.102,.086],[.052,1.765,.104,.106,.09],[.06,1.8,.128,.112,.112],[.058,1.828,.108,.098,.096]],{tag:`hat`,cap:[.1,.45],k:.01}),U(`head`,[.158,1.722,0],[.066,.0095,.07],{tag:`peak`,k:.006,e:[0,0,-.42]})];return iE({bones:[...fT,pT,...i.bones],tune:{role:`catcher`,hunch:.55,tool:[.7,1.37],hem:.26},turn:10,shells:[{res:.012,fine:tE,prims:e.skin,paint:eE(t)},{res:.009,prims:e.jaw,paint:eE(t)},{res:.017,prims:a,paint:eE(t)},{res:.0195,prims:wT({low:.26,top:[.112,.12,.162],end:[.185,.225,.235]}),paint:eE(t),displace:(e,t,n)=>.007*Math.sin(Math.atan2(n,e)*8+1)*G(.95,.35,t),pad:.008},{res:.0125,fine:rE,prims:W(vT([.078,.066,.056,.054,.056],`coat`),...gT(1.1)),paint:eE(t)},{res:.0175,fine:nE,prims:W(ST([.085,.066,.052,.046,.04],`legs`),...CT(.2)),paint:eE(t)},{res:.0115,fine:[[1,1.68,1.75,.007]],prims:o,paint:eE(t)},{res:.0105,prims:[oc(`stick`,[n-.7,r,0],[n+.8,r,0],.0155,.014,{tag:`wood`}),...i.prims],paint:eE(t)}],fur:[TT(3,.26,240,.06)],strips:i.strips})},lE=()=>({vx:0,vy:0,facing:1,grounded:!0,slope:0,state:`idle`,clock:0,crouch:0,swim:0,bark:0,lunge:0,hurt:0,push:0,pulling:!1,strain:0,dig:0,bite:!1,idle:0,excited:0,angle:0,cause:``,look:null}),uE=typeof document<`u`&&typeof Worker<`u`&&!/[?&]shot\b/.test(location.search)&&!location.pathname.includes(`/dev/`),dE=/* @__PURE__ */ new Map,fE=/* @__PURE__ */ new Set,pE=!uE,mE=!1,hE=0,gE=e=>({shells:[e.bones.filter(e=>/^tail\d/.test(e[0])).pop(),e.bones.find(e=>e[0]===`teeth`)].map(([e,,t])=>({res:.01,prims:[U(e,t,[.012,.012,.012])]}))});function _E(e,t){let n=()=>{let r=t();if(!uE)return r;let i=!pE&&!ou(e);return{...r,...i&&{sculpt:gE(r)},animate:t=>(i&&ru(e,n),mE||(dE.set(t,e),hE||=window.setTimeout(CE,500)),r.animate(t))}};return n}function vE(e,t){let n=pE;pE=t,mE=!0;let r=new cu(e);return pE=n,mE=!1,r.object.position.x=5e3,r}function yE(e,t){let n=bE(e.object.children[0]);n.onAfterRender=()=>{n.onAfterRender=()=>{},setTimeout(()=>{e.object.removeFromParent(),e.dispose()})},t.add(e.object)}let bE=e=>e.children.find(e=>e.isSkinnedMesh),xE=e=>e.bones[e.i(`head`)].children.find(e=>e.renderOrder===5);function SE(e,t){let n=vE(dE.get(e),!0),r=bE(n.object.children[0]).geometry,i=xE(e);dE.delete(e);for(let t of e.root.parent.children)t.isSkinnedMesh&&(t.geometry=r);i&&(i.geometry=xE(n.rig).geometry),t?yE(n,t):n.dispose()}function CE(){hE=0;for(let e of dE.keys()){let t=e.root.parent?.parent?.parent;if(!t)dE.delete(e);else if(ou(dE.get(e))){SE(e,t);break}}dE.size&&(hE=window.setTimeout(CE,200))}function wE(e,t,n){let r=e.root.parent,i=r&&bE(r);if(!i)return;let a=i.material,o=r.parent?.parent,s=(t.halo??0)>0;if(s&&a.transparent&&(a.blending=0),o&&!fE.has(a.side)){fE.add(a.side);let e=vE(r.parent.name,!1);yE(e,o),e.update({...lE(),halo:.45},n)}s&&dE.has(e)&&SE(e)}let TE={rows:[[-.1,.07,-.21,.15],[.03,.14,-.31,.245],[.15,.172,-.35,.285],[.28,.176,-.36,.288],[.4,.156,-.34,.26],[.5,.12,-.32,.216],[.57,.08,-.3,.176],[.62,.045,-.29,.152],[.66,.01,-.28,.134]],muzzle:[[.46,.015,-.25,.146],[.58,.005,-.257,.14],[.7,-.012,-.258,.129],[.8,-.032,-.248,.115],[.865,-.052,-.225,.102],[.9,-.072,-.2,.088],[.912,-.094,-.178,.07]],square:2.5,lip:[],nose:[[.888,-.106],[.046,.052,.066]],eye:[.525,.005,.17],cheeks:1,brows:.5,zygoma:[[.46,-.1,.18],[.2,-.06,.255],.045],roll:[[.45,-.262,.024,.166],[.54,-.258,.028,.162],[.65,-.266,.032,.146],[.76,-.264,.033,.124],[.845,-.244,.03,.096],[.898,-.218,.024,.05],[.912,-.21,.021,.016]],jaw:[[.34,-.25,-.33,.08],[.45,-.264,-.37,.13],[.54,-.27,-.38,.15],[.65,-.272,-.374,.132],[.76,-.268,-.355,.11],[.84,-.262,-.325,.084]],tongue:[[.43,-.29,.02,.064],[.56,-.262,.03,.084],[.68,-.246,.033,.09],[.785,-.242,.031,.09],[.848,-.254,.027,.088],[.875,-.282,.021,.08],[.882,-.312,.016,.052]]};function EE({long:e=1,deep:t=1,wide:n=1,drop:r=0,bridge:i=0,skull:a=1,high:o=1,nose:s=1,eye:c=[0,0,0],...l}){let u=TE,d=e=>G(.38,.62,e),f=t=>t<.5?t:.5+(t-.5)*e,p=(e,n)=>-.1+(n+.1)*(o+(t-o)*d(e))-r*Math.max(0,e-.5),m=(e,t)=>t*(a+(n-a)*d(e)),[[h,g],[_,v,y]]=u.nose,b=.934/(f(h)+_*s),x=e=>b*((t+n)/2-1)*d(e)+b,S=(e,t=0)=>e.map(([e,n,r,i])=>[f(e)*b,(p(e,n)+t*G(.9,.5,e))*b,p(e,r)*b,m(e,i)*b]),C=(e,t,n)=>[f(e)*b,p(e,t)*b,m(e,n)*b],[w,T,E]=u.zygoma;return{face:{...u,rows:S(u.rows),muzzle:S(u.muzzle,i),roll:u.roll.map(([e,t,n,r])=>[f(e)*b,p(e,t)*b,n*x(e),m(e,r)*b]),jaw:S(u.jaw),tongue:u.tongue.map(([e,t,n,r])=>[f(e)*b,p(e,t)*b,n*x(e),m(e,r)*b]),nose:[[f(h)*b,p(h,g)*b],[_*s*b,v*s*b,y*s*b]],eye:C(u.eye[0]+c[0],u.eye[1]+c[1],u.eye[2]+c[2]),zygoma:[C(...w),C(...T),E*b*a],...l},to:C,throat:S([[.06,-.2,-.36,.2],[.24,-.24,-.405,.22],[.36,-.27,-.39,.165],[.48,-.3,-.382,.118],[.6,-.325,-.355,.12]])}}let eD=(e,...t)=>+!!t.includes(e.state),tD=(e,t,n=0)=>Math.sin((e/t+n)*6.2832),nD=(e,t,n,r=.35)=>{let i=(e%t+t)%t;return G(0,r,i)*G(n,n-r,i)};var rD=class extends vf{up=99;low=0;deep=0;sat=0;later;quick;slow;seen=-9;constructor(e,t,n,r){super(e,t);let i=e=>{let t=Math.sin(n*91.7+e*37.1)*43758.5453;return t-Math.floor(t)};this.later=3+40*i(1),this.quick=(.55/r)**.4*(.94+.12*i(7))-1,this.slow=(r/.6)**.4*(.95+.15*i(8)),Object.assign(this,{blink:.5+4*i(2),breath:6*i(3),wagP:6*i(4),twitch:1+5*i(5),phase:i(6)})}update(e,t,n,r){wE(this.r,e,t),this.up=eD(e,`lie`,`sleep`,`sit`)?0:this.up+n,this.settle(e,Math.abs(t.t-this.seen)>.5?99:n),this.seen=t.t,super.update(e,{...t,t:t.t+this.later},n,r);let i=G(.04,.585,this.K.sag);for(let e of[`thighR`,`thighL`]){let t=this.r.i(e);this.r.scale(t,.45+.55*i),this.r.rz[t]=1.1*(i-1),this.r.tz[t]=(i-1)*this.r.bind[t*3+2]*.5}this.wagP+=n*this.quick*(4.6+15*Math.min(1,Math.max(0,this.K.wag)))}settle(e,t){let n=(e,n,r,i)=>Math.min(1,Math.max(0,e+(n?t/r:-t/i)/this.slow));this.low=n(this.low,eD(e,`lie`,`sleep`),1.35,.85),this.deep=n(this.deep,eD(e,`sleep`),2.4,1.1),this.sat=n(this.sat,eD(e,`sit`,`lean`),.7,.6)}};let iD=e=>e.q.up,aD=e=>e*e*(3-2*e),oD=e=>aD(e.q.low),sD=e=>oD(e)*aD(e.q.deep),cD=e=>aD(e.q.sat),lD=e=>1-G(.1,.6,Math.abs(e.v)),uD=(e,t,n,r)=>({name:e,rate:t,want:n,pose:r}),dD=e=>xf.find(t=>t.name===e),fD=dD(`bow`),pD=dD(`lie`),mD=dD(`sit`),hD={},gD=e=>(t,n)=>{let r=n.p;n.p=Object.assign(hD,r,{state:e}),pD.pose(t,n),n.p=r},_D=[{...mD,want:(e,t)=>cD(t),rate:60,out:60},{...pD,want:(e,t)=>oD(t),rate:60,out:60,pose:((e,t)=>{gD(`lie`)(e,t),e.pitch+=.3*Math.sin(Math.PI*t.q.low)**2})},uD(`slumber`,60,(e,t)=>sD(t),gD(`sleep`))],vD=uD(`tug`,8,e=>eD(e,`pull`),(e,t)=>{let n=t.q.tune,r=Math.max(0,tD(t.t,1.7))**3;e.y-=n.h*(.1+.03*r),e.x-=n.h*(.04+.05*r),e.pitch=.12+.05*r,e.flex=.14,e.neck-=.3+.12*r,e.head+=.04,e.jaw=.12,e.tongue=0,e.tail+=.25,e.wag=.6,e.ear-=.2,e.tilt=.16*tD(t.t,1.1),e.yaw+=.12*tD(t.t,2.6);for(let t=0;t<4;t++)e.fx[t]+=n.h*(t<2?.13:.03),e.fc[t]+=t<2?.26:.1}),yD={wonder:(e,t)=>uD(`wonder`,5,(e,t)=>e.bite?0:Math.max(eD(e,`sit`,`lie`,`idle`),0)*lD(t),(n,r)=>{let i=nD(r.t,t,2.2)-nD(r.t+t*.45,t,1.6);n.tilt+=e*i,n.ear+=.25*Math.abs(i),n.head+=.06*Math.abs(i)}),stoop:e=>uD(`stoop`,3,(e,t)=>e.look&&!eD(e,`lie`,`sleep`,`sit`)&&Math.hypot(e.look.x,e.look.y)<2.4&&e.look.y<t.q.tune.h*t.q.r.size*.8?lD(t):0,(t,n)=>{t.neck-=e,t.head-=e*.12,t.y-=n.q.tune.h*.03*e,t.pitch-=.05*e}),shake:(e=.5,t=1.1)=>uD(`shake`,14,(n,r)=>iD(r)>e&&iD(r)<e+t?lD(r):0,(n,r)=>{let i=Math.min(1,Math.max(0,(iD(r)-e)/t)),a=Math.sin(Math.PI*i)**.7,o=iD(r)*27;n.roll+=.24*a*Math.sin(o),n.tilt+=.72*a*Math.sin(o+1.3),n.lids=1-.8*a,n.neck-=.2*a,n.ear+=.8*a*Math.sin(o+.6),n.jaw*=1-a,n.tongue*=1-a;for(let e=0;e<4;e++)n.fx[e]+=r.q.tune.h*.03*a*(e%2?1:-1)}),stretch:(e=.5,t=1.6)=>uD(`stretch`,6,(n,r)=>iD(r)>e&&iD(r)<e+t?lD(r):0,(n,r)=>{fD.pose(n,r);let i=Math.sin(Math.PI*Math.min(1,Math.max(0,(iD(r)-e-.2)/(t-.2))));n.wag=.1,n.neck+=.15*i,n.head+=.3*i,n.jaw=.62*i,n.tongue=.6*i,n.lids=1-.85*i,n.ear-=.3*i}),dance:uD(`dance`,6,(e,t)=>e.excited>.7&&!eD(e,`bow`,`sit`,`lie`,`pull`,`sleep`)&&!e.bite?lD(t):0,(e,t)=>{let n=t.q.tune,r=tD(t.t,.74),i=.35+.65*nD(t.t,3.1,2.1);for(let[t,a]of[[0,r],[1,-r]]){let r=Math.max(0,a)*i;e.fy[t]+=.17*n.h*r,e.fx[t]+=.05*n.h*r,e.fc[t]-=.75*r,e.fp[t]-=.5*r}e.y+=.012*n.h*Math.abs(r)*i,e.roll+=.035*r*i,e.yaw+=.1*tD(t.t,1.48)}),nosing:uD(`nosing`,4,(e,t)=>e.bite||!e.grounded||eD(e,`sit`,`lie`,`sleep`,`bow`,`eat`,`pull`)?0:Math.abs(t.v)*t.q.r.size>.3?G(2.6,1.6,Math.abs(t.v)*t.q.r.size):e.look?0:nD(t.t,5,3),(e,t)=>{let n=t.q.tune;e.neck-=1.02,e.head-=.5+.05*Math.sin(t.t*17),e.pitch-=.06,e.y-=.03*n.h,e.jaw=e.tongue=0,e.yaw=.25*tD(t.t,2.3),e.tail+=.2}),wriggle:e=>uD(`wriggle`,6,(e,t)=>eD(e,`lie`,`sleep`,`sit`,`pull`)?0:e.excited*G(3.2,1.2,Math.abs(t.v)),(t,n)=>{t.bend+=e*tD(n.t,.47),t.aside-=e*.8*tD(n.t,.47,.1),t.roll+=e*.25*tD(n.t,.47,.25)}),frog:uD(`frog`,60,(e,t)=>oD(t),(e,t)=>{let n=t.q.tune;e.pitch=.05,e.y-=n.h*.045,e.splay=0,e.sag=.3;for(let n of[2,3])t.q.leg(e,n,-1.38,.9,-1.5,-2.6)}),herd:uD(`herd`,5,(e,t)=>eD(e,`idle`,`free`)&&e.look&&!e.bite?G(4,1.5,Math.abs(t.v))*nD(t.t,7,4.5,.6):0,(e,t)=>{let n=t.q.tune;e.y-=.07*n.h,e.neck-=.55,e.head+=.1,e.tail-=.45,e.wag*=.4,e.ear+=.15,e.jaw=e.tongue=0}),content:e=>uD(`content`,2.5,(t,n)=>eD(t,`sit`,`lie`,`idle`)*lD(n)*nD(n.t,e,3.4,.7),e=>{e.lids=Math.min(e.lids,.12),e.neck+=.05,e.head+=.09,e.jaw*=.4}),drowsy:uD(`drowsy`,4,e=>e.excited<.45?eD(e,`sit`,`lie`):0,(e,t)=>{let n=t.on%4.6/4.6,r=G(.12,.8,n)*G(1,.93,n)*G(0,3,t.on);e.neck-=.62*r,e.head-=.38*r,e.lids=Math.min(e.lids,1-.95*G(.1,.62,r)),e.jaw*=1-r,e.tongue*=1-r,e.roll+=.05*r,e.wag*=1-r})},bD=(e,t,n)=>{let r=1e9,i=0;for(let a=0;a<e.length-1;a++){let[o,s]=e[a],c=e[a+1][0]-o,l=e[a+1][1]-s,u=Math.min(1,Math.max(0,((t-o)*c+(n-s)*l)/(c*c+l*l))),d=Math.hypot(t-o-c*u,n-s-l*u);d<r&&(r=d,i=(a+u)/(e.length-1))}return i},xD=.8,SD=({hair:e,lock:t,wave:n,...r},i)=>({...r,hair:e&&[e[0],e[1]*i,e[2]/i],lock:t&&[t[0],t[1]*i,t[2]/i],wave:n&&n/i}),CD=(e,t=.02)=>({...e,d:(n,r,i)=>Math.max(e.d(n,r,i),-t)}),wD=(e,t,n,r)=>{let[i,a]=e.hind[0],o=Math.max(n,e.hindZ*.9+t*.265),s=(e,n,r,o,s,c)=>[i+e*t,a+n*t,r*t,o*t,s*t,c-s*t],c=Math.max(o+.02,n+.22*t);return[...W(H(`thighR`,[s(-.16,.08,.46,.42,.24,o),s(.17,-.14,.47,.42,.26,Math.max(o+.01,n+.15*t)),s(.38,-.32,.4,.37,.24,c),s(.53,-.45,.28,.27,.19,c)],{tag:`leg`,cap:[.6,.8]})),...vu(e,t,n,r).slice(2)]},TD=(e,t,n)=>{let r=e.displace;return t>0?{...e,displace:(e,i,a)=>r(e,i,a)-t*G(.45,.8,n(e,i))}:e};function ED(e){return()=>{let t=e.h/xD,n=xD,r=e.L/t,i=1.3*n*(e.long??1),a=e.leg??.48,o=(e.girth??.2)*n,s=(e.coat??0)/t,c=(e.bone??1)*n,l=e.tuck??1,u=e.croup??0,d=e.arch??0,f=e.bent??1,[p,m,h=0,g=0]=e.rests??[0,0],_=Math.max(0,a-.48),v=.272+.3*(f-1)+.5*_,y=.368+.2*(f-1),b=e=>e*i,x=e=>n*(a+e*(1-a)),S=a*n,C=n*(1-a)*1.085,[w,T,E]=e.neck,{face:D,to:O,throat:k}=EE(e.shape),A=[c*.166,c*.072,c*.071],j=[c*.154,c*.069,c*.066],M=[b(.24),x(.72)],ee=[M[0]+Math.cos(T)*w*n,M[1]+Math.sin(T)*w*n],N=new xu(ee,e.tilt??-.1,r),P=N.p(...O(...e.ear.at)),F=[b(.265),x(.395)],te=[b(-.283),x(.479)+u*n*.7],I=[b(-.4),x(.77)+u*n-s*.1],ne={body:[b(-.027),x(.445)],hips:[b(-.207),x(.59)+u*n*.7],chest:[b(.1),x(.6)],neck:M,head:ee,jaw:N.p2(.36,D.jaw[0][1]+.03),tongue:d4(N,D),ear:P,earTip:[P[0]+e.ear.tip[0]*r,P[1]+e.ear.tip[1]*r,P[2]+e.ear.tip[2]*r],fore:[F,[F[0]-.235*S,S],[F[0]-.193*S,S*.393],[F[0]-.142*S,A[1]*.9]],foreZ:o*.66,hind:[te,[te[0]+v*S,S*(1-.9*_-.25*(f-1))],[te[0]-y*S,S*.54],[te[0]-(y-.06)*S,j[1]*.95]],hindZ:o*.6,tail:e.tail.map(([e,t])=>[I[0]-e*n,I[1]+t*n])},L=[[-.385,.889,.416,.59],[-.3135,.969,.235,.86],[-.196,.979,.138,.92],[-.047,.973,.006,.99],[.095,.986,-.084,1.06],[.209,1,-.078,1.03],[.3,.938,.01,.94],[.354,.796,.12,.77]].map(([t,r,i,a])=>{let c=t>.25?.25+(t-.25)*(e.breast??1):t,f=G(.1,-.12,c)*G(-.4,-.25,c),p=x(r)+n*(u*G(.1,-.33,c)+d*Math.exp(-(((c+.13)/.14)**2)))+s*.35,m=x(i+(l-1)*.2*f)-(e.chest??0)*n*G(-.15,.1,c)-s*.8;return[b(c),(p+m)/2,(p-m)/2,(p-m)/2,a*o*(1-(l>1?.23:.16)*(l-1)*f)+s*.7]}),re=e=>[M[0]+(ee[0]-M[0])*e,M[1]+(ee[1]-M[1])*e],ie=E,R=(1+E)/2,ae=[[M[0]-.257*C,M[1]-.18*C,.42*C*R+s*.3,.417*C+s*.6,.94*o+s*.8],[M[0],M[1]+.02*C,.345*C*R+s*.5,.385*C*R+s,.86*o*R+s],[...re(.6),(.125*C+.14*r)*ie+s*.6,(.145*C+.205*r)*ie+s,(.32*o+.155*r)*ie+s],[ee[0]+.024*r,ee[1]-.024*r,.18*r+s*.25,.3*r+s*.4,.265*r+s*.4]],oe=X(L,te[0],4),se=e.tail.slice(1).map(([t,n],r)=>Math.atan2(n-e.tail[r][1],t-e.tail[r][0])),ce=se.reduce((e,t)=>e+t,0)/se.length,le=.22*Math.sign(Math.sin(e.h*97)),ue={at:re(.5),normal:[Math.cos(T-.09),Math.sin(T-.09)]},de=c*.0535,fe=.396*n*(e.muscle??1),pe={u:0,v:0,a:0,m:0,x:0,y:0,t:0,over:0,out:0,n:0,head:!1,leg:!1,tip:0,folded:!1,strand:!1,eye:D.eye,H:N},me={lips:1182987,lipTone:.014,rim:788487,nose:855053,noseTone:.018,lid:[.06,.026],...e.skin},he=(t,a=!1)=>s=>{let c=N.uvw(s.x,s.y,s.z);if([pe.u,pe.v]=c,pe.a=Math.abs(c[2]),pe.m=(pe.u-D.eye[0])/(.934-D.eye[0]),pe.x=s.x/i,pe.y=s.y/n,pe.t=((s.x-M[0])*Math.cos(T)+(s.y-M[1])*Math.sin(T))/(w*n),pe.over=((s.y-M[1])*Math.cos(T)-(s.x-M[0])*Math.sin(T))/n,pe.out=Math.abs(s.z)/o,pe.n=s.noise(15,11,15),pe.tip=s.tag===`tail`?bD(ne.tail,s.x,s.y):0,pe.head=[`head`,`lip`,`jaw`,`throat`,`nose`,`corner`].includes(s.tag)||s.tag===`trunk`&&pe.u>.25&&pe.v>-.45,pe.leg=s.tag===`leg`||s.tag===`paw`||s.tag===`toe`,pe.folded=t,pe.strand=a,n3(s,N,[-1,-.6,0]),e.paint(s,pe),t){let e=G(oe+.008,oe+.05,Math.abs(s.z));s.mix(3814192,.3*e*G(.05,.02,s.tone),.035).shade(.6+.4*e)}m4(s,N,D,me),s.tag===`ear`&&(s.near=.13*e.L*G(.06,.22,Math.hypot(s.x-P[0],s.y-P[1])/r))},ge=he(!1),_e={o:e,H:N,J:ne,face:D,cut:ue,ear:P,w:i,h:n,L:r,S:t,G:o,paint:ge,grow:he(!1,!0)},ve=1.25+.3*G(.9,.3,e.h),ye=Math.sqrt(ve),be=.0148*ve,xe=r*(e.fine??.0245)*ye,Se=D.nose[0][0]-D.nose[1][0]*1.25,Ce=e.swell&&((t,n,r)=>e.swell*G(.12,.32,n)*hc(t*(e.lumps??27),n*(e.lumps??18),r*(e.lumps??27)));return{bones:fu(ne),scale:t,sculpt:{shells:[...s4(N,D,ne,ue,{res:be,paint:ge,pad:e.swell,displace:Ce||void 0,prims:[CD(pu(L,{cap:[.45,.5]}),.035),...mu(ae,{cap:[1,.35]}),...n4(N,D).filter(e=>e.tag!==`throat`),N.tube([[`head`,.2],[`jaw`,.85]],k,{tag:`throat`,k:.035,box:2.3}),...gu(ne,de,A),...c4(ne,de*.96,fe,j),yu(ne,e.tailR.map(e=>e*n)),...e.more?.(ne,N,o)??[]]},[xe,r*.0165*ye,A[1]*.16*ve]).map((t,n)=>n===3?TD(t,.024*(.75-(e.bone??1)),(e,t)=>(t-ne.fore[3][1]*1.574)/(be*3)):n===2?TD(t,.4*xe*G(.5,.36,e.h),(e,t)=>(Se-N.uvw(e,t,0)[0])*r/(xe*3)):t),...u4(N,D,ge,r*.02*ye),{res:r*(e.ear.res??.021)*ye,paint:ge,cast:.4,prims:[W(g4(P,r,e.ear.rows,e.ear.turn))[0],W(g4(P,r,e.ear.far??e.ear.rows,e.ear.turn))[1]].map(e=>CD(e))},l4(ne,A,j,t=>t.set(e.claw??1841174,.02,.7)),{res:Math.min(.021,fe*.075*ve),paint:he(!0),prims:wD(ne,fe,oe,de*.92).map(e=>CD(e)),cast:0,dim:0}],bands:e.bands?.(_e),dots:[...h4(N,D,e.dots??2762276,.05),...e.freckles?.(_e)??[]],fur:e.fur?.(_e)},eyes:{bone:`head`,shell:1,...Eu(N,D,[1.1,.1,1]),snug:!0,span:.5,skin:[1.62,-.12,1.6,-.4,.15,.2],lash:.3,slant:me.slant,pupilSize:.42,full:.84,glow:0,glint:.45,round:1.1,...e.eyes,r:e.eyes.r*r},coat:{rim:.4,form:.75,hair:.4,...e.look,pelt:bd({fine:!0,...SD(e.pelt,t)})},animate:r=>new rD(r,{speeds:[2,4.63,8.33].map(n=>n*Math.sqrt(a*e.h)/t),strides:[.88,1.54,2.42].map((n,r)=>n*(a*e.h/.42)**.62*(r===2?e.gallop??1:1)/t),w:i,h:n+s*.4,thick:o+s*.7,crouch:n*.26,...f4(N,D),...e.tune,layers:[..._D,uD(`rest`,60,(e,t)=>sD(t),e=>{e.neck-=.26,e.head-=.2}),{name:`smile`,want:e=>e.state===`sleep`||e.state===`dead`||e.bite||e.dig>0?0:1,rate:5,pose(t,n){let r=(e.smile??.26)*G(-.75,-.3,tD(n.t,13+9*e.L)-1.2*(e.shy??0));r<.02||(t.jaw=Math.max(t.jaw,r+.02*Math.sin(n.t*5)),t.tongue=1)}},{name:`rests`,want:(e,t)=>oD(t),rate:60,pose(e){e.y+=p*n,e.sag*=.6,e.splay*=.35,e.fx[2]-=.08*n,e.fx[3]-=.08*n}},{name:`watches`,want:(e,t)=>oD(t)-sD(t),rate:60,pose(e){e.neck+=.22,e.head-=.04,e.pitch+=.03,e.flex+=.16,e.y-=.014*n}},{name:`trails`,want:(e,t)=>ce<.1?Math.max(oD(t),cD(t)):0,rate:60,pose(e){e.tail=-.4-se[0],e.curl=(.3+se[0]-se[se.length-1])/(se.length-1),e.swirl=le}},{name:`dreams`,want:(e,t)=>sD(t),rate:60,pose(e){e.y+=(m-p)*n}},{name:`stoops`,want:e=>eD(e,`bow`),rate:9,pose(e){e.y+=h*n}},{name:`seated`,want:(e,t)=>cD(t),rate:60,pose(e){e.fx[2]+=g*n,e.fx[3]+=g*n}},vD,...e.tune?.layers??[]]},e.h*97+e.L*31,e.h)}}}let eO=(e,t,n=.066)=>[[-.04,-.1,.05,0,t*.92],[0,0,.046,0,t*1.04],[n*.45,e*.28,.034,0,t*.97],[n*.73,e*.55,.026,0,t*.77],[n*.91,e*.8,.02,0,t*.46],[n,e,.013,0,t*.13]],tO=(e,t,n=1)=>[[-.1,0,.07,0,t*.48],[.02,.008,.055,0,t*.64],[.07,-.07*e,.04,0,t*.82],[.095,-.21*e,.034,.01,t*.96],[.106,-.43*e,.03,.02,t],[.104,-.66*e,.028,.035,t*.91],[.095,-.87*e,.022,.05,t*.66],[.085,-e,.016,.06,t*.32]].map(([e,t,r,i,a])=>[e,t,r*n,i,a]),nO=(e,t,n,r=.13)=>[[-.09,-.02,.06,0,n*.8],[0,.02,.045,0,n],[r*.32,e*.7,.034,0,n],[r*.62,e,.03,.012,n*.95],[r*.86,e*.72,.026,.03,n*.84],[r,e-t*.45,.022,.055,n*.62],[r*1.02,e-t,.015,.08,n*.24]],rO=(e,t,n,r=.12)=>[[-.04,-.09,.055,0,n*.78],[0,0,.046,0,n],[r*.3,e*.42,.036,0,n*.95],[r*.55,e*.8,.03,.01,n*.7],[r*.72,e,.028,.045,n*.54],[r*.88,e-t*.4,.024,.09,n*.38],[r,e-t,.016,.125,n*.15]],$=(e,t=.02)=>G(-t,t,e),iO=e=>{let[t,n]=e.o.pelt.mark;return r=>{e.grow(r),r.mix(t,G(.35,.65,r.mark),n),r.mark=0}},aO=e=>t=>{let{J:n,H:r,h:i,w:a,cut:o}=t,s=iO(t),c=e.many??1,l=e.wave??.5,u=e.broad??1,d=e.mixed??1,f=e.shag??1,[p,m]=n.fore[1],[h,g]=n.hind[0],_=n.hind[2][1],v=e=>o4(o,e)||Math.abs(e.nz)>.45&&Math.hypot((e.x-h-.05*i)/(.2*i),(e.y-g+.06*i)/(.19*i))<1,y=e=>Math.round(e*c),b=e=>{if(e.tag===`tail`)return[-.8,-.75,.15*e.nz];if(e.tag===`leg`)return[-.55,-1,0];let t=G(.05,.55,e.nx)*G(.18,.26,e.x/a),n=.35+.65*Math.max(G(.8,.2,e.ny),e.tag===`neck`?.6:0);return[-1+.85*t+(e.tag===`neck`?.35:0),-n-.3*t,.12*e.nz]},x=(e,t,n)=>{e.shade(1+d*(.24*n+.14*t-.16))},S=(e,t,n)=>{e.shade(1+d*(e.tag===`neck`?.4*n+.12*t-.28:.3*n-.18))},C=t=>{if(![`trunk`,`neck`,`leg`].includes(t.tag)||v(t))return 0;let r=G(-.3,-.75,t.nx),o=G(-.35,-.8,t.ny),s=t.x/a,c=0;return(c=t.tag===`leg`?t.x>0?(e.fore??0)*G(.13*i,.34*i,t.y)*r:(e.breech??0)*G(n.hind[1][1]-.06*i,n.hind[1][1]+.06*i,t.y)*r:Math.max((e.belly??0)*o*G(-.17,-.03,s),(e.belly??0)*G(.25,.31,s)*G(.7*i,.58*i,t.y)*G(.6,.2,t.ny),(e.breech??0)*G(-.32,-.38,s)*G(.3,-.1,t.ny)))*i<.03?0:c*i},w=[],T=e=>({paint:t=>{s(t),t.band=e}});if(e.fuzz&&w.push(Z(y(1200),0,s,b,t=>![`trunk`,`neck`,`leg`,`tail`].includes(t.tag)||v(t)?0:e.fuzz*i*(t.tag===`leg`?.4+.6*G(m*.7,m,t.y):t.tag===`tail`?.8:1),void 0,{joints:3,turn:.5,flat:.6,wave:.4,waves:void 0,sync:0,blunt:.95,hug:.1},{width:.16,lift:.3,droop:.05,mess:.4,relief:0,...T(1)}),Z(y(160),1,s,b,t=>[`neck`,`throat`].includes(t.tag)||t.tag===`head`&&r.uvw(t.x,t.y,t.z)[0]<.2?e.fuzz*.7*i:0,void 0,{joints:3,turn:.5,flat:.6,sync:0,blunt:.95,hug:.1},{width:.16,lift:.26,mess:.4,relief:0,...T(1)})),e.back&&w.push(Z(y(620),0,s,b,t=>[`neck`,`trunk`].includes(t.tag)&&!v(t)?e.back*i*G(-.5,0,t.ny):0,x,{joints:4,wave:l,edge:.35,hug:f>1?0:.4},{width:.19*u,lift:.06*f,mess:.14*f})),f>1&&w.push(Z(y(330),0,s,e=>{let[t,n,r]=b(e);return[t,n*.6,r]},e=>[`neck`,`trunk`,`leg`].includes(e.tag)&&!o4(o,e)&&e.nx<.3&&(e.tag!==`leg`||e.x<0&&e.y>n.hind[1][1])?.13*i*G(-.45,.1,e.ny):0,(e,t,n)=>{e.shade(.92+.12*n+.1*t)},{joints:7,turn:.75,end:.4,wave:.35,sync:0,edge:.1,deep:.1,hug:0,spread:.016},{width:.1,lift:.36,mess:.75,droop:.16,...T(0)})),e.ruff){let t={joints:5,turn:.4,end:.5,wave:l+.15,sync:16,edge:.4,deep:.2,spread:.012,hug:f>1?.1:.4};w.push(Z(y(620),0,s,b,t=>[`neck`,`trunk`].includes(t.tag)&&!v(t)?e.ruff*i*(t.tag===`neck`?1:G(.08,.26,t.x/a))*G(.95,.3,t.ny):0,S,t,{width:.21*u,lift:.12*f,mess:.2*f,within:[[.05,m,-.4],[n.head[0]+.1,n.head[1]+.2,.4]]}),Z(y(200),1,s,b,t=>t.tag===`neck`||t.tag===`throat`?e.ruff*i*.85*G(.36,.2,r.uvw(t.x,t.y,t.z)[0]):0,S,{...t,hug:f>1?.2:-.18},{width:.21*u,lift:.09,mess:.2,within:t3(r,[-.3,.36],[-.75,-.08],.45)}))}if((e.belly||e.fore||e.breech)&&w.push(b4(y(900),s,b,C,x,[[n.tail[0][0]-.12,_,-.4],[p+.5*i,g+.12*i,.4]])),e.tail&&e.brush){let t=n.tail,r=t.length-1,a=e=>n=>{let i=Math.min(r-1,Math.floor(bD(t,n.x,n.y)*r)),a=t[i+1][0]-t[i][0],o=t[i+1][1]-t[i][1],s=Math.hypot(a,o),c=e*G(.95,.6,bD(t,n.x,n.y));return[a/s+c*n.nx,o/s+c*n.ny-.12,c*n.nz]},o=n=>n.tag===`tail`?e.tail*i*(.7+.3*G(.5,-.4,n.ny))*G(-.04,.2,bD(t,n.x,n.y))*G(.97,.8,bD(t,n.x,n.y)):0,c={joints:5,hug:.4,turn:.2,end:.35,wave:.2,sync:12,edge:.12,deep:.1,spread:.01},l={width:.18,lift:.05,mess:.09,droop:.05};w.push(Z(y(520),0,s,a(.3),o,x,c,l),Z(y(120),0,s,a(.05),e=>{let[n,r]=a(0)(e);return e.tag===`tail`&&bD(t,e.x,e.y)>.72&&n*e.nx+r*e.ny<.45?.095*i:0},x,{...c,hug:.3,edge:.05},{...l,width:.3,mess:.04,within:[[t[r][0]-.1,t[r][1]-.1,-.1],[t[r][0]+.1,t[r][1]+.1,.1]]}))}else if(e.tail){let t=n.tail.map(e=>e[0]),r=n.tail.map(e=>e[1]);w.push(...x4(y(340),s,t=>e.tail*i*(.55+.45*G(.6,-.3,t.ny))*G(-.02,.18,bD(n.tail,t.x,t.y)),x,[[Math.min(...t)-.12,Math.min(...r)-.12,-.14],[h-.05*a,Math.max(...r)+.12,.14]]))}return e.cheek&&w.push(Z(y(220),1,s,e=>e.tag===`neck`?b(e):[-1,-.9,0],t=>{let[n,a]=r.uvw(t.x,t.y,t.z);return![`head`,`neck`,`throat`].includes(t.tag)||n>.26||a>.04?0:e.cheek*i*(.5+.5*G(.28,.1,n))},x,{edge:.4,deep:.1,hug:f>1?.15:-.2})),e.ear&&w.push(Z(y(420),7,s,()=>[-.16,-1,0],n=>{let r=(t.ear[1]-n.y)/t.L;return n.nz*Math.sign(n.z)<.2&&n.nx>-.3?0:e.ear*i*G(-.1,.06,r)},x,{joints:6,wave:l*.8,turn:.12,edge:.45,deep:.2,spread:.004,hug:.15},{width:.19,lift:.08,mess:.08,droop:.3})),w},oO=({bib:e=0,keel:t=0,fore:n=0,breech:r=0,tail:i=0})=>(a,o,s)=>{let[c,l]=a.fore[1],[u,d]=a.fore[2],[f,p]=a.hind[0],[m,h]=a.hind[2],g=a.tail,_=g.length-1,v=[];return e&&v.push(U(`ribs`,[a.fore[0][0]+.07,a.fore[0][1]+.05,0],[.05+e,.13,s*.6],{k:.06,tag:`trunk`,e:[0,0,.25]})),t&&v.push(H([[`belly`,0],[`ribs`,.6]],[[-.22,l+.1,.05,.05,.07],[-.08,l+.055,.05,.04+t,.075],[.08,l+.03,.05,.045+t,.08],[.2,l+.04,.05,.04+t*.6,.07]],{k:.05,tag:`trunk`})),n&&v.push(...W(H([[`f1R`,0],[`f2R`,.25],[`f2R`,.8]],[[c-.015,l+.045,.03,.02+n*.6,.024,a.foreZ],[c-.01,l-.03,.03,.03+n,.024,a.foreZ],[c+(u-c)*.5,l+(d-l)*.5,.03,.028+n*.8,.019,a.foreZ],[u-.01,d+.03,.024,.024+n*.3,.014,a.foreZ]],{k:.025,tag:`leg`,soft:.02}))),r&&v.push(...W(H([[`hips`,0],[`hamR`,.3],[`h1R`,.8]],[[f-.09,p+.03,.05,.03+r*.4,.05,a.hindZ*.75],[f-.085,p-.05,.06,.03+r,.055,a.hindZ*.9],[f-.05,p-.15,.06,.03+r,.045,a.hindZ],[m+.06,h+.12,.05,.02+r*.4,.03,a.hindZ]],{k:.04,tag:`leg`,soft:.03}))),i&&v.push(H([[`tail1`,0],[`tail2`,.33],[`tail3`,.6],[`tail4`,.85]],g.map((e,t)=>{let n=Math.sin(Math.PI*Math.min(1,.15+.8*t/_));return[e[0],e[1],.022+i*n,.022+i*.55*n,.02+i*.35*n]}),{k:.03,tag:`tail`,soft:.04})),v},sO=(e,t=.45)=>({hair:[.42,860,.012],lock:[.17,75,.05],wave:.012,relief:[15e-5,7e-4],deep:[.62,.52,.42],tip:[1.22,1.2,1.15],mark:[e,.5,[.8,.74,.66]],warm:1,soft:t}),cO=(e,t=.02)=>({card:[38,9,.5,.75],hair:[.6,700,.015],lock:[.55,130,.08],wave:t,relief:[2e-4,9e-4],deep:[.6,.52,.42],tip:[1.35,1.3,1.15],mark:[e,.5,[.72,.66,.58]],warm:1,soft:.6}),lO={warm:.25,tip:[2,1.9,1.8]},uO={sheen:.6,gloss:.8},dO=e=>G(.25,.7,e.nx*.878+e.nz*Math.sign(e.z)*.479),fO=(e,t,n,r=.05,i=.5)=>$((t+(n-t)*G(r,i,e.m))*G(-.02,.2,e.u)-e.a+.012*e.n,.014),pO=1643794,mO=0xefe8dc,hO=.02,gO=[`jaw`,`lip`,`throat`],_O=(e,t,n,r=.03)=>$(t.strand?n-.5*r:n,t.strand?r*1.9:r),vO=(e,t)=>Math.max(G(.3,.6,e.nx),G(-.1,-.5,e.ny)*G(.62,.5,t.y))*G(.12,.26,t.x),yO=(e,t,n,r,i=.35)=>$(r-Math.hypot(e.u-e.eye[0]-t,e.v-e.eye[1]-n),r*i)*$(e.a-.05,.02),bO=(e,t)=>{let{u:n,v:r,a:i,m:a,x:o,y:s,n:c}=t,l=t=>e.mix(pO,Math.min(1,t),hO);if(e.set(0x9a6b3a,.18,.35).mix(7096356,.4*G(0,.7,c),.12).mix(0xcfa873,(t.folded?.2:.7)*G(.05,-.75,e.ny),.32),e.mark=0,e.tag===`ear`){e.set(2826522,.04,.3).mix(0xa8846a,.85*dO(e),.2);return}if(t.head){e.mix(0xcb9f66,.6*G(.42,.2,n)*G(.04,-.15,r),.28).mix(4861976,.6*G(.07,.16,r)*G(.58,.3,n),.06).mix(0xc48d4e,.8*yO(t,-.03,.085,.035),.26),l(e.tag===`throat`?G(.45,.62,n):Math.max(G(-.12,.42,a+.14*c-.45*G(.06,.17,i)*G(.02,-.2,r)),.7*G(.06,0,i)*G(.2,.45,n),.75*yO(t,.01,0,.062,.6)));return}if(e.tag===`tail`){l(Math.max(.92*_O(e,t,e.ny-.6*e.nx+.3*c,.3)*G(1.1,.7,t.tip),G(.72,.95,t.tip)));return}if(t.leg||t.folded){l(.5*G(.5,.9,e.nx)*$(.035-Math.abs(s-.13),.03)*(o>0));return}let u=.79-.17*Math.exp(-(((o+.03)/.17)**2))-.05*G(.14,.3,o);l(.97*Math.max(_O(e,t,s-u+.06*c,.045)*G(-.41,-.3,o),e.tag===`neck`||o>.2?_O(e,t,t.over-.02+.05*c,.04):0))},xO=(e,t)=>{let{u:n,v:r,a:i,m:a,x:o,y:s,n:c}=t;e.set(pO,hO,.4).mix(2891028,.5*G(.1,.8,c),.03),e.mark=0;let l=n=>e.mix(t.leg?7094308:8013346,n,.1).mix(3940884,.5*n*G(.1,.8,c),.06);if(e.tag===`ear`)return;if(t.head){let o=gO.includes(e.tag);e.mark=Math.max(fO(t,.026,.2,.08,.42),o?G(.3,.5,a):0),l($(i-.09,.03)*G(0,-.1,r)*G(.22,.36,n)*G(.6,.4,a)),l(yO(t,-.03,.088,.044)),e.tag===`throat`&&(e.mark=Math.max(e.mark,G(.3,.1,n)*$(.1-i,.03)));return}if(e.tag===`tail`){e.mark=$(t.tip-.86+.05*c,.03);return}if(t.leg){let t=o>0;e.mark=$((t?.13:.085)-s+.02*c,.012),l($((t?.4:.36)-s+.05*c,.03)*(t?1:Math.max(G(-.2,.4,e.nx),G(.2,-.2,e.nz*Math.sign(e.z)),G(.24,.18,s))));return}let u=G(.1,.5,e.nx)*G(.18,.28,o);e.mark=u*$(.46-t.out-.25*G(.2,.5,t.t)+.09*c,.05)*G(.75,.6,t.t),l(u*G(.85,.65,t.out)*G(.45,.3,t.t)*G(.45,.55,s))},SO=(e,t)=>{let{x:n,y:r,n:i,u:a,v:o}=t;e.set(1709846,hO,.45).mix(3351578,.4*G(.2,.9,i),.03),e.mark=0,e.tag===`ear`?e.mix(5915194,.35*dO(e),.06):e.mark=t.head?Math.max(fO(t,.036,.2,.02,.45),+!!gO.includes(e.tag),$(-.3-o,.03)*G(.05,.2,a)):e.tag===`tail`?$(t.tip-.74+.06*i,.03):t.leg||t.folded?n>0?$(.52-r+.05*i,.03):Math.max($(.24-r+.03*i,.02),$(.36-r,.03)*G(.3,.8,e.nx)):Math.max(e.tag===`neck`||n>.2?$(.27-Math.abs(t.t-.36)+.1*i-.1*G(.5,1,e.ny),.05):0,G(0,.35,e.nx)*G(.2,.28,n)*G(.7,.55,t.t),$(.5-r+.03*i,.03)*G(-.2,-.05,n))},CO=(e,t)=>{let{u:n,v:r,a:i,m:a,x:o,y:s,n:c}=t;if(e.set(7173244,.14,.35).mix(2829617,.75*G(.2,.95,e.ny+.3*c),.03).mix(0x9aa1a7,.3*G(.1,-.4,e.ny),.3),e.mark=0,e.tag===`ear`)e.set(3421754,.045,.3),e.mark=.85*dO(e);else if(t.head){let t=Math.max($(r-.075-.09*G(.36,.52,n)*G(.02,.1,i),.022)*G(.66,.56,n),$(.026-i,.012)*G(.3,.4,n)*G(.45,.25,a),.85*$(.03-Math.hypot((n-.44)*.8,r+.03+(.44-n)*.7),.02)*$(i-.17,.02),G(.12,-.02,n)*G(-.2,.02,r));e.set(3816770,.05,.35),e.mark=1-t,e.mix(9277330,.35*G(.1,.5,a)*$(.05-i,.03)*G(-.1,0,r),.3)}else e.tag===`tail`?e.mark=Math.max(G(.25,-.35,.2*e.nx+(t.tip<.5?-e.nx:e.ny)+.3*c),$(t.tip-.9,.05)):t.leg?(e.mark=Math.max($(.5-s+.06*c,.04),.9*G(.1,-.3,e.nz*Math.sign(e.z))),e.mix(0x9aa1a7,.5*G(.62,.45,s),.3)):e.mark=Math.max($(.6-.05*G(0,.2,o)-s+.06*c,.04),G(.1,.5,e.nx)*G(.2,.28,o),e.tag===`neck`?G(.2,-.25,e.ny+.3*c):0)*(t.folded?$(.45-s,.05):1)},wO=(e,t)=>{let{u:n,v:r,x:i,y:a,n:o}=t;if(e.set(0x995c2c,.16,.4).mix(6962974,.4*G(.1,.8,o),.1),e.mark=0,e.tag===`ear`){e.set(8273944,.1,.45).mix(5909522,.5*G(-.1,.4,o),.07);return}if(t.head){e.mark=Math.max(fO(t,.024,.19,.12,.5),gO.includes(e.tag)?G(.15,.35,n):0,$(-.28-r,.03)*G(.05,.2,n));return}if(e.tag===`tail`){e.mix(pO,$(.55-t.tip,.1)*G(-.6,0,.6-e.nx),.02),e.mark=$(t.tip-.62+.05*o,.03);return}let s=.52+.1*G(-.2,-.32,i)*(t.folded?0:-1.6)+.05*o;e.mix(pO,$(a-.72-.1*G(.06,.24,i)-.1*G(-.22,-.36,i)+.06*o+.02*e.noise(60,40,60,4),.016)*G(.34,.2,i),.02),e.mark=t.leg?Math.max($(.4-a+.05*o-(i<0?.08:0),.03),G(.1,-.4,e.nz*Math.sign(e.z))):Math.max($(s-a,.025),G(.2,.55,e.nx)*G(.2,.28,i)*G(.95,.75,t.t))},TO=(e,t)=>{let{m:n,n:r}=t;e.set(8008723,.09,.55).mix(4856842,.55*G(.35,1,e.ny+.25*r),.05).mix(0xa8632c,.6*G(0,-.8,e.ny),.15).mix(0xb9783e,t.leg||t.head?0:.55*G(.5,.9,e.nx)*G(.5,.1,t.out)*G(.75,.55,t.y),.19),e.mark=0,e.tag===`ear`?e.set(5710605,.06,.55):t.head?e.mix(4857356,.5*G(.1,.7,n),.05).mix(0x9c5524,.45*G(-.05,-.2,t.v)*G(.6,.35,n),.14).mix(0xa8632c,.6*yO(t,-.04,.075,.026),.16):t.leg&&e.mix(0x9a5426,.45*G(.3,.1,t.y),.14)},EO=(e,t)=>{let{x:n,y:r,n:i,u:a,v:o}=t;e.set(0xad7036,.21,.35).mix(7226142,.35*G(.5,1,e.ny+.4*i),.12).mix(0xe0bd8c,.6*G(0,-.7,e.ny),.42),e.mark=0,e.tag===`ear`?e.set(0xa05e22,.17,.35).mix(0xd8a890,.75*dO(e),.4):e.mark=t.head?Math.max(fO(t,.03,.17,.05,.4),+!!gO.includes(e.tag),$(-.26-o,.03)*G(.05,.2,a)):e.tag===`tail`?$(t.tip-.86+.05*i,.03):t.leg?Math.max($(.36-r+.03*i,.03),.8*G(-.55,-.9,e.nx)*(n<0)):Math.max($(.42-r+.04*i,.04),G(.05,.4,e.nx)*G(.22,.29,n),e.tag===`neck`||n>.24?$(.24-Math.abs(t.t-.42)+.08*i-.16*G(.4,1,e.ny),.05):0)},ek=(e,t)=>{let{u:n,v:r,a:i,m:a,x:o,y:s,n:c}=t;if(e.set(0x9b663b,.18,.45).mix(6241060,.5*G(.1,1.1,.35*c+.8*e.ny),.1).mix(0xd4ab7c,(t.folded?.15:.5)*G(0,-.8,e.ny),.3),e.mark=0,e.tag===`ear`)e.mix(4859924,.75,.06);else if(t.head){let o=Math.max(G(.014,.003,Math.abs(n-.4-.25*i)),G(.014,.003,Math.abs(n-.33-.3*i)))*G(.13,.05,i)*G(.08,.13,r);e.shade(1-.3*o).mix(4007452,.88*Math.max(G(-.12,.34,a+.1*c-.12*G(0,.1,r)),.6*yO(t,.01,0,.06,.6)),.04).mix(2037010,.7*G(.3,.8,a),.025),e.mark=Math.max($(.03+.075*G(.25,.75,a)+.012*c-i,.012)*G(-.42,-.3,a+.1*c),e.tag===`jaw`?$(.085-i,.02)*G(.5,.65,a):0)}else e.tag===`tail`?e.mix(5911062,.6*G(.5,1,t.tip),.07):e.mark=t.leg?o>0?$(.2-s+.03*c,.015):$(.11-s+.02*c,.012):Math.max(vO(e,t)*$(.5-t.out-.3*G(0,.5,t.t)+.08*c,.05)*G(.7,.4,t.t),$(.46-s+.03*c,.03)*$(.42-t.out,.08)*G(-.15,0,o))},tk=(e,t)=>{let{u:n,v:r,m:i,n:a}=t;e.set(0xce9f70,.29,.25).mix(0x996b40,.45*G(.1,.8,e.noise(34,34,34,5)),.15).mix(0xeccba4,.4*G(0,.7,a),.4),e.mark=0,e.tag===`ear`?e.mix(0x9c6a3c,.8,.14):t.head&&n>t.eye[0]-.1&&e.mix(0xe2bd94,.7*G(-.2,.3,i),.36).mix(0x9a6638,.35*G(.1,-.1,r)*G(.35,.05,i),.18)},nk=(e,t)=>{let{a:n,m:r,x:i,y:a,n:o}=t;e.set(6120816,.12,.5).mix(4146510,.5*G(.2,1,e.ny+.2*o),.07).mix(9278363,.45*G(.1,-.7,e.ny),.22),e.mark=0,e.tag===`ear`?e.set(4672855,.08,.5):t.head?(e.mix(4870234,.4*G(.2,.7,r),.08),e.mark=Math.max($(.014+.05*G(.55,.85,r)-n+.008*o,.01)*G(-.1,.05,r),gO.includes(e.tag)?G(.5,.75,r):0)):e.mark=e.tag===`tail`?$(t.tip-.88,.03):t.leg?$((i>0?.1:.075)-a+.02*o,.012):vO(e,t)*$(.42-t.out-.5*G(.62,.86,a)+.08*o,.05)},rk=(e,t)=>{let{u:n,v:r,m:i,n:a}=t;if(e.set(6040080,.07,.5).mix(3807240,.5*G(.1,.8,a),.04).mix(8865564,.35*G(.2,.9,e.ny),.11),e.mark=0,e.tag===`ear`)return;if(t.head){e.mark=Math.max(fO(t,.034,.18,.1,.5),gO.includes(e.tag)?G(.05,.3,i):0,$(-.3-r,.03)*G(.05,.25,n));return}if(e.tag===`tail`){e.mark=$(t.tip-.3+.06*a,.04);return}let o=Math.max(e.blob([-.24,.82,0],[.2,.2,.3],.1),e.blob([.1,.84,.05],[.12,.14,.3],.08),e.tag===`neck`?G(.3,.55,t.t)*G(-.07,0,t.over+.03*a):0);e.mark=1-$(o-.5+.2*a+.13*e.noise(31,27,31,3)+.06*e.noise(75,60,75,7),.12)},ik=(e,t)=>{let{u:n,v:r,x:i,n:a}=t;if(e.set(0x9c5622,.15,.4),e.mark=1,e.tag===`ear`)e.mix(pO,e.z>0?.9:.25,.025),e.mark=0;else if(t.head){let i=e.z>0;e.mix(pO,i?G(.36,.2,n+.1*a)*.95:0,.025),e.mark=Math.max(fO(t,i?.035:.05,.2,-.05,.18),+!!gO.includes(e.tag),$(-.14-r+.03*a,.03),$(-.06-n+.05*a,.04))}else e.tag===`tail`?e.mark=$(t.tip-.3,.05):t.leg||(e.mark=1-$(.115-Math.hypot(i+.33,(t.y-.95)*.9)+.03*a,.02)*+!t.folded)},ak=(e,t)=>{let{u:n,v:r,m:i,x:a,y:o,n:s}=t,c=G(-.1,.8,e.ny+.35*s)*G(.34,.18,a),l=(t.strand?.2+.7*G(-.2,.5,e.noise(95,95,95,4)):.48)*(1-.5*c)+(e.tag===`neck`?.35:0);e.set(4537910,.06,.3).mix(0xa89d8c,Math.min(.9,.72*l),.32).mix(2761760,.4*c,.04).mix(0xa5834f,.8*Math.max(_O(e,t,.42-o+.06*s,.08)*(t.leg?1:.7),G(-.2,-.8,e.ny)),.24),e.mark=0,e.tag===`ear`?e.set(2169623,.03,.3).mix(0x9b8f7e,.2*l,.2):t.head?(e.mix(0xa5834f,.75*G(.04,-.12,r)*G(.55,.25,i),.24),e.mark=Math.max(G(-.02,.4,i+.1*s),yO(t,-.04,.09,.05,.7),gO.includes(e.tag)?G(.2,.4,n):0)):e.tag===`tail`?(e.mix(0xa5834f,.6*G(0,-.5,e.ny),.24),e.mark=$(t.tip-.74+.08*s,.05)):e.mark=t.leg?.7*$(.09-o+.03*s,.03):.8*vO(e,t)*$(.36-t.out+.16*s+.1*e.noise(48,30,48,3),.1)},ok=(e,t)=>{let{m:n,y:r,n:i}=t;e.set(0xc39b63,.27,.35).mix(9398330,.45*G(.3,1,e.ny+.3*i),.16).mix(0xdcb888,.6*G(0,-.7,e.ny),.38),e.mark=0,e.tag===`ear`?e.set(6963234,.08,.4):t.head?e.mix(4861468,.75*G(0,.6,n),.05).mix(6964262,.4*e.blob(t.H.p(.52,.02,Math.sign(e.z)*.18),.06*t.H.L,.05*t.H.L),.09):e.mark=e.tag===`tail`?$(t.tip-.8,.04):t.leg?$(.1-r+.02*i,.015):vO(e,t)*$(.36-t.out-.3*G(.66,.9,r)+.1*i,.06)},sk=(e,t,n)=>hc(t*(.36*e.x+.48*e.y-.8*e.z)+n,t*(.6*e.y-.8*e.x)+n*1.7,t*(.48*e.x+.64*e.y+.6*e.z)-n),ck=(e,t)=>{let{u:n,a:r,m:i,v:a}=t,o=1.15*sk(e,4.7,3.4)+.5*sk(e,12,6.1)+.24*sk(e,34,8.3)+.1*sk(e,90,1.9);e.set(1841691,.022,.5),e.mark=$(.13-o,.05),e.tag===`ear`?e.mark=e.z<0?0:1:t.head&&(e.mark=(1-(e.z>0?$(.17-Math.hypot((n-.36)*.9,a-.06)+.05*t.n,.03)*G(.05,.075,r):0))*(o>.42&&n<.3?.2:1),r<.035&&i>-.4&&(e.mark=1))},lk=(e,t,n=.036,r=.4)=>i=>[{at:[i.cut.at[0]-i.cut.normal[0]*(n/2+.008),i.cut.at[1]-i.cut.normal[1]*(n/2+.008),0],normal:[...i.cut.normal,0],width:n,thick:.009,rows:4,segments:60,color:e,tone:t,gloss:r}],uk=(e,t)=>n=>{let{J:r,H:i,S:a}=n,o=[],s=0,c=()=>{let e=Math.sin(++s*12.9898)*43758.5453;return e-Math.floor(e)},l=()=>(.0024+.0042*c()*c())/a;for(let n=0;n<34;n++)o.push({shell:1,from:i.p(.62+.22*c(),-.1-.12*c()),dir:[.1,.25-.4*c(),n%2?1:-1],r:l()*.7,color:e,tone:t});for(let[n,i]of[[r.fore,r.foreZ],[r.hind,r.hindZ]])for(let r=0;r<60;r++){let a=c()*1.75,s=a<1?1:2,u=a%1,d=c()*6.283;s===2&&u>.62||o.push({from:[n[s][0]+(n[s+1][0]-n[s][0])*u,n[s][1]+(n[s+1][1]-n[s][1])*u,r%2?i:-i],dir:[Math.cos(d),0,Math.sin(d)],r:l(),color:e,tone:t})}for(let n=0;n<34;n++){let i=r.hips[0]+(r.fore[0][0]-r.hips[0])*(c()*1.3-.15);o.push({from:[i,r.body[1]+.1*(c()-.5),0],dir:[.8*(c()-.5),1.7*c()-.95,n%2?1:-1],r:l()*1.1,color:e,tone:t})}return o},dk=e=>{let{H:t,J:n,face:r,grow:i}=e,a=n.tail[n.tail.length-1],o={width:.105,lift:.15,droop:0,mess:2.4,relief:.5,bend:{joints:5,turn:5,flat:.9,rise:!0,sides:1,roll:.4,blunt:1,deep:.3,spread:.008,card:!0,tint:(e,t,n)=>{e.shade(.8+.3*n+.16*Math.sin(Math.PI*t))}},paint:e=>{i(e),e.lie.fill(0),e.lie[1]=-1},lay:()=>[-.2,-.6,0]};return[{...o,count:4300,len:e=>e.tag===`tail`?Math.hypot(e.x-a[0],e.y-a[1])<.11?.068:0:e.tag===`trunk`||e.tag===`neck`?.056:e.tag===`leg`?.046*G(.12,.15,e.y):0},{...o,shell:1,count:1150,len:e=>{let[n,i]=t.uvw(e.x,e.y,e.z);return e.tag===`neck`?.055:e.tag===`head`&&n<r.eye[0]-.05&&i>-.1+.35*Math.max(0,n-.2)?.062:0}},{...o,shell:7,count:640,len:e=>e.nz*Math.sign(e.z)>-.3?.058:0,lay:()=>[-.1,-1,0]}]},fk=(e,t)=>{let{H:n,face:r,h:i}=e,a=e=>{let t=e.noise(90,90,90,3);e.set(0xd8d2c8,.52,.3).mix(9206370,.55*G(0,.5,t),.22),e.mark=0},[o,s]=r.eye,[c,l]=r.nose[0],u=(e,t,n)=>{e.shade(.72+.5*n+.1*t)},d={joints:5,turn:.5,end:.6,wave:.7,edge:.45,deep:.25,spread:.004,hug:0},f={width:.17,lift:.3,mess:.4,droop:.2};return[Z(130,1,a,e=>[.8,-.1,.7*Math.sign(e.z)],e=>{let[r,a,c]=n.uvw(e.x,e.y,e.z);return e.tag!==`head`||Math.abs(c)<.045||a<s+.05?0:t*.85*i*G(o-.12,o-.06,r)*G(o+.05,o,r)},u,d,{...f,lift:.45,within:t3(n,[o-.14,o+.06],[s+.04,s+.2],.24)}),Z(330,1,a,e=>[-.45,-1,.5*Math.sign(e.z)],e=>{let[r,a,s]=n.uvw(e.x,e.y,e.z);return![`head`,`lip`].includes(e.tag)||e.ny<-.6||r>c-.05||a>l+.05||Math.abs(s)<.05?0:t*i*G(o+.05,o+.16,r)},u,d,{...f,within:t3(n,[o+.04,c],[-.36,l+.05],.22)}),Z(170,4,a,e=>[-.35,-1,.15*Math.sign(e.z)],e=>e.ny>.1?0:t*1.25*i*G(o-.1,o+.15,n.uvw(e.x,e.y,e.z)[0]),u,d,f)]},pk={shepherd:ED({tune:{wag:.85,pant:.5,layers:[yD.wonder(.34,11),yD.stoop(.3)]},shy:.5,rests:[.094,.151],h:.82,breast:.72,long:1.1,bone:.82,girth:.168,coat:.01,tuck:1.35,croup:-.05,bent:1.1,neck:[.3,.88,.86],L:.36,tilt:-.08,shape:{long:1.1,wide:.95,skull:.92,bridge:.02},ear:{at:[.13,.12,.165],rows:eO(.38,.15),turn:1,tip:[.02,.16,.03],res:.017},tail:[[0,0],[.09,-.07],[.15,-.18],[.19,-.3],[.25,-.41]],tailR:[.04,.05,.055,.045,.02],paint:bO,pelt:{...cO(pO,0),lock:[.3,150,.05],mark:[pO,hO,[.55,.5,.46]],warm:.5},look:{sheen:.4,gloss:.5},more:oO({breech:.02,tail:.02}),fur:aO({ruff:.06,back:.05,breech:.06,belly:.045,tail:.09,cheek:.04,fuzz:.035,many:.8}),skin:{slant:.12},eyes:{iris:4860432,r:.1}}),bernese:ED({tune:{wag:1.1,bounce:.03,layers:[yD.wriggle(.05),yD.stoop(.45)]},rests:[.102,.163],h:.86,long:1.06,leg:.47,bone:1.05,girth:.195,coat:.03,neck:[.27,.9,.9],L:.4,shape:{long:.95,deep:1.12,wide:1.15,skull:1.08,high:1.08,bridge:-.01},ear:{at:[.15,.06,.22],rows:tO(.42,.19),turn:.4,tip:[.02,-.12,.08]},tail:[[0,0],[.1,-.06],[.18,-.17],[.24,-.3],[.32,-.41]],tailR:[.05,.06,.065,.055,.02],paint:xO,pelt:{...cO(mO,.03),...lO},look:uO,more:oO({bib:.02,keel:.02,fore:.03,breech:.04,tail:.035}),fur:aO({ruff:.085,back:.07,breech:.09,belly:.09,fore:.07,tail:.13,cheek:.05,ear:.09,fuzz:.05,wave:.7}),eyes:{iris:3808266,r:.095}}),collie:ED({tune:{neckRun:-.5,layers:[yD.stretch(.35,1.4),yD.herd]},shy:.4,rests:[.08,.146],h:.68,breast:.72,long:1.06,leg:.49,bone:.74,girth:.165,coat:.018,tuck:1.2,neck:[.29,.72,.85],L:.29,tilt:-.06,shape:{long:1.08,deep:.88,wide:.82,skull:.9,bridge:.01},ear:{at:[.13,.12,.17],rows:rO(.24,.15,.12),turn:.9,tip:[.03,.14,.05],res:.018},tail:[[0,0],[.1,-.08],[.18,-.2],[.26,-.33],[.38,-.4]],tailR:[.045,.055,.065,.055,.02],paint:SO,pelt:{...cO(0xf2eee8),...lO},look:uO,more:oO({bib:.02,keel:.01,fore:.025,breech:.035,tail:.035}),fur:aO({ruff:.09,back:.06,breech:.09,belly:.08,fore:.07,tail:.13,cheek:.045,fuzz:.045}),eyes:{iris:5911572,r:.11}}),husky:ED({tune:{layers:[yD.shake(.7,1.4),yD.wonder(.24,9)]},smile:.34,rests:[.107,.168],h:.75,breast:.75,long:1.04,leg:.5,bone:.84,girth:.175,coat:.022,neck:[.29,.98,.92],L:.31,shape:{long:1,deep:.92,wide:.92},ear:{at:[.16,.13,.14],rows:eO(.3,.13,.045),turn:1,tip:[.02,.14,.02],res:.017},tail:[[0,0],[.05,.12],[.01,.25],[-.09,.32],[-.19,.3]],tailR:[.045,.06,.07,.055,.018],paint:CO,pelt:{...cO(0xf0eeea,0),lock:[.25,160,.045],warm:.6},more:oO({breech:.02,tail:.012}),fur:aO({ruff:.06,back:.045,breech:.06,belly:.045,tail:.13,brush:!0,cheek:.04,fuzz:.04,many:.8}),eyes:{iris:8369368,r:.105,pupilSize:.36}}),beagle:ED({tune:{wag:1.1,layers:[yD.shake(.8,1.1),yD.nosing]},shy:.3,rests:[.109,.171],h:.47,long:1.06,leg:.46,bone:.95,girth:.195,tuck:.9,neck:[.27,.95,.82],L:.225,shape:{deep:1.08,wide:1.08,high:1.05,square:2.8,bridge:-.005},ear:{at:[.14,-.005,.243],rows:tO(.55,.19),turn:.35,tip:[.02,-.12,.08]},tail:[[0,0],[.05,.1],[.07,.22],[.05,.34],[0,.44]],tailR:[.04,.036,.032,.018],paint:wO,pelt:sO(mO),bands:lk(0x9c2a20,.07),eyes:{iris:3808266,r:.135}}),dachshund:ED({tune:{wag:1.25,floppy:1.2,layers:[yD.shake(.3,.9),yD.wriggle(.13)]},rests:[.262,.332,.13],h:.3,long:1.75,leg:.34,bone:1.15,girth:.235,tuck:.9,chest:.02,neck:[.42,.85,.72],L:.21,shape:{long:1.25,deep:.88,wide:.82,skull:.84,high:.95,bridge:.035},ear:{at:[.11,.04,.195],rows:tO(.46,.165),turn:.35,tip:[.02,-.12,.08]},tail:[[0,0],[.18,0],[.36,.05],[.53,.13],[.68,.23]],tailR:[.06,.052,.042,.018],paint:TO,bands:lk(3105416,.11),pelt:{...sO(0xd8a872,.3),tip:[1.3,1.2,1.1]},look:{hair:.55},eyes:{iris:3809292,r:.125}}),corgi:ED({tune:{bounce:.05,layers:[yD.shake(.5,1),yD.wriggle(.08),yD.frog]},smile:.32,rests:[.273,.341,.08],h:.37,long:1.46,leg:.36,bone:1.2,girth:.235,coat:.014,tuck:.6,neck:[.37,.95,.85],L:.22,shape:{long:.96,deep:.82,wide:.78,skull:1.06},ear:{at:[.15,.1,.18],rows:eO(.38,.175,.1),turn:.95,tip:[.03,.16,.05],res:.017},tail:[[0,0],[.13,.03],[.26,.09],[.38,.18],[.48,.28]],tailR:[.07,.085,.088,.062,.02],paint:EO,pelt:{...cO(0xf4eee4,0),lock:[.25,150,.04]},more:oO({breech:.03,tail:.01}),fur:aO({ruff:.08,back:.05,breech:.1,belly:.05,tail:.13,brush:!0,cheek:.05,fuzz:.05,many:.7}),eyes:{iris:3808266,r:.12}}),boxer:ED({tune:{wag:1.2,layers:[yD.dance,yD.wriggle(.06)]},smile:.3,fine:.021,rests:[.048,.116],h:.79,long:.98,leg:.51,bone:.88,girth:.18,tuck:1.55,chest:.01,neck:[.31,1.05,.78],L:.32,tilt:-.05,shape:{long:.62,deep:1.2,wide:1.18,skull:.9,high:1.1,bridge:-.035,drop:-.05,square:2.8,flews:.85,brows:.65,dome:2.1},ear:{at:[.14,.1,.2],rows:nO(.05,.26,.11),turn:.7,tip:[.03,.02,.09]},tail:[[0,0],[.1,.05],[.19,.13],[.26,.23],[.3,.33]],tailR:[.034,.028,.022,.012],paint:ek,pelt:sO(mO,.35),bands:lk(1907225,.02,.032,.7),eyes:{iris:3808266,r:.135,round:1.2}}),poodle:ED({tune:{neck:.06,lift:.17,bounce:.05,layers:[yD.stretch(.8,1.7),yD.wonder(.28,7)]},shy:.8,rests:[.04,.102],h:.52,breast:.7,long:.96,leg:.53,bone:.78,girth:.165,neck:[.33,1.12,.72],L:.235,shape:{long:1.2,deep:.78,wide:.74,skull:.9,bridge:.015},ear:{at:[.13,0,.2],rows:tO(.55,.18),turn:.35,tip:[.02,-.12,.08]},tail:[[0,0],[.04,.12],[.07,.24],[.09,.36]],tailR:[.03,.024,.022,.022],swell:.01,lumps:40,more:(e,t)=>[U(`tail3`,[...e.tail[3],0],[.075,.08,.075],{k:.012,tag:`tail`}),t.ell(`head`,[.16,.13,0],[.32,.2,.27],{k:.04,tag:`head`}),t.ell(`head`,[-.02,0,0],[.18,.22,.24],{k:.05,tag:`neck`})],paint:tk,fur:dk,pelt:{card:[15,3,.35,.8],hair:[2,560,.02],lock:[.6,230,.026],wave:.045,relief:[5e-4,.002],deep:[.62,.52,.42],tip:[1.45,1.38,1.25],mark:[0xe8c8a0,.5,[.7,.6,.5]],warm:1,soft:.6},eyes:{iris:3808266,r:.12}}),greyhound:ED({tune:{flex:.48,neckRun:-.55,wag:.7,layers:[yD.stretch(.9,2),yD.stoop(.35)]},gallop:1.3,shy:.7,rests:[.064,.128],h:.92,leg:.54,bone:.6,girth:.122,tuck:2.75,bent:1.15,arch:.034,chest:.012,breast:.45,muscle:.84,neck:[.5,1.02,.5],L:.37,tilt:-.14,shape:{long:1.3,deep:.86,wide:.72,skull:.76,high:.86,bridge:.035,cheeks:.5},ear:{at:[.08,.1,.17],rows:nO(.04,.2,.085),turn:.5,tip:[.02,.04,.05]},tail:[[0,0],[.07,-.13],[.12,-.27],[.18,-.4],[.3,-.48]],tailR:[.03,.022,.017,.01],paint:nk,bands:lk(6954808,.05,.044,.5),pelt:{...sO(0xeceae6,.3),deep:[.6,.6,.62],tip:[1.25,1.25,1.27],warm:.5},look:{hair:.5},eyes:{iris:4860432,r:.095}}),spaniel:ED({tune:{floppy:1.5,wag:1.3,bounce:.045,layers:[yD.shake(.35,1),yD.wriggle(.07)]},rests:[.086,.152],h:.52,long:1.04,leg:.47,bone:.88,girth:.18,coat:.01,neck:[.29,.95,.8],L:.24,shape:{deep:1.05,wide:1,skull:.95,high:1.12,bridge:-.02,square:2.9},ear:{at:[.13,-.03,.253],rows:tO(.62,.2),turn:.35,tip:[.02,-.12,.08]},tail:[[0,0],[.12,.01],[.23,.04],[.33,.08],[.42,.13]],tailR:[.04,.042,.04,.02],paint:rk,freckles:uk(8014386,.12),pelt:cO(0xf0e9de,.03),more:oO({bib:.012,keel:.02,fore:.035,breech:.03,tail:.02}),fur:aO({ruff:.05,breech:.08,belly:.1,fore:.09,tail:.1,ear:.12,fuzz:.03,wave:.8,many:.8}),eyes:{iris:4858888,r:.13}}),russell:ED({tune:{bounce:.055,wag:1.2,layers:[yD.wonder(.3,5)]},rests:[.067,.13],h:.385,breast:.6,long:1.04,leg:.5,bone:.88,girth:.175,tuck:1.1,neck:[.31,1.05,.78],L:.195,shape:{deep:.88,wide:.86,skull:.98,high:.95},ear:{at:[.15,.1,.2],rows:nO(.09,.22,.12),turn:.7,tip:[.03,.04,.08]},tail:[[0,0],[.04,.1],[.07,.2],[.07,.3]],tailR:[.036,.034,.03,.018],paint:ik,bands:lk(0xc08a1c,.28),pelt:sO(0xf2ece2,.6),eyes:{iris:2757640,r:.13}}),oldie:ED({tune:{lift:.075,bounce:.022,neck:-.08,wag:.8,layers:[yD.shake(1,1.5),yD.content(9.5),yD.stoop(.2)]},smile:.2,shy:.3,rests:[.094,.155],h:.62,long:1.08,bone:.86,girth:.175,coat:.02,neck:[.26,.74,.86],L:.29,shape:{long:1.14,deep:1.02,skull:.96},ear:{at:[.13,.08,.19],rows:tO(.36,.18),far:tO(.3,.165),turn:.5,tip:[.02,-.1,.08]},tail:[[0,0],[.12,-.02],[.23,-.08],[.33,-.17],[.44,-.24]],tailR:[.045,.05,.055,.045,.02],paint:ak,pelt:{...cO(0xd8d2c8,.03),hair:[.8,560,.018]},more:oO({bib:.015,keel:.02,fore:.025,breech:.03,tail:.02}),fur:e=>[...aO({ruff:.08,back:.1,breech:.08,belly:.09,fore:.07,tail:.11,cheek:.07,ear:.07,fuzz:.06,wave:.9,many:1.5,broad:.6,mixed:.7,shag:2.6})(e),...fk(e,.075)],eyes:{iris:3809292,r:.115}}),puppy:ED({tune:{bounce:.07,flex:.42,lift:.15,wag:1.4,floppy:1.3,layers:[yD.wriggle(.16),yD.drowsy]},rests:[.178,.231],h:.28,long:.98,leg:.42,bone:1.35,girth:.22,tuck:.3,neck:[.24,1.05,.8],L:.19,shape:{long:.72,deep:.95,skull:1.08,high:1.15,bridge:-.02,dome:2},ear:{at:[.13,.08,.235],rows:nO(.05,.36,.17,.13).map(([e,t,n,r,i])=>[e,t,n*1.5,r,i]),turn:.5,tip:[.02,-.02,.09],res:.018},tail:[[0,0],[.1,.04],[.2,.1],[.29,.18]],tailR:[.06,.055,.045,.02],paint:ok,pelt:{...sO(mO,.6),hair:[.5,640,.013]},fur:aO({fuzz:.05,many:.6}),eyes:{iris:2757640,r:.15,skin:[1.25,-.3,1.3,-.28,.13,.14],round:1.32,slant:-.05}}),dane:ED({tune:{wag:.8,bounce:.03,layers:[yD.stoop(.75),yD.wonder(.2,13)]},shy:.9,rests:[.031,.098],h:1.08,breast:.65,long:.98,leg:.53,bone:.8,girth:.152,tuck:1.6,chest:.01,neck:[.37,1.05,.62],L:.44,shape:{long:1.08,deep:1.2,wide:1.02,skull:.82,high:.95,bridge:.02,square:3.2,flews:.8},ear:{at:[.12,.1,.17],rows:tO(.3,.13),turn:.45,tip:[.02,-.1,.08]},tail:[[0,0],[.07,-.12],[.12,-.25],[.17,-.38],[.26,-.47]],tailR:[.032,.026,.02,.011],paint:ck,bands:lk(5911584,.045,.032,.6),pelt:{...sO(0xe9e6e1,.35),deep:[.6,.6,.62]},eyes:{iris:4860432,r:.09}})},mk=Object.fromEntries(Object.entries(pk).map(([e,t])=>[e,_E(e,t)]));ru(`maui`,n2),ru(`odin`,C2),ru(`birdie`,__),ru(`kona`,mv),ru(`simba`,Cx),ru(`penny`,v8),ru(`elsa`,C6),ru(`biscuit`,o3),ru(`pepper`,c3),ru(`tank`,l3),ru(`tortie`,E9),ru(`wolf`,aC),ru(`alpha`,oC),ru(`cat`,CC),ru(`kingcat`,wC),ru(`broom`,aE),ru(`thrower`,oE),ru(`flashlight`,sE),ru(`catcher`,cE);for(let[e,t]of Object.entries(mk))ru(e,t);let hk=e=>({attributes:[...Object.entries(e.attributes),[`index`,e.index]].map(([e,t])=>[e,t.array,t.itemSize])}),gk=self;gk.onmessage=e=>{for(let t of e.data){let e=au(t),n=hk(e.geometry),r=e.eyes&&hk(e.eyes);gk.postMessage({kind:t,geometry:n,eyes:r},[...n.attributes,...r?.attributes??[]].map(e=>e[1].buffer))}}})();