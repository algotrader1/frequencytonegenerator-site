(function(){function e(t){"@babel/helpers - typeof";return e=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},e(t)}function t(t,n){if(e(t)!=`object`||!t)return t;var r;if(typeof Symbol<`u`&&(r=t[Symbol.toPrimitive])!==void 0){var i=r.call(t,n||`default`);if(e(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(t)}function n(n){var r=t(n,`string`);return e(r)==`symbol`?r:r+``}function r(e,t,r){return(t=n(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var i={focus:195,calm:280,sleep:250,wake:50,recovery:140};function a(e,t,n){let r=r=>{let i=(r+e*6)%6;return n-n*t*Math.max(0,Math.min(i,4-i,1))};return[r(5),r(3),r(1)]}var o=e=>a(i[e]/360,.62,.68),s={calm:{style:0,timeScale:.75,stepT:6,brightness:.95},recovery:{style:1,timeScale:.9,stepT:5.5,brightness:1},wake:{style:2,timeScale:1.5,stepT:4,brightness:1.12},sleep:{style:3,timeScale:.45,stepT:9,brightness:.82},focus:{style:4,timeScale:1,stepT:5.5,brightness:1.05}},c={calm:[[7,3,[0,0,.7,0]],[2,2,[.3,0,0,0]],[8,3,[.3,.5,.4,.5]],[9,4,[.4,.5,0,.5]],[15,5,[.5,0,.1,.4]],[12,4,[0,0,0,.4]],[10,4,[.6,.6,.6,.5]],[6,3,[0,.7,0,.5]],[5,3,[.5,.4,.8,.6]],[11,4,[.3,0,.6,.2]],[4,5,[.5,.2,0,.3]],[13,3,[0,.4,.7,0]]],recovery:[[10,4,[0,.8,.5,0]],[16,5,[.6,.8,.7,.5]],[20,5,[.4,.8,0,.5]],[18,5,[.3,.7,0,.6]],[8,4,[0,.7,0,0]],[22,5,[.5,.8,.35,.5]],[11,4,[.2,.6,.3,.6]],[13,5,[.1,.8,0,.3]],[23,5,[.5,.8,0,.35]],[14,5,[.3,.8,.4,.2]],[9,5,[.2,.8,.5,.3]],[19,4,[.6,.5,0,.5]],[25,6,[.4,.7,.3,.4]]],wake:[[6,2,[.3,0,.5,0]],[24,5,[.7,.6,.3,.5]],[11,4,[.3,.5,0,.7]],[18,5,[.5,.8,.15,.6]],[4,3,[0,.4,0,.4]],[21,5,[.4,0,.8,.5]],[14,4,[.5,.7,.5,.7]],[14,4,[.2,.8,.8,.35]],[16,5,[.5,.8,0,.6]],[8,3,[.2,.6,.8,.4]],[20,4,[.3,.7,.2,.5]],[12,5,[.6,.4,.5,.7]],[10,6,[.7,.2,.6,.3]]],sleep:[[2,2,[.2,0,0,0]],[6,3,[0,0,.4,0]],[3,2,[.4,0,0,0]],[7,3,[0,0,.6,0]],[9,3,[.4,.3,0,.3]],[4,2,[0,0,0,0]],[3,3,[.2,.6,.2,.4]],[5,3,[0,.2,.4,0]],[4,4,[0,.3,0,.2]],[8,2,[.3,0,.5,0]]],focus:[[4,3,[0,.3,0,0]],[14,5,[.5,.5,.8,.5]],[16,5,[.6,0,.16,.5]],[24,5,[.5,0,.8,.4]],[13,5,[.5,.2,.1,.6]],[19,5,[.65,0,.7,.5]],[10,4,[.3,0,.5,0]],[4,4,[.4,.3,.7,.6]],[15,5,[.2,.7,0,.5]],[8,5,[.6,0,.5,.3]],[12,6,[.5,.5,.2,.6]],[20,6,[.4,.3,.6,.5]],[26,5,[.6,.2,.4,.4]]]};function l(e){let t=Math.max(e,20),n=Math.log2(t/30)/Math.log2(600),r=Math.min(22,Math.max(3,Math.round(3+19*n))),i=Math.log2(t/55),a=i-Math.floor(i);return{rings:Math.min(6,Math.max(2,Math.round(2+3.2*n+.9*a))),petals:r}}function u(e,t,n,r){let i=e=>{let t=Math.abs(Math.sin(e*127.1+311.7))*43758.5453;return t-Math.floor(t)},a=c[t],[o,s,l]=a[Math.min(a.length-1,Math.floor(i(e)*a.length))],u=Math.round((n-10)*.6);return{n:Math.max(2,Math.min(26,o+u)),m:Math.max(2,Math.min(6,s+ +(r>=5))),orn:l}}function d(e,t){let n=[...t];for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++)n.push(Math.abs(e[t]-e[r]));let r=n.filter(e=>e>=.3&&e<=45);if(!r.length)return{rate:.2,strength:0};let i=Math.min(...r),a=i;for(;a>5;)a/=2;let o=t.some(e=>Math.abs(e-i)<.001),s=Math.max(0,1-((i-4)/20)**2),c=Math.min(1,2.5/Math.max(a,.5));return{rate:a,strength:Math.max(o?.55:.3,s)*c}}var f=class{constructor(){r(this,`rate`,0),r(this,`strength`,0),r(this,`pending`,0),r(this,`since`,0)}stabilize(e,t,n){return this.rate===0&&(this.rate=e,this.strength=t),Math.abs(e-this.rate)>.05&&(Math.abs(e-this.pending)>.05?(this.pending=e,this.since=n):n-this.since>2.5&&(this.rate=e)),this.strength+=(t-this.strength)*.05,{rate:this.rate,strength:this.strength}}},p=class{constructor(){r(this,`lastStep`,NaN),r(this,`cur`,null),r(this,`old`,null),r(this,`oldMorph`,0),r(this,`tStart`,0)}process(e,t,n,r){if(this.cur||(this.cur=e,this.lastStep=n),n===this.lastStep?((e,t)=>e.every((e,n)=>e===t[n]))(e,this.cur)||(this.old||(this.old=this.cur,this.oldMorph=t,this.tStart=r),this.cur=e):(this.lastStep=n,this.cur=e),this.old){let e=Math.min(1,(r-this.tStart)/.2);if(e>=1)this.old=null;else return{old:this.old,oldMorph:this.oldMorph,w:e}}return{old:e,oldMorph:t,w:1}}},m=()=>({vco:0,chorus:0,delay:0,harmonics:0,lfo:0,filter:0,reverb:0,grain:0,flanger:0,lfoRate01:0,lfoShape01:0,lfoTarget01:0,chorusVoices01:0,delayTime01:0,delayFb:0,filterType01:0,filterRes:0,fifth:0,golden:0,reverbTime01:0,arp:0,wave01:0,vcoWave01:0}),h=[`size`,`time`,`kkmm`,`wg`,`dyn`,`coreBeat`,`beat2`,`wavep`,`prevRec`,`kkmmOld`,`fx1`,`fx2`,`fx3`,`fx4`,`fx5`,`orn`,`colorMid`],g=.25,_=.4,v=.55,y=.5,b=.5,x=class{constructor(e,t=1100){r(this,`canvas`,void 0),r(this,`maxPx`,void 0),r(this,`gl`,void 0),r(this,`u`,{}),r(this,`raf`,0),r(this,`origin`,performance.now()/1e3),r(this,`smoother`,new p),r(this,`hold`,new f),r(this,`kickV`,0),r(this,`color`,void 0),r(this,`colorTarget`,void 0),r(this,`scale`,1),r(this,`frameMs`,16),r(this,`last`,0),r(this,`mode`,`calm`),r(this,`idleFreq`,432),r(this,`getMix`,()=>({freqs:[],binauralBeats:[],fx:m(),density:.2,level:0,masterCutoff:2e4})),r(this,`onReadout`,void 0),r(this,`readoutAt`,0),r(this,`frame`,e=>{this.raf=requestAnimationFrame(this.frame);let t=this.last?Math.min(.1,(e-this.last)/1e3):1/60;this.last=e,this.frameMs+=(t*1e3-this.frameMs)*.05,this.frameMs>24&&this.scale>.45?this.scale*=.94:this.frameMs<14&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.02));let n=this.gl,r=this.resize();n.viewport(0,0,r,r);let i=this.getMix(),a=s[this.mode],o=e/1e3-this.origin,c=1-Math.exp(-t*2.5);this.color=this.color.map((e,t)=>e+(this.colorTarget[t]-e)*c);let f=i.freqs[0]??this.idleFreq,p=l(f),m=Math.floor(o/a.stepT),h=o/a.stepT-m,x=u(m,this.mode,p.petals,p.rings),S=u(m+1,this.mode,p.petals,p.rings),C=u(m-1,this.mode,p.petals,p.rings),w=x.orn.map((e,t)=>e+(S.orn[t]-e)*h),T=this.smoother.process([x.n,x.m,S.n,S.m,C.n,C.m],h,m,o),E=d(i.freqs,i.binauralBeats),D=this.hold.stabilize(E.rate,E.strength,o),O=.27+.06*Math.sin(2*Math.PI*o/13+2.1);this.kickV*=Math.exp(-t*4);let k=(i.level>.01?Math.max(.35,i.level):.42)*a.brightness,A=i.masterCutoff>=19999?0:Math.min(1,Math.max(0,1-Math.log(i.masterCutoff/100)/Math.log(200))),j=i.fx,M=o*a.timeScale,N=(e,t,r,i,a)=>n.uniform4f(this.u[e],t,r,i,a);if(n.uniform2f(this.u.size,r,r),n.uniform1f(this.u.time,M),N(`kkmm`,x.n,x.m,S.n,S.m),N(`wg`,1,h,a.style,j.flanger*v),N(`dyn`,k,this.kickV,0,1),N(`coreBeat`,O,D.rate/a.timeScale,D.strength*y,0),N(`beat2`,A,0,0,0),N(`wavep`,j.wave01,j.vcoWave01,i.density*b,0),N(`prevRec`,C.n,C.m,T.oldMorph,T.w),N(`kkmmOld`,T.old[0],T.old[1],T.old[2],T.old[3]),N(`fx1`,j.vco*v,j.chorus*v,j.delay*v,j.harmonics*_),N(`fx2`,j.lfo,j.filter,j.reverb*v,j.grain*_),N(`fx3`,j.lfoRate01,j.lfoShape01,j.lfoTarget01,j.chorusVoices01),N(`fx4`,j.delayTime01,j.delayFb,j.filterType01,j.filterRes),N(`fx5`,j.fifth*_,j.golden*_,0,j.reverbTime01),N(`orn`,w[0]*g,w[1]*g,w[2]*g,w[3]*g),N(`colorMid`,this.color[0],this.color[1],this.color[2],1),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLE_STRIP,0,4),this.onReadout&&e-this.readoutAt>250){this.readoutAt=e;let t=Math.round(x.n+(S.n-x.n)*h),n=Math.round(x.m+(S.m-x.m)*h);this.onReadout({hz:f,n:t,m:n,beat:i.binauralBeats[0]??0})}}),this.canvas=e,this.maxPx=t;let n=e.getContext(`webgl2`,{premultipliedAlpha:!0,antialias:!1,alpha:!0,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 unavailable`);this.gl=n;let i=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`],[n.FRAGMENT_SHADER,`#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2 size;
uniform float time;
uniform vec4 kkmm;      // recipe A (n, m), recipe B (n, m)
uniform vec4 wg;        // figure weight, morph, style, flanger
uniform vec4 dyn;       // drive, kick, noise, focus
uniform vec4 coreBeat;  // core extent, beat rate (Hz), beat strength, envMod
uniform vec4 beat2;     // master filter veil, -, family A, family B
uniform vec4 wavep;     // waveform 0..1, VCO waveform 0..1, density, twist
uniform vec4 prevRec;   // previous step recipe (n, m), old morph, quick-blend weight
uniform vec4 kkmmOld;   // recipes before a jump
uniform vec4 fx1;       // VCO double, chorus voices, delay echo, harmonics lace
uniform vec4 fx2;       // LFO, filter veil, reverb halo, stroke grain
uniform vec4 fx3;       // LFO rate, LFO shape, LFO target, chorus voices
uniform vec4 fx4;       // delay time, delay feedback, filter type, resonance
uniform vec4 fx5;       // fifth, golden, env sweep, reverb time
uniform vec4 orn;       // striations, spokes, scallop, burst
uniform vec4 colorMid;

float sat(float x) { return clamp(x, 0.0, 1.0); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p, int octaves) {
  float v = 0.0, a = 0.55;
  float c = cos(0.5), s = sin(0.5);
  mat2 rot = mat2(c, s, -s, c);
  for (int i = 0; i < 3; i++) {
    if (i >= octaves) break;
    v += a * valueNoise(p);
    p = rot * p * 2.0 + vec2(11.7, 31.3);
    a *= 0.5;
  }
  return v;
}

float cymCircMode(float r, float th, float n, float m, float pulse, float flow) {
  float k = 3.14159265 * (m + n * 0.5 + 0.25);
  float x = k * r;
  float ramp = smoothstep(0.0, n * 0.9 + 1.0, x);
  float expand = 2.0 * cos(3.0 * log(max(r, 0.02)) - flow);
  return ramp * cos(x - expand - n * 1.5707963 - 0.78539816 - pulse) * cos(n * th);
}

float cymWaveShape(float f, float w01) {
  if (w01 < 0.125) return f;
  if (w01 < 0.375) return 1.27324 * asin(clamp(f * 0.92, -1.0, 1.0));
  if (w01 < 0.625) return 1.15 * tanh(f * 3.5);
  if (w01 < 0.875) return 2.4 * f * exp(-2.6 * f * f);
  return 2.0 * fract(0.8 * f + 0.5) - 1.0;
}

float cymRecipeField(vec2 p, float r, float th, vec3 rec, float pulse, float t,
                     vec4 fxg, vec4 fxg2, float golden, vec2 vd, float flow) {
  float n = rec.x, m = rec.y;
  float dens = sat(vd.y);
  float densW = 0.30 + 1.25 * dens;
  float rc = pow(max(r, 0.0001), 0.85);
  float harm = 0.7 + 1.1 * fxg.w;
  float rcG = rc * (1.0 + 0.272 * golden);
  float phG = 1.0 + 0.618 * golden;
  const float LACE = 0.30;
  float wPartner = (0.34 + 0.10 * sin(t * 0.23 + 0.8)) * (0.45 + 0.9 * dens);
  float wRosette = (0.22 + 0.08 * sin(t * 0.16 + 2.3)) * (0.50 + 0.8 * dens);
  float wWeave   = LACE * (0.18 + 0.08 * sin(t * 0.19 + 4.1)) * harm * densW;
  float c = cymCircMode(rc, th, n, m, pulse + t * 0.55, flow)
          + wPartner * cymCircMode(rc, th, min(n * 2.0, 22.0), m + 1.0, pulse * 0.7 + 1.1 + t * 0.38, flow)
          + wRosette * cymCircMode(rc, th, 0.0, m + 2.0, pulse * 1.3 + t * 0.70, flow) * exp(-r * 1.8)
          + wWeave * cymCircMode(rcG, th, min(n * 2.4, 20.0), m + 1.0, pulse * 0.5 + 2.6 + t * 0.47 * phG, flow);
  if (fxg.x > 0.01) {
    float g = cymCircMode(rc * (1.03 + 0.05 * fxg.x), th, n, m, pulse + 0.6 + t * 0.50, flow);
    c += fxg.x * 0.95 * cymWaveShape(g, vd.x);
  }
  if (fxg.y > 0.01) {
    float dth = 0.038 + 0.014 * sin(t * 1.1);
    c += fxg.y * 0.40 * (cymCircMode(rc, th + dth, n, m, pulse + 0.2 + t * 0.55, flow)
                       + cymCircMode(rc, th - dth, n, m, pulse - 0.2 + t * 0.55, flow));
    float pair2 = smoothstep(0.3, 1.0, fxg2.x);
    if (pair2 > 0.01) {
      c += fxg.y * pair2 * 0.24
         * (cymCircMode(rc, th + dth * 2.2, n, m, pulse + 0.5 + t * 0.55, flow)
          + cymCircMode(rc, th - dth * 2.2, n, m, pulse - 0.5 + t * 0.55, flow));
    }
  }
  if (fxg.z > 0.01) {
    float dist = 1.07 + 0.14 * fxg2.y;
    c += fxg.z * 0.55 * cymCircMode(rc * dist, th, n, m, pulse - 1.3 + t * 0.55, flow);
    if (fxg2.z > 0.05) {
      c += fxg.z * fxg2.z * 0.28 * cymCircMode(rc * (dist + 0.09), th, n, m, pulse - 2.6 + t * 0.55, flow);
    }
  }
  if (fxg2.w > 0.01) {
    c += fxg2.w * 0.50 * cymCircMode(rc * 1.5, th, n, m, pulse * 0.8 + 0.3 + t * 0.50, flow);
  }
  return c;
}

float cymHexField(vec2 p, float m, float pulse, float t) {
  float k = 3.14159265 * (m + 1.5);
  float ph = pulse + t * 0.40;
  float f = cos(k * dot(p, vec2(1.0, 0.0)) - ph)
          + cos(k * dot(p, vec2(-0.5, 0.8660254)) - ph * 0.93)
          + cos(k * dot(p, vec2(-0.5, -0.8660254)) - ph * 1.07);
  return f * 0.55;
}

float cymEyeField(vec2 p, float r, float n, float m, float pulse, float t) {
  float rc = pow(max(r, 0.0001), 0.9);
  float k1 = 3.14159265 * (2.0 * m + 4.0);
  float k2 = k1 * (1.0 + 0.14 * sin(t * 0.05));
  float f = cos(k1 * rc - pulse - t * 0.50) + cos(k2 * rc + pulse * 0.7 - t * 0.43);
  f += 0.25 * cos(n * atan(p.y, p.x)) * cos(k1 * 0.55 * rc - t * 0.30);
  return f * 0.60;
}

float cymField(vec2 p, vec3 recA, vec3 recB, float morph, float pulse, float t,
               vec4 fxg, vec4 fxg2, float golden, vec2 vd, float flow) {
  float r = length(p);
  float th = atan(p.y, p.x);
  float mC = mix(recA.y, recB.y, morph);
  float fA = cymRecipeField(p, r, th, vec3(recA.x, mC, 0.0), pulse, t, fxg, fxg2, golden, vd, flow);
  float fB = cymRecipeField(p, r, th, vec3(recB.x, mC, 0.0), pulse, t, fxg, fxg2, golden, vd, flow);
  if (abs(recA.x - recB.x) > 0.5) {
    float wA = 1.0 - smoothstep(0.35, 0.62, morph);
    float wB = smoothstep(0.38, 0.65, morph);
    float wR = 3.6 * morph * (1.0 - morph);
    float bridge = cymCircMode(pow(max(r, 0.0001), 0.85), th, 0.0, mC + 1.0, pulse + t * 0.60, flow);
    float f = fA * wA + fB * wB + bridge * wR * 0.9;
    return f * inversesqrt(wA * wA + wB * wB + 0.55 * wR * wR + 0.001);
  }
  return mix(fA, fB, morph);
}

float cymStyleField(vec2 p, float style, vec3 recA, vec3 recB, float morph, float pulse, float t,
                    vec4 fxg, vec4 fxg2, float golden, vec2 vd, float flow) {
  float f = cymField(p, recA, recB, morph, pulse, t, fxg, fxg2, golden, vd, flow);
  if (style > 2.5 && style < 3.5) return 0.62 * cymHexField(p, mix(recA.y, recB.y, morph), pulse, t) + 0.48 * f;
  if (style > 3.5 && style < 4.5) return 0.60 * cymEyeField(p, length(p), recA.x, mix(recA.y, recB.y, morph), pulse, t) + 0.52 * f;
  if (style > 4.5) f = sign(f) * pow(sat(abs(f) / 1.5), 0.72) * 1.5;
  return f;
}

float cymQuickBlend(vec2 p, float style, vec3 dA, vec3 dB, float mLoc, vec3 dAo, vec3 dBo, float mLocO,
                    float wQ, float pulse, float t, vec4 fxg, vec4 fxg2, float golden, vec2 vd, float flow) {
  float f = cymStyleField(p, style, dA, dB, mLoc, pulse, t, fxg, fxg2, golden, vd, flow);
  if (wQ >= 0.999) return f;
  float fo = cymStyleField(p, style, dAo, dBo, mLocO, pulse, t, fxg, fxg2, golden, vd, flow);
  return (fo * (1.0 - wQ) + f * wQ) * inversesqrt((1.0 - wQ) * (1.0 - wQ) + wQ * wQ);
}

void main() {
  // Metal-style pixel position (origin top-left), so every vector below
  // (light direction included) means what it means in the app.
  vec2 position = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 c = size * 0.5;
  vec2 uv = (position - c) / (min(size.x, size.y) * 0.5);
  uv /= 0.87;
  float r = length(uv);
  if (r > 1.18) { outColor = vec4(0.0); return; }

  vec3 recA = vec3(kkmm.x, kkmm.y, 0.0);
  vec3 recB = vec3(kkmm.z, kkmm.w, 0.0);
  float morph = sat(wg.y);
  float style = clamp(wg.z, 0.0, 5.0);
  float wave01 = sat(wavep.x);
  vec2 vd = vec2(sat(wavep.y), sat(wavep.z));
  float mVeil = sat(beat2.x);
  vd.y *= 1.0 - 0.92 * mVeil;
  vec4 ornV = orn * (1.0 - 0.90 * mVeil);

  float pulse = 0.0;
  float lfoPh = time * (0.6 + 2.4 * fx3.x);
  float sSin = sin(lfoPh);
  float lshape = fx3.y * 3.0;
  float wob = lshape < 0.5 ? sSin
            : lshape < 1.5 ? 0.63661977 * asin(clamp(sSin, -1.0, 1.0))
            : lshape < 2.5 ? sign(sSin)
            : fract(lfoPh * 0.15915494) * 2.0 - 1.0;
  wob *= fx2.x;
  float tgt = fx3.z * 4.0;
  float lfoVeil = 0.0, lfoBright = 0.0, lfoHalo = 0.0, lfoSway = 0.0;
  if (tgt < 0.5) lfoVeil = wob;
  else if (tgt < 1.5) lfoBright = wob;
  else if (tgt < 2.5) lfoHalo = wob;
  else if (tgt < 3.5) pulse += 0.6 * wob;
  else lfoSway = wob;

  float swell = fbm(vec2(r * 3.2 + time * 0.05, time * 0.035), 2) - 0.5;
  float ripple = fbm(vec2(r * 9.5 - time * 0.14, time * 0.08), 2) - 0.5;
  vec2 flow = vec2(fbm(uv * 1.7 + vec2(time * 0.040, -time * 0.033), 3) - 0.5,
                   fbm(uv * 1.7 + vec2(-time * 0.036, time * 0.044) + 31.7, 3) - 0.5);
  vec2 pw = uv * (1.0 + (0.022 + 0.03 * dyn.y) * swell + 0.010 * ripple + 0.03 * wob)
          + flow * (0.012 + 0.008 * dyn.z) + vec2(0.06 * lfoSway, 0.0);

  const float mDelay = 0.10;
  float mShift = morph - mDelay * r;
  vec3 dA = recA, dB = recB;
  float mLoc = mShift;
  if (mShift < 0.0) { dB = recA; dA = vec3(prevRec.x, prevRec.y, 0.0); mLoc = 1.0 + mShift; }

  float wQ = sat(prevRec.w);
  vec3 dAo = dA, dBo = dB;
  float mLocO = mLoc;
  if (wQ < 0.999) {
    float mShiftO = prevRec.z - mDelay * r;
    dAo = vec3(kkmmOld.x, kkmmOld.y, 0.0);
    dBo = vec3(kkmmOld.z, kkmmOld.w, 0.0);
    mLocO = mShiftO;
    if (mShiftO < 0.0) { dBo = dAo; dAo = vec3(prevRec.x, prevRec.y, 0.0); mLocO = 1.0 + mShiftO; }
  }

  float burstT = time / 17.0;
  float bCyc = floor(burstT);
  float bPh = burstT - bCyc;
  float bAmp = 0.55 + 0.45 * hash21(vec2(bCyc, 7.31));
  float burst = bAmp * smoothstep(0.0, 0.06, bPh) * exp(-4.5 * bPh);
  float outerB = smoothstep(0.45, 0.95, r);
  if (burst > 0.004) pw /= 1.0 + 0.11 * burst * outerB;

  vec2 pf = pw;
  float eps = 2.2 / min(size.x, size.y);
  float zoomFlow = time * 0.55;
  vec4 fxg2 = vec4(fx3.w, fx4.x, fx4.y, fx5.x);
  float f0 = cymWaveShape(cymQuickBlend(pf, style, dA, dB, mLoc, dAo, dBo, mLocO, wQ, pulse, time, fx1, fxg2, fx5.y, vd, zoomFlow), wave01);
  float fxv = cymWaveShape(cymStyleField(pf + vec2(eps, 0.0), style, dA, dB, mLoc, pulse, time, fx1, fxg2, fx5.y, vd, zoomFlow), wave01);
  float fyv = cymWaveShape(cymStyleField(pf + vec2(0.0, eps), style, dA, dB, mLoc, pulse, time, fx1, fxg2, fx5.y, vd, zoomFlow), wave01);
  vec2 grad = vec2(fxv - f0, fyv - f0) / eps;

  float gmag = length(grad);
  float aAmp = abs(f0);
  float mC = mix(dA.y, dB.y, mLoc);
  float kA = 3.14159265 * (mC + dA.x * 0.5 + 0.25);
  float kB = 3.14159265 * (mC + dB.x * 0.5 + 0.25);
  float kEff = mix(kA, kB, mLoc);
  if (wQ < 0.999) {
    float mCo = mix(dAo.y, dBo.y, mLocO);
    float kAo = 3.14159265 * (mCo + dAo.x * 0.5 + 0.25);
    float kBo = 3.14159265 * (mCo + dBo.x * 0.5 + 0.25);
    kEff = mix(mix(kAo, kBo, mLocO), kEff, wQ);
  }
  if (style > 2.5 && style < 3.5) kEff = mix(kEff, 3.14159265 * (mC + 1.5) * 0.90, 0.5);
  else if (style > 3.5 && style < 4.5) kEff = mix(kEff, 3.14159265 * (2.0 * mC + 4.0) * 0.75, 0.6);
  else if (style > 4.5) kEff *= 0.80;
  kEff = max(kEff * (1.0 - 0.55 * mVeil), 3.0);

  float focus = clamp(dyn.w <= 0.0 ? 1.0 : dyn.w, 0.6, 1.0);
  focus = clamp(focus - 0.15 * fx2.y, 0.55, 1.0);
  float cExp = mix(3.6, 4.8, focus) + 0.9 * (1.0 - mVeil);

  float causticG = 0.85, hairG = 0.60, glowG = 0.42, fillG = 0.0, bloomG = 0.20;
  if (style > 0.5 && style < 1.5) { causticG = 0.45; hairG = 1.05; glowG = 0.25; bloomG = 0.14; }
  else if (style > 1.5 && style < 2.5) { causticG = 0.35; hairG = 0.25; glowG = 0.30; fillG = 1.05; bloomG = 0.16; }
  else if (style > 2.5 && style < 3.5) { causticG = 0.45; hairG = 0.30; glowG = 0.60; bloomG = 0.24; }
  else if (style > 3.5 && style < 4.5) { causticG = 1.00; hairG = 0.45; glowG = 0.30; bloomG = 0.18; }
  else if (style > 4.5) { causticG = 0.60; hairG = 0.40; glowG = 0.65; bloomG = 0.26; }

  if (wave01 >= 0.375 && wave01 < 0.625) { fillG += 0.85; hairG *= 0.55; bloomG += 0.06; }
  else if (wave01 >= 0.125 && wave01 < 0.375) { hairG *= 1.45; }
  else if (wave01 >= 0.625 && wave01 < 0.875) { hairG *= 1.9; glowG *= 0.55; causticG *= 0.8; }
  else if (wave01 >= 0.875) { causticG *= 1.25; hairG *= 1.2; }

  float caustic = causticG * pow(sat(gmag / (kEff * 1.25)), cExp);
  float wHair = max(gmag * (0.45 + 0.6 * (1.0 - focus)) * (1.0 + 2.2 * burst * outerB) * eps, 0.005);
  float hair = exp(-0.5 * (f0 / wHair) * (f0 / wHair)) * pow(sat(gmag / (kEff * 0.9)), 1.5);
  float glow = glowG * pow(sat(aAmp * 0.80), 1.5);
  float fill = fillG * smoothstep(0.30, 0.58, aAmp);
  float v = caustic + hairG * hair + glow + fill;

  float bloom = (bloomG + 0.45 * fx2.z * (1.0 + 0.8 * lfoHalo)) * pow(sat(gmag / (kEff * 1.55)), 2.0);
  v += bloom;
  v += burst * outerB * 0.50 * pow(sat(gmag / (kEff * 1.8)), 1.1);
  v *= 1.0 + 0.22 * burst * outerB;

  float filtEff = clamp(fx2.y * (1.0 + 0.5 * lfoVeil) - fx5.z * dyn.y, 0.0, 1.0);
  float ftype = fx4.z * 2.0;
  float mLP = smoothstep(0.35, 0.9, r);
  float mHP = 1.0 - smoothstep(0.15, 0.65, r);
  float veilMask = ftype < 0.5 ? mLP : (ftype < 1.5 ? mHP : max(mLP, mHP) * 0.9);
  v *= 1.0 - 0.42 * filtEff * veilMask;

  if (fx4.w > 0.01) {
    float rCut = 0.30 + 0.62 * (1.0 - fx2.y);
    float dRes = (r - rCut) / 0.035;
    v += fx4.w * 0.45 * exp(-0.5 * dRes * dRes);
  }

  v *= 0.92 + 0.08 * fbm(pw * 6.5 + vec2(time * 0.025, -time * 0.02), 2);

  float thw = atan(pw.y, pw.x);
  if (ornV.x > 0.01) {
    float stri = pow(0.5 + 0.5 * cos(f0 * 14.0), 6.0) * pow(sat(gmag / (kEff * 0.8)), 1.2);
    v += ornV.x * 0.28 * stri;
  }
  if (ornV.y > 0.01) {
    float spk = pow(0.5 + 0.5 * cos(kkmm.x * thw), 12.0) * smoothstep(0.12, 0.40, r) * (1.0 - smoothstep(0.75, 0.95, r));
    v += ornV.y * 0.30 * spk;
  }
  if (ornV.w > 0.01) {
    float bst = pow(abs(cos(kkmm.x * 2.0 * thw)), 10.0) * exp(-r * 5.0);
    v += ornV.w * 0.45 * bst;
  }

  float rw = length(pw);
  float rimR = 0.905 + 0.05 * burst + ornV.z * 0.028 * cos(kkmm.x * thw);
  float dr = (rw - rimR) / 0.040;
  v += 0.32 * exp(-0.5 * dr * dr) * (0.85 + 0.15 * fbm(pw * 5.0 + 13.7, 2));

  if (wg.w > 0.01) v *= 1.0 + wg.w * 0.26 * sin(7.0 * atan(pw.y, pw.x) + time * 2.4 + 9.0 * rw);

  float nucR = clamp(coreBeat.x, 0.15, 0.45);
  v += 1.05 * exp(-r * r * 46.0) + 0.30 * exp(-r * r * (9.5 - 6.0 * nucR));

  if (coreBeat.z > 0.02) {
    float ph = fract(coreBeat.y * time);
    float rHi = ph * 1.12;
    float bw = 0.05 + 0.11 * rHi;
    float dHi = (r - rHi) / bw;
    float band = exp(-0.5 * dHi * dHi) * (1.0 - 0.60 * rHi);
    float aHi = 0.55 * sat(coreBeat.z);
    v *= 1.0 + aHi * band;
    v += 0.06 * aHi * band;
  }

  v += (0.020 + 0.07 * fx2.z) * (1.0 - smoothstep(0.2, 0.98 + 0.16 * fx5.w, r));
  v *= sat(wg.x / 0.35);
  v *= (0.22 + 0.78 * dyn.x) * (1.0 + 0.25 * dyn.y) * (1.0 + 0.18 * lfoBright);
  v *= 1.0 + 0.16 * (4.0 * morph * (1.0 - morph));

  float feather = 1.0 - smoothstep(0.95 + 0.09 * burst, 1.13 + 0.11 * burst, r);
  v *= feather;

  float b = 1.0 - exp(-v * 1.65);
  b = pow(b, 1.15);
  b *= (0.96 - 0.08 * fx2.w) + (0.04 + 0.16 * fx2.w) * hash21(position * 1.7 + floor(time * 24.0));

  vec3 base = colorMid.rgb;
  vec3 col = base * mix(0.22, 1.0, sat(b * 1.25));
  col = mix(col, mix(base, vec3(1.0), 0.30), pow(b, 2.3));

  float hwv = f0 / (wHair * 0.55);
  float lineWhite = exp(-0.5 * hwv * hwv) * pow(sat(gmag / (kEff * 0.9)), 1.5)
                  * (0.4 + 0.6 * smoothstep(0.3, 0.9, r)) * (0.22 + 0.78 * dyn.x) * 0.09;
  vec2 nrm = grad / max(gmag, 0.001);
  float specD = max(0.0, dot(nrm, vec2(-0.6247, 0.7809)));
  float spec = pow(specD, 6.0) * pow(sat(gmag / (kEff * 1.1)), 2.2)
             * (0.75 + 0.35 * fbm(pw * 13.0 + vec2(time * 0.10, -time * 0.07), 2))
             * (0.22 + 0.78 * dyn.x) * feather;
  vec3 glint = vec3(0.42 * spec + lineWhite);
  col = min(col + glint * (1.0 - col), vec3(1.0));

  float a = sat(b * 1.2) * feather;
  outColor = vec4(col * a, a);
}
`]]){let r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)??`shader`);n.attachShader(i,r)}if(n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))throw Error(n.getProgramInfoLog(i)??`link`);n.useProgram(i);let a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);let c=n.getAttribLocation(i,`aPos`);n.enableVertexAttribArray(c),n.vertexAttribPointer(c,2,n.FLOAT,!1,0,0);for(let e of h)this.u[e]=n.getUniformLocation(i,e);this.color=o(this.mode),this.colorTarget=this.color}setMode(e){this.mode=e,this.colorTarget=o(e)}kick(e=1){this.kickV=Math.min(1.5,this.kickV+e)}start(){this.raf||(this.raf=requestAnimationFrame(this.frame))}stop(){cancelAnimationFrame(this.raf),this.raf=0}resize(){let e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.min(e.width,e.height)),n=Math.round(Math.min(t*(window.devicePixelRatio||1),this.maxPx)*this.scale);return(this.canvas.width!==n||this.canvas.height!==n)&&(this.canvas.width=n,this.canvas.height=n),n}snapshot(){return this.canvas.toDataURL(`image/png`)}destroy(){this.stop(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},S=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" role="img"><title>Headphones with a slightly different wave in each ear</title><path d="M32 62V54A28 28 0 0 1 88 54V62" pathLength="1"/><path d="M32 62H32A6 6 0 0 1 38 68V82A6 6 0 0 1 32 88H32A6 6 0 0 1 26 82V68A6 6 0 0 1 32 62Z" pathLength="1"/><path d="M88 62H88A6 6 0 0 1 94 68V82A6 6 0 0 1 88 88H88A6 6 0 0 1 82 82V68A6 6 0 0 1 88 62Z" pathLength="1"/><path d="M6 75C6.7 72.4 7.3 70 8 70C8.7 70 9.3 72.4 10 75C10.7 77.6 11.3 80 12 80C12.7 80 13.3 77.6 14 75C14.7 72.4 15.3 70 16 70C16.7 70 17.3 72.4 18 75C18.7 77.6 19.3 80 20 80C20.7 80 21.3 77.6 22 75" pathLength="1"/><path class="a" d="M114 75C113.5 72.4 113 70 112.4 70C111.8 70 111.3 72.4 110.8 75C110.3 77.6 109.8 80 109.2 80C108.6 80 108.1 77.6 107.6 75C107.1 72.4 106.6 70 106 70C105.4 70 104.9 72.4 104.4 75C103.9 77.6 103.4 80 102.8 80C102.2 80 101.7 77.6 101.2 75C100.7 72.4 100.2 70 99.6 70C99 70 98.5 72.4 98 75" pathLength="1"/></svg>
`,C=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" role="img"><title>A cloud of colored noise with a few drops</title><path d="M38 72L36.6 71.5 35.2 70.9 33.5 71.6 32.6 69.9 30.9 70.2 29.9 69 29.2 67.6 27.5 67.3 27.4 65.5 25.9 64.8 26 63.2 25.5 61.9 24.4 60.7 23.3 59.3 24.8 57.8 24.7 56.4 24.1 54.8 23.8 53.1 25.2 52 26.2 50.8 26 48.9 28.6 49.1 28.4 46.8 30.3 46.8 31.7 46.4 33 45.8 34.2 45 35.4 43.5 37 44.7 38.5 43.8 40 43.8 41.3 44.7 42.9 44.8 45.1 45.6 45.4 44.2 45.5 42.7 45 41 46.1 39.9 47.1 38.7 47.4 37.2 48.6 36.2 49.8 35.3 50.2 33.5 51.6 32.8 53.4 32.9 54.3 31.5 55.8 31.1 57 29.9 58.6 29.8 60.2 30.6 61.6 28.9 63 30.9 64.5 30.4 66.2 29.9 67.2 31.6 68.9 31.4 69.8 32.9 71.7 32.4 73.1 33.1 74 34.4 75.6 35 75.6 36.9 77.2 37.6 77.8 39 78.5 40.3 78.8 41.8 80.1 43 80.6 44.5 79.8 46.1 80.4 47.6 80.4 50 81.2 48.1 82.7 47.9 84.2 46.9 85.8 47.3 87.1 48.7 88.5 48.8 90.2 48.8 90.8 50.7 92.5 50.7 93.1 52.1 93.9 53.3 94.5 54.5 96.6 55.1 95.8 56.9 96.3 58.2 96.8 59.6 97.8 61.2 95.8 62.4 96.2 63.9 95.8 65.4 95.7 67.1 94.6 68.3 93.6 69.5 91.7 69.4 90.6 70.4 89.2 70.9 88.1 72.5 86.6 72.9 85 71.2 83.5 71.3 82.1 71.4 80.6 71.4 79.1 72 77.7 72.2 76.2 71.5 74.7 70.9 73.2 71.8 71.8 71.7 70.3 72.1 68.8 73 67.4 72.4 65.9 72 64.4 72.3 63 72.4 61.5 71 60 72.9 58.6 72.6 57.1 72.8 55.6 72.7 54.2 71.8 52.7 71.8 51.2 71.1 49.8 72.3 48.3 71 46.8 71 45.3 71.4 43.9 71.3 42.4 71.6 40.9 71 39.5 70.9 38 72" pathLength="1"/><path d="M44 82L41 90" pathLength="1"/><path class="a" d="M61 82L58 90" pathLength="1"/><path d="M78 82L75 90" pathLength="1"/></svg>
`,w=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" role="img"><title>A rotary knob driving a slow wobble</title><path d="M77 46A17 17 0 1 1 43 46A17 17 0 1 1 77 46Z" pathLength="1"/><path d="M41.6 64.4A26 26 0 1 1 78.4 64.4" pathLength="1"/><path d="M41.6 64.4L38.8 67.2" pathLength="1"/><path d="M78.4 64.4L81.2 67.2" pathLength="1"/><path d="M26 96C29.7 91.9 33.2 88 37.3 88C41.4 88 45 91.9 48.7 96C52.4 100.1 55.9 104 60 104C64.1 104 67.6 100.1 71.3 96C75 91.9 78.6 88 82.7 88C86.8 88 90.3 91.9 94 96" pathLength="1"/><path class="a" d="M62.6 42.9L68.7 35.7" pathLength="1"/></svg>
`;function T(e,t){let n=[];for(let r=0;r<=120;r++){let i=12+96*r/120,a=60-t*Math.sin(2*Math.PI*e*r/120);n.push(`${r?`L`:`M`}${i.toFixed(1)} ${a.toFixed(1)}`)}let r=12+96/(4*e);return`<svg viewBox="0 0 120 120"><path d="${n.join(``)}"/><path class="a" d="M${r-1.6} ${60-t-7}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z"/></svg>`}var E=[{kind:`tone`,title:`528 Hz`,sub:`Solfeggio Mi`,art:T(3,20),freq:528,fx:{harmonics:.6,golden:.4}},{kind:`tone`,title:`432 Hz`,sub:`Natural Tuning`,art:T(2,26),freq:432,fx:{fifth:.6,chorus:.5}},{kind:`binaural`,title:`Binaural beat`,sub:`2.5 Hz`,art:S,fx:{lfo:1,lfoRate01:.45,lfoTarget01:.75}},{kind:`noise`,title:`Brown Noise`,sub:`Colored noise`,art:C,fx:{grain:1,reverb:1,reverbTime01:.8,filter:.6}},{kind:`fx`,title:`Flanger + LFO`,sub:`Effects`,art:w,fx:{flanger:1}}];function D(e){let t=[...e.matchAll(/<path([^>]*?)\/?>/g)].map(e=>({d:/\sd="([^"]+)"/.exec(e[1])[1],accent:/class="a"/.test(e[1]),closed:/Z\s*"/.test(e[1])}));return`<svg class="cut-art" viewBox="-6 -6 132 132" aria-hidden="true"><g class="paper" filter="url(#fg-cut)">${t.map(e=>`<path d="${e.d}"${e.closed?` class="f"`:``}/>`).join(``)}</g><g class="ink">${t.map(e=>`<path d="${e.d}"${e.accent?` class="a"`:``}/>`).join(``)}</g></svg>`}var O=E.length,k=1.9,A=.7,j=.8*A,M=3,N=.45,P=.75,F=e=>e*k,I=e=>F(e)+j,L=I(O-1)+M,R=e=>L+(O-1-e)*N,z=R(0)+P+.5,B=I(0)+.05,V=[[61,4,-6],[75,30,5],[66,57,-4],[23,4,6],[41,73,-5]],H=[[63,4,-6],[71,30,5],[65,57,-4],[3,6,6],[39,72,-5]],U=class e{constructor(){r(this,`ctx`,void 0),r(this,`out`,void 0),r(this,`tones`,void 0),r(this,`beds`,void 0),r(this,`sfx`,void 0),r(this,`wet`,void 0),r(this,`trem`,void 0),r(this,`noise`,void 0),r(this,`brown`,void 0),r(this,`voices`,new Map),r(this,`active`,!1);let t=window.AudioContext||window.webkitAudioContext,n=this.ctx=new t;this.out=n.createGain(),this.out.gain.value=0,this.out.connect(n.destination),this.tones=n.createGain(),this.tones.connect(this.out),this.beds=n.createGain(),this.beds.connect(this.out),this.sfx=n.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.out),this.noise=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.brown=e.brownBuffer(n);let a=n.createDelay(.02),o=n.createGain(),s=n.createOscillator(),c=n.createGain();a.delayTime.value=.004,o.gain.value=.5,s.frequency.value=.22,c.gain.value=.0032,s.connect(c).connect(a.delayTime),s.start(),this.wet=n.createGain(),this.wet.gain.value=0,this.tones.connect(a),a.connect(o).connect(a),a.connect(this.wet).connect(this.out);let l=n.createOscillator();this.trem=n.createGain(),this.trem.gain.value=0,l.frequency.value=.8,l.connect(this.trem).connect(this.tones.gain),l.start();let u=n.createBufferSource(),d=n.createBiquadFilter(),f=n.createGain();u.buffer=this.brown,u.loop=!0,d.type=`lowpass`,d.frequency.value=500,f.gain.value=.035,u.connect(d).connect(f).connect(this.out),u.start()}static brownBuffer(e){let t=e.sampleRate*6,n=Math.round(e.sampleRate/10),r=new Float32Array(t+n),i=0;for(let e=0;e<r.length;e++)i=(i+.02*(Math.random()*2-1))/1.02,r[e]=i*3.5;let a=e.createBuffer(1,t,e.sampleRate),o=a.getChannelData(0);for(let e=0;e<t;e++)o[e]=e<n?r[e]*(e/n)+r[t+e]*(1-e/n):r[e];return a}get lat(){let e=this.ctx;return Math.min(.15,(e.outputLatency||0)+(e.baseLatency||0))}async on(){this.active=!0,await this.ctx.resume();let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(.8,e,.12)}off(){this.active=!1;let e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(0,e,.06),setTimeout(()=>{this.active||this.ctx.suspend()},400)}layer(e){let t=this.ctx,n=t.currentTime,r=t.createGain();r.gain.value=0,r.connect(this.tones);let i=[],a=.09;if(e.kind===`tone`){let n=t.createOscillator();n.frequency.value=e.freq,n.connect(r),i.push(n)}else if(e.kind===`binaural`){for(let[e,n]of[[200,-1],[202.5,1]]){let a=t.createOscillator(),o=t.createStereoPanner();a.frequency.value=e,o.pan.value=n,a.connect(o).connect(r),i.push(a)}a=.08}else if(e.kind===`noise`){let e=t.createBufferSource(),n=t.createBiquadFilter();e.buffer=this.brown,e.loop=!0,n.type=`lowpass`,n.frequency.value=2e3,r.disconnect(),r.connect(this.beds),e.connect(n).connect(r),i.push(e),a=.3}else return this.wet.gain.setTargetAtTime(.75,n,.2),this.trem.gain.setTargetAtTime(.22,n,.2),()=>{let e=t.currentTime;this.wet.gain.setTargetAtTime(0,e,.1),this.trem.gain.setTargetAtTime(0,e,.1)};return r.gain.setTargetAtTime(a,n,.08),i.forEach(e=>e.start()),()=>{let e=t.currentTime;r.gain.cancelScheduledValues(e),r.gain.setTargetAtTime(0,e,.08),i.forEach(t=>t.stop(e+.5))}}sync(e){for(let[t,n]of this.voices)e.has(t)||(n(),this.voices.delete(t));for(let t of e)this.voices.has(t)||this.voices.set(t,this.layer(E[t]))}grain(e,t,n,r,i,a=`bandpass`){let o=this.ctx,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();s.buffer=this.noise,c.type=a,c.frequency.value=n,c.Q.value=r,l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(i,e+.0015),l.gain.exponentialRampToValueAtTime(5e-4,e+t),s.connect(c).connect(l).connect(this.sfx),s.start(e,Math.random()*1.5),s.stop(e+t+.02)}crackle(e,t,n,r,i,a,o){for(let s=e;s<t;){let c=(s-e)/(t-e);this.grain(s,.003+Math.random()*.007,(i+(a-i)*c)*(.7+.6*Math.random()),1+Math.random()*2.5,o*(.25+.75*Math.random())),s+=(.3+1.4*Math.random())/(n+(r-n)*c)}}hiss(e,t,n,r){let i=this.ctx,a=i.createBufferSource(),o=i.createBiquadFilter(),s=i.createGain();a.buffer=this.noise,o.type=`bandpass`,o.frequency.value=n,o.Q.value=.6,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+t*.6),s.gain.linearRampToValueAtTime(0,e+t),a.connect(o).connect(s).connect(this.sfx),a.start(e,Math.random()),a.stop(e+t+.02)}flap(e,t=1){let n=()=>.92+.16*Math.random();this.grain(e,.04*n(),1100*n(),.8,.55*t),this.grain(e,.07*n(),260*n(),.9,.6*t,`lowpass`),this.grain(e+.004,.025,3600*n(),1.2,.18*t)}slide(e){let t=this.ctx.currentTime+.01,n=Math.max(t+.05,t+e-this.lat);this.hiss(t,n-t,2600+1600*Math.random(),.045),this.crackle(t,n,20,60,2200,4200,.09),this.flap(n)}peel(e){let t=this.ctx.currentTime+.01,n=this.lat,r=Math.max(t,t+.18*e-n),i=Math.max(r+.05,t+.62*e-n);this.crackle(r,i,70,170,1700,4300,.14),this.flap(i,.5),this.hiss(i,.3,3e3,.04)}};function W(e,t,n){let r=n*9301+49297,i=()=>(r=(r*9301+49297)%233280)/233280,a=[],o=(e,t,n,r,o,s)=>{let c=Math.hypot(n-e,r-t),l=Math.max(3,Math.round(c/9));for(let c=0;c<l;c++){let u=c/l,d=i()*4;a.push(`${(e+(n-e)*u+o*d).toFixed(1)}px ${(t+(r-t)*u+s*d).toFixed(1)}px`)}};return o(0,0,e,0,0,1),o(e,0,e,t,-1,0),o(e,t,0,t,0,-1),o(0,t,0,0,1,0),`polygon(${a.join(`,`)})`}function G(){let e=document.querySelector(`.hero-dish`);if(!e||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=document.createElement(`canvas`);t.className=`hero-live`,t.setAttribute(`aria-hidden`,`true`),e.appendChild(t);let n=matchMedia(`(max-width: 899px)`),r;try{r=new x(t,n.matches?1100:1600)}catch{t.remove();return}r.setMode(`calm`);let i=document.createElement(`div`);i.className=`hero-cuts`,i.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="fg-cut" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`,e.appendChild(i);let a=E.map((e,t)=>{let n=document.createElement(`div`);n.className=`piece`,n.setAttribute(`aria-hidden`,`true`);let r=`${D(e.art)}<div class="tag t${t}"><b>${e.title}</b><span>${e.sub}</span></div>`;return n.innerHTML=`<div class="flip"><div class="face front">${r}</div><div class="face back">${r}</div></div>`,i.appendChild(n),{wrap:n,flip:n.firstElementChild}}),o=n.matches?H:V,s=()=>{o=n.matches?H:V,a.forEach(({wrap:e},t)=>{e.style.left=o[t][0]+`%`,e.style.top=o[t][1]+`%`}),i.querySelectorAll(`.tag`).forEach((e,t)=>{e.style.clipPath=W(e.offsetWidth,e.offsetHeight,t+3)})};s(),addEventListener(`resize`,s);let c=()=>i.clientWidth/100,l=(e,t,n)=>`drop-shadow(${(e*c()).toFixed(1)}px ${(t*c()).toFixed(1)}px 0 rgba(0,0,0,${n}))`,u=e=>o[e][2],d=e=>{let t=i.getBoundingClientRect();return Math.round(innerWidth-(t.left+o[e][0]/100*t.width)+.04*innerWidth)},f=e=>{a[e].wrap.getAnimations().forEach(e=>e.cancel()),a[e].flip.getAnimations().forEach(e=>e.cancel()),a[e].wrap.style.visibility=`visible`},p=e=>{f(e),a[e].wrap.animate([{transform:`rotate(${u(e)}deg)`,filter:l(.5,.7,.6)}],{duration:1,fill:`forwards`})},h=e=>{f(e);let t=d(e),n=u(e),r=l(1.6,2.4,.4),i=l(.5,.7,.6);a[e].wrap.animate([{transform:`translate(${t}px,${-1.6*c()}px) rotate(${n+12}deg) scale(1.05)`,filter:r},{transform:`translate(${.42*t}px,${-1.1*c()}px) rotate(${n+6}deg) scale(1.05)`,filter:r,offset:.3},{transform:`translate(${.14*t}px,${-.7*c()}px) rotate(${n+2}deg) scale(1.05)`,filter:r,offset:.55},{transform:`translate(${.03*t}px,${-.3*c()}px) rotate(${n+.5}deg) scale(1.04)`,filter:r,offset:.72},{transform:`translate(0px,0px) rotate(${n}deg) scale(1)`,filter:i,offset:.8},{transform:`translate(0px,${.15*c()}px) rotate(${n}deg) scale(1.025,.97)`,filter:l(.3,.4,.7),offset:.88},{transform:`translate(0px,0px) rotate(${n}deg) scale(1)`,filter:i}],{duration:A*1e3,easing:`steps(10, end)`,fill:`forwards`})},g=e=>{let t=d(e),n=u(e),r=l(1.6,2.4,.4),i={duration:P*1e3,easing:`steps(11, end)`,fill:`forwards`};a[e].flip.animate([{transform:`perspective(700px) rotateX(0deg)`},{transform:`perspective(700px) rotateX(0deg)`,offset:.18},{transform:`perspective(700px) rotateX(-75deg)`,offset:.42},{transform:`perspective(700px) rotateX(-180deg)`,offset:.62},{transform:`perspective(700px) rotateX(-180deg)`}],i),a[e].wrap.animate([{transform:`rotate(${n}deg)`,filter:l(.5,.7,.6)},{transform:`translate(${-.3*c()}px,${-1*c()}px) rotate(${n-3}deg) scale(1.04)`,filter:r,offset:.18},{transform:`translate(${.04*t}px,${-1*c()}px) rotate(${n-6}deg) scale(1.08)`,filter:r,offset:.62},{transform:`translate(${t}px,${1.5*c()}px) rotate(${n+8}deg) scale(1.08)`,filter:r}],i)},_=null,v=document.createElement(`button`);v.type=`button`,v.className=`hero-sound`,v.setAttribute(`aria-label`,`Sound`),v.setAttribute(`aria-pressed`,`false`),v.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg><span aria-hidden="true">Listen</span>`,i.appendChild(v);let y=B,b=0,S=-1,C=a.map(()=>!1),w=new Set,T=m(),k=528,M=!0,N=0,L=!1,G=1;r.getMix=()=>{let e=performance.now()/1e3;y+=b?Math.min(.1,e-b):0,b=e;let n=Math.floor(y/z),i=y-n*z;n!==S&&(S=n,w.clear());let a=(e,t)=>{w.has(e)||(w.add(e),t())};E.forEach((e,t)=>{i>=F(t)&&i<R(t)&&a(`slide`+t,()=>{M&&i>=I(t)?p(t):(h(t),_?.active&&_.slide(j-Math.max(0,i-F(t))))}),i>=I(t)&&i<R(t)&&!C[t]&&a(`on`+t,()=>{C[t]=!0,e.freq&&(k=e.freq),M||r.kick(1)}),i>=R(t)&&C[t]&&a(`peel`+t,()=>{C[t]=!1,g(t),_?.active&&_.peel(P)})});let o=new Set(C.flatMap((e,t)=>e?[t]:[]));_?.active&&_.sync(o);let s=m();o.forEach(e=>{for(let[t,n]of Object.entries(E[e].fx))s[t]=Math.max(n,s[t])});for(let e of Object.keys(T))T[e]=M?s[e]:T[e]+(s[e]-T[e])*.12;M=!1;let c=o.size;if(c===O)for(let e of[.8,1.6,2.4])i>=I(O-1)+e&&a(`pulse`+e,()=>r.kick(.55));let l=E.flatMap((e,t)=>o.has(t)&&e.freq?[e.freq]:[]).sort((e,t)=>e===k?-1:+(t===k)),u=l.length?l:[k];return o.has(2)&&u.push(200),G+=((c?1:.22)-G)*.07,L&&(t.style.opacity=G.toFixed(3)),N*=.96,{freqs:u,binauralBeats:o.has(2)?[2.5]:[],fx:T,density:c/O,level:Math.min(1,.45+.085*c+N),masterCutoff:2e4}};let K=0,q=0;t.addEventListener(`pointermove`,e=>{let t=Math.hypot(e.clientX-K,e.clientY-q);K=e.clientX,q=e.clientY,t>2&&(r.kick(Math.min(.12,t/600)),N=Math.min(.1,N+t/4e3))});let J=()=>{L||(L=!0,e.classList.add(`is-live`))},Y=!1,X=!1,Z=t=>{t!==Y&&(Y=t,b=0,e.classList.toggle(`is-paused`,!t),t?(r.start(),requestAnimationFrame(()=>requestAnimationFrame(J)),X&&_?.on()):(r.stop(),_?.active&&_.off()))};v.addEventListener(`click`,()=>{X=!X,X?(_??(_=new U),_.on()):_?.off(),v.setAttribute(`aria-pressed`,String(X)),v.querySelector(`span`).textContent=X?`Sound on`:`Listen`});let Q=!0;new IntersectionObserver(([e])=>{Q=e.isIntersecting,Z(Q&&!document.hidden)}).observe(e),document.addEventListener(`visibilitychange`,()=>Z(Q&&!document.hidden)),Z(!document.hidden)}function K(){let e=document.querySelectorAll(`svg.illus`);if(!e.length||matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return;e.forEach(e=>e.querySelectorAll(`path`).forEach((e,t)=>e.style.setProperty(`--i`,String(t)))),document.documentElement.classList.add(`js-illus`);let t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`on`),t.unobserve(e.target))}),{rootMargin:`0px 0px -4% 0px`,threshold:.2});e.forEach(e=>t.observe(e))}function q(){K(),G()}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,q):q()})();