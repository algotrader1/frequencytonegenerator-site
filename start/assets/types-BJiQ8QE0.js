import{A as e,B as t,D as n,F as r,G as i,H as a,I as o,J as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,U as g,V as _,W as v,a as ee,b as te,g as y,h as b,j as x,l as S,o as C,p as w,q as ne,t as T,v as E,w as D,x as O,y as re,z as k}from"./AppStoreBadge-CbBO4STm.js";var A=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,j=`#version 300 es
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
`,M={focus:195,calm:280,sleep:250,wake:50,recovery:140};function N(e,t,n){let r=r=>{let i=(r+e*6)%6;return n-n*t*Math.max(0,Math.min(i,4-i,1))};return[r(5),r(3),r(1)]}var P=e=>N(M[e]/360,.62,.68),F=e=>{let[t,n,r]=N(M[e]/360,.55,.95);return`rgb(${Math.round(t*255)} ${Math.round(n*255)} ${Math.round(r*255)})`},I={calm:{style:0,timeScale:.75,stepT:6,brightness:.95},recovery:{style:1,timeScale:.9,stepT:5.5,brightness:1},wake:{style:2,timeScale:1.5,stepT:4,brightness:1.12},sleep:{style:3,timeScale:.45,stepT:9,brightness:.82},focus:{style:4,timeScale:1,stepT:5.5,brightness:1.05}},L={calm:[[7,3,[0,0,.7,0]],[2,2,[.3,0,0,0]],[8,3,[.3,.5,.4,.5]],[9,4,[.4,.5,0,.5]],[15,5,[.5,0,.1,.4]],[12,4,[0,0,0,.4]],[10,4,[.6,.6,.6,.5]],[6,3,[0,.7,0,.5]],[5,3,[.5,.4,.8,.6]],[11,4,[.3,0,.6,.2]],[4,5,[.5,.2,0,.3]],[13,3,[0,.4,.7,0]]],recovery:[[10,4,[0,.8,.5,0]],[16,5,[.6,.8,.7,.5]],[20,5,[.4,.8,0,.5]],[18,5,[.3,.7,0,.6]],[8,4,[0,.7,0,0]],[22,5,[.5,.8,.35,.5]],[11,4,[.2,.6,.3,.6]],[13,5,[.1,.8,0,.3]],[23,5,[.5,.8,0,.35]],[14,5,[.3,.8,.4,.2]],[9,5,[.2,.8,.5,.3]],[19,4,[.6,.5,0,.5]],[25,6,[.4,.7,.3,.4]]],wake:[[6,2,[.3,0,.5,0]],[24,5,[.7,.6,.3,.5]],[11,4,[.3,.5,0,.7]],[18,5,[.5,.8,.15,.6]],[4,3,[0,.4,0,.4]],[21,5,[.4,0,.8,.5]],[14,4,[.5,.7,.5,.7]],[14,4,[.2,.8,.8,.35]],[16,5,[.5,.8,0,.6]],[8,3,[.2,.6,.8,.4]],[20,4,[.3,.7,.2,.5]],[12,5,[.6,.4,.5,.7]],[10,6,[.7,.2,.6,.3]]],sleep:[[2,2,[.2,0,0,0]],[6,3,[0,0,.4,0]],[3,2,[.4,0,0,0]],[7,3,[0,0,.6,0]],[9,3,[.4,.3,0,.3]],[4,2,[0,0,0,0]],[3,3,[.2,.6,.2,.4]],[5,3,[0,.2,.4,0]],[4,4,[0,.3,0,.2]],[8,2,[.3,0,.5,0]]],focus:[[4,3,[0,.3,0,0]],[14,5,[.5,.5,.8,.5]],[16,5,[.6,0,.16,.5]],[24,5,[.5,0,.8,.4]],[13,5,[.5,.2,.1,.6]],[19,5,[.65,0,.7,.5]],[10,4,[.3,0,.5,0]],[4,4,[.4,.3,.7,.6]],[15,5,[.2,.7,0,.5]],[8,5,[.6,0,.5,.3]],[12,6,[.5,.5,.2,.6]],[20,6,[.4,.3,.6,.5]],[26,5,[.6,.2,.4,.4]]]};function R(e){let t=Math.max(e,20),n=Math.log2(t/30)/Math.log2(600),r=Math.min(22,Math.max(3,Math.round(3+19*n))),i=Math.log2(t/55),a=i-Math.floor(i);return{rings:Math.min(6,Math.max(2,Math.round(2+3.2*n+.9*a))),petals:r}}function z(e,t,n,r){let i=e=>{let t=Math.abs(Math.sin(e*127.1+311.7))*43758.5453;return t-Math.floor(t)},a=L[t],[o,s,c]=a[Math.min(a.length-1,Math.floor(i(e)*a.length))],l=Math.round((n-10)*.6);return{n:Math.max(2,Math.min(26,o+l)),m:Math.max(2,Math.min(6,s+ +(r>=5))),orn:c}}function ie(e,t){let n=[...t];for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++)n.push(Math.abs(e[t]-e[r]));let r=n.filter(e=>e>=.3&&e<=45);if(!r.length)return{rate:.2,strength:0};let i=Math.min(...r),a=i;for(;a>5;)a/=2;let o=t.some(e=>Math.abs(e-i)<.001),s=Math.max(0,1-((i-4)/20)**2),c=Math.min(1,2.5/Math.max(a,.5));return{rate:a,strength:Math.max(o?.55:.3,s)*c}}var ae=class{rate=0;strength=0;pending=0;since=0;stabilize(e,t,n){return this.rate===0&&(this.rate=e,this.strength=t),Math.abs(e-this.rate)>.05&&(Math.abs(e-this.pending)>.05?(this.pending=e,this.since=n):n-this.since>2.5&&(this.rate=e)),this.strength+=(t-this.strength)*.05,{rate:this.rate,strength:this.strength}}},oe=class{lastStep=NaN;cur=null;old=null;oldMorph=0;tStart=0;process(e,t,n,r){if(this.cur||(this.cur=e,this.lastStep=n),n===this.lastStep?((e,t)=>e.every((e,n)=>e===t[n]))(e,this.cur)||(this.old||(this.old=this.cur,this.oldMorph=t,this.tStart=r),this.cur=e):(this.lastStep=n,this.cur=e),this.old){let e=Math.min(1,(r-this.tStart)/.2);if(e>=1)this.old=null;else return{old:this.old,oldMorph:this.oldMorph,w:e}}return{old:e,oldMorph:t,w:1}}},se=()=>({vco:0,chorus:0,delay:0,harmonics:0,lfo:0,filter:0,reverb:0,grain:0,flanger:0,lfoRate01:0,lfoShape01:0,lfoTarget01:0,chorusVoices01:0,delayTime01:0,delayFb:0,filterType01:0,filterRes:0,fifth:0,golden:0,reverbTime01:0,arp:0,wave01:0,vcoWave01:0}),B=[`size`,`time`,`kkmm`,`wg`,`dyn`,`coreBeat`,`beat2`,`wavep`,`prevRec`,`kkmmOld`,`fx1`,`fx2`,`fx3`,`fx4`,`fx5`,`orn`,`colorMid`],V=.25,H=.4,U=.55,ce=.5,le=.5,ue=class{canvas;maxPx;gl;u={};raf=0;origin=performance.now()/1e3;smoother=new oe;hold=new ae;kickV=0;color;colorTarget;scale=1;frameMs=16;last=0;mode=`calm`;idleFreq=432;getMix=()=>({freqs:[],binauralBeats:[],fx:se(),density:.2,level:0,masterCutoff:2e4});onReadout;readoutAt=0;constructor(e,t=1100){this.canvas=e,this.maxPx=t;let n=e.getContext(`webgl2`,{premultipliedAlpha:!0,antialias:!1,alpha:!0,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 unavailable`);this.gl=n;let r=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,A],[n.FRAGMENT_SHADER,j]]){let i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i)??`shader`);n.attachShader(r,i)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(n.getProgramInfoLog(r)??`link`);n.useProgram(r);let i=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);let a=n.getAttribLocation(r,`aPos`);n.enableVertexAttribArray(a),n.vertexAttribPointer(a,2,n.FLOAT,!1,0,0);for(let e of B)this.u[e]=n.getUniformLocation(r,e);this.color=P(this.mode),this.colorTarget=this.color}setMode(e){this.mode=e,this.colorTarget=P(e)}kick(e=1){this.kickV=Math.min(1.5,this.kickV+e)}start(){this.raf||=requestAnimationFrame(this.frame)}stop(){cancelAnimationFrame(this.raf),this.raf=0}resize(){let e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.min(e.width,e.height)),n=Math.round(Math.min(t*(window.devicePixelRatio||1),this.maxPx)*this.scale);return(this.canvas.width!==n||this.canvas.height!==n)&&(this.canvas.width=n,this.canvas.height=n),n}frame=e=>{this.raf=requestAnimationFrame(this.frame);let t=this.last?Math.min(.1,(e-this.last)/1e3):1/60;this.last=e,this.frameMs+=(t*1e3-this.frameMs)*.05,this.frameMs>24&&this.scale>.45?this.scale*=.94:this.frameMs<14&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.02));let n=this.gl,r=this.resize();n.viewport(0,0,r,r);let i=this.getMix(),a=I[this.mode],o=e/1e3-this.origin,s=1-Math.exp(-t*2.5);this.color=this.color.map((e,t)=>e+(this.colorTarget[t]-e)*s);let c=i.freqs[0]??this.idleFreq,l=R(c),u=Math.floor(o/a.stepT),d=o/a.stepT-u,f=z(u,this.mode,l.petals,l.rings),p=z(u+1,this.mode,l.petals,l.rings),m=z(u-1,this.mode,l.petals,l.rings),h=f.orn.map((e,t)=>e+(p.orn[t]-e)*d),g=this.smoother.process([f.n,f.m,p.n,p.m,m.n,m.m],d,u,o),_=ie(i.freqs,i.binauralBeats),v=this.hold.stabilize(_.rate,_.strength,o),ee=.27+.06*Math.sin(2*Math.PI*o/13+2.1);this.kickV*=Math.exp(-t*4);let te=(i.level>.01?Math.max(.35,i.level):.42)*a.brightness,y=i.masterCutoff>=19999?0:Math.min(1,Math.max(0,1-Math.log(i.masterCutoff/100)/Math.log(200))),b=i.fx,x=o*a.timeScale,S=(e,t,r,i,a)=>n.uniform4f(this.u[e],t,r,i,a);if(n.uniform2f(this.u.size,r,r),n.uniform1f(this.u.time,x),S(`kkmm`,f.n,f.m,p.n,p.m),S(`wg`,1,d,a.style,b.flanger*U),S(`dyn`,te,this.kickV,0,1),S(`coreBeat`,ee,v.rate/a.timeScale,v.strength*ce,0),S(`beat2`,y,0,0,0),S(`wavep`,b.wave01,b.vcoWave01,i.density*le,0),S(`prevRec`,m.n,m.m,g.oldMorph,g.w),S(`kkmmOld`,g.old[0],g.old[1],g.old[2],g.old[3]),S(`fx1`,b.vco*U,b.chorus*U,b.delay*U,b.harmonics*H),S(`fx2`,b.lfo,b.filter,b.reverb*U,b.grain*H),S(`fx3`,b.lfoRate01,b.lfoShape01,b.lfoTarget01,b.chorusVoices01),S(`fx4`,b.delayTime01,b.delayFb,b.filterType01,b.filterRes),S(`fx5`,b.fifth*H,b.golden*H,0,b.reverbTime01),S(`orn`,h[0]*V,h[1]*V,h[2]*V,h[3]*V),S(`colorMid`,this.color[0],this.color[1],this.color[2],1),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLE_STRIP,0,4),this.onReadout&&e-this.readoutAt>250){this.readoutAt=e;let t=Math.round(f.n+(p.n-f.n)*d),n=Math.round(f.m+(p.m-f.m)*d);this.onReadout({hz:c,n:t,m:n,beat:i.binauralBeats[0]??0})}};snapshot(){return this.canvas.toDataURL(`image/png`)}destroy(){this.stop(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}},W={vcoMorph:0,vcoAmplitude:.5,vcoShapeMod:0,harmonicsCount:3,harmonicsGains:[.8,.6,.4,.3,.2,.15,.1,.08],harmonicsSeries:`integer`,perfectFifthGain:.5,filterType:`Low Pass`,filterCutoff:1e3,filterResonance:0,lfoTarget:`Filter`,lfoWaveform:`Sine`,lfoRate:2,lfoDepth:.5,reverbType:`Room`,reverbMix:.3,reverbTime:2,delayTime:.3,delayFeedback:.3,delayMix:.3,chorusRate:1.5,chorusDepth:.5,chorusMix:.5,chorusVoices:3,flangerRate:.4,flangerDepth:.6,flangerFeedback:.6,flangerMix:.5,arpBPM:120,arpSteps:4,arpRange:4,arpPattern:`Up`,arpGate:.8},de=[`Sine`,`Triangle`,`Square`,`Sawtooth`],fe=e=>de[Math.max(0,Math.min(3,Math.round(e)))];function pe(e){let t=W,n=se();if(e.vcoEnabled&&(n.vco=Math.min(1,(e.vcoAmplitude??t.vcoAmplitude)*1.4+Math.abs(e.vcoShapeMod??0)*.3),n.vcoWave01={Sine:0,Triangle:.25,Square:.5,Sawtooth:1}[e.vcoWaveform??`Sine`],(e.vcoWaveform===`Square`||e.vcoWaveform===`Sawtooth`)&&(n.grain+=.15)),e.chorusEnabled&&(n.chorus=Math.min(1,(e.chorusMix??t.chorusMix)*(.5+.5*(e.chorusDepth??t.chorusDepth))*1.6),n.chorusVoices01=Math.max(0,(e.chorusVoices??t.chorusVoices)-2)/2),e.delayEnabled&&(n.delay=Math.min(1,(e.delayMix??t.delayMix)*1.4),n.delayTime01=Math.min(1,e.delayTime??t.delayTime),n.delayFb=Math.min(1,(e.delayFeedback??t.delayFeedback)*1.2)),e.harmonicsEnabled){let r=e.harmonicsCount??t.harmonicsCount,i=e.harmonicsGains??t.harmonicsGains,a=Math.max(1,Math.min(r,i.length)),o=i.slice(0,a).reduce((e,t)=>e+t,0)/a;n.harmonics=Math.min(1,r/6*(.5+o)),e.perfectFifthEnabled&&(n.fifth=Math.min(1,(e.perfectFifthGain??t.perfectFifthGain)*1.3)),e.harmonicsGoldenRatio&&(n.golden=1)}if(e.lfoEnabled&&(n.lfo=Math.min(1,(e.lfoDepth??t.lfoDepth)*1.3),n.lfoRate01=Math.min(1,(e.lfoRate??t.lfoRate)/10),n.lfoShape01={Sine:0,Triangle:1/3,Square:2/3,Sawtooth:1}[e.lfoWaveform??`Sine`],n.lfoTarget01={Filter:0,Volume:.25,Reverb:.5,Delay:.75,Pan:1}[e.lfoTarget??`Filter`]),e.filterEnabled){let r=Math.min(1,Math.max(0,1-((e.filterCutoff??t.filterCutoff)-200)/3800));n.filter=Math.min(1,r*.825),n.filterType01={"Low Pass":0,"High Pass":.5,"Band Pass":1}[e.filterType??`Low Pass`],n.filterRes=Math.min(1,Math.max(0,e.filterResonance??0)/20)}e.reverbEnabled&&(n.reverb=Math.min(1,(e.reverbMix??t.reverbMix)*1.5),n.reverbTime01=Math.min(1,(e.reverbTime??t.reverbTime)/8));let r=e.baseWaveform??`Sine`;return n.wave01={Sine:0,Triangle:.25,Square:.5,Pulse:.75,Sawtooth:1}[r],n.grain+={Sine:0,Triangle:.25,Square:.6,Pulse:.8,Sawtooth:1}[r],n.grain=Math.min(1,n.grain),e.flangerEnabled&&(n.flanger=Math.min(1,(e.flangerMix??t.flangerMix)*(.4+.5*(e.flangerDepth??t.flangerDepth)+.4*(e.flangerFeedback??t.flangerFeedback)))),e.arpEnabled&&(n.arp=1),n}function me(e){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=r);return t}var he=window.AudioContext||window.webkitAudioContext,ge=1.4,_e=.7,ve=32;function ye(e){let t=new Float32Array(33);for(let n=1;n<=ve;n++)e===0?t[n]=+(n===1):e===1?t[n]=n%2?8/(Math.PI*Math.PI)*((n-1)/2%2?-1:1)/(n*n):0:e===2?t[n]=n%2?4/(Math.PI*n):0:t[n]=2/(Math.PI*n)*(n%2?1:-1);return t}var be=[0,1,2,3].map(ye);function xe(e,t){let n=Math.max(0,Math.min(3,t)),r=Math.min(2,Math.floor(n)),i=n-r,a=new Float32Array(33);for(let e=1;e<=ve;e++)a[e]=be[r][e]*(1-i)+be[r+1][e]*i;return e.createPeriodicWave(new Float32Array(33),a)}function Se(e,t=.25){let n=new Float32Array(33),r=new Float32Array(33);for(let e=1;e<=ve;e++)n[e]=2/(e*Math.PI)*Math.sin(e*Math.PI*t)*Math.cos(e*Math.PI*t),r[e]=2/(e*Math.PI)*Math.sin(e*Math.PI*t)*Math.sin(e*Math.PI*t);return e.createPeriodicWave(n,r)}var Ce={Sine:`sine`,Triangle:`triangle`,Square:`square`,Sawtooth:`sawtooth`};function we(e,t,n){return t?1.6180339887**n:e===`octaves`?2**n:e===`fifths`?1.5**n:n+1}function Te(e,t,n){let r=e===`Fifths`?Array.from({length:t},(e,t)=>1.5**t):Array.from({length:t},(e,t)=>t+1),i;switch(e){case`Down`:i=[...r].reverse();break;case`Up-Down`:i=[...r,...r.slice(1,-1).reverse()];break;case`Down-Up`:{let e=[...r].reverse();i=[...e,...e.slice(1,-1).reverse()];break}default:i=r}let a=[];for(let t=0;t<n;t++)a.push(e===`Random`?r[Math.floor(Math.random()*r.length)]:i[t%i.length]);return a}function Ee(e,t,n){let r={Room:.008,Hall:.025,Cathedral:.05,Plate:.003}[t]??.01,i={Room:.55,Hall:.4,Cathedral:.3,Plate:.8}[t]??.5,a=Math.floor(e.sampleRate*Math.min(Math.max(n,.3),8)),o=e.createBuffer(2,a,e.sampleRate);for(let t=0;t<2;t++){let s=o.getChannelData(t),c=0,l=Math.floor(r*e.sampleRate);for(let t=l;t<a;t++){let r=(t-l)/e.sampleRate;c+=i*(Math.random()*2-1-c),s[t]=c*Math.exp(-6.9*r/n)}}return o}var De=class{ctx;input;output;dry;wet;constructor(e){this.ctx=e,this.input=e.createGain(),this.output=e.createGain(),this.dry=e.createGain(),this.wet=e.createGain(),this.wet.gain.value=0,this.input.connect(this.dry).connect(this.output),this.wet.connect(this.output)}mix(e,t){let n=this.ctx.currentTime;this.wet.gain.setTargetAtTime(e?t:0,n,.06),this.dry.gain.setTargetAtTime(e?1-t*.5:1,n,.06)}},Oe=class extends De{voices=[];constructor(e){super(e);for(let t=0;t<4;t++){let n=e.createDelay(.1);n.delayTime.value=.018+t*.006;let r=e.createOscillator();r.frequency.value=1.5*(1+t*.13);let i=e.createGain();i.gain.value=.004,r.connect(i).connect(n.delayTime),r.start();let a=e.createStereoPanner();a.pan.value=t%2?.7:-.7;let o=e.createGain();o.gain.value=0,this.input.connect(n).connect(o).connect(a).connect(this.wet),this.voices.push({lfo:r,depth:i,level:o})}}set(e){let t=!!e.chorusEnabled,n=W,r=this.ctx.currentTime,i=Math.max(2,Math.min(4,e.chorusVoices??n.chorusVoices));this.voices.forEach((t,a)=>{t.lfo.frequency.setTargetAtTime((e.chorusRate??n.chorusRate)*(1+a*.13),r,.1),t.depth.gain.setTargetAtTime(.0015+.0065*(e.chorusDepth??n.chorusDepth),r,.1),t.level.gain.setTargetAtTime(a<i?1/Math.sqrt(i):0,r,.1)}),this.mix(t,e.chorusMix??n.chorusMix)}},ke=class extends De{d;lfo;depth;fb;constructor(e){super(e),this.d=e.createDelay(.05),this.d.delayTime.value=.004,this.lfo=e.createOscillator(),this.lfo.type=`triangle`,this.depth=e.createGain(),this.depth.gain.value=.002,this.fb=e.createGain(),this.fb.gain.value=0,this.lfo.connect(this.depth).connect(this.d.delayTime),this.lfo.start(),this.input.connect(this.d),this.d.connect(this.fb).connect(this.d),this.d.connect(this.wet)}set(e){let t=!!e.flangerEnabled,n=W,r=this.ctx.currentTime;this.lfo.frequency.setTargetAtTime(e.flangerRate??n.flangerRate,r,.1);let i=e.flangerDepth??n.flangerDepth;this.d.delayTime.setTargetAtTime(.0035+.0025*i,r,.1),this.depth.gain.setTargetAtTime(5e-4+.0025*i,r,.1),this.fb.gain.setTargetAtTime(t?Math.min(.9,e.flangerFeedback??n.flangerFeedback):0,r,.1),this.mix(t,e.flangerMix??n.flangerMix)}},Ae=class extends De{d;fb;constructor(e){super(e),this.d=e.createDelay(2.5),this.fb=e.createGain(),this.fb.gain.value=0,this.input.connect(this.d),this.d.connect(this.fb).connect(this.d),this.d.connect(this.wet)}set(e){let t=!!e.delayEnabled,n=W,r=this.ctx.currentTime;this.d.delayTime.setTargetAtTime(Math.max(.03,Math.min(2,e.delayTime??n.delayTime)),r,.08),this.fb.gain.setTargetAtTime(t?Math.min(.85,e.delayFeedback??n.delayFeedback):0,r,.08),this.mix(t,e.delayMix??n.delayMix)}},je=class extends De{conv=null;key=``;set(e){let t=!!e.reverbEnabled,n=W;if(t){let t=`${e.reverbType??n.reverbType}:${(e.reverbTime??n.reverbTime).toFixed(1)}`;if(t!==this.key){let r=this.ctx.createConvolver();r.buffer=Ee(this.ctx,e.reverbType??n.reverbType,e.reverbTime??n.reverbTime),this.input.connect(r),r.connect(this.wet);let i=this.conv;this.conv=r,this.key=t,i&&setTimeout(()=>{try{i.disconnect()}catch{}},300)}}this.mix(t,e.reverbMix??n.reverbMix)}},Me=class{engine;sound;toneHz;out;analyser;srcBus;env;filter;chorus;flanger;echo;reverb;trem;pan;lfo;lfoGain;lfoTarget=null;id=``;stops=[];timers=[];pitch;baseOsc;baseGain;vco;harm=[];harmKey=``;vcoMorph=-1;baseKey=``;arp;effects={};volume;drift=0;driftSpeed=.5;constructor(e,t,n,r){this.engine=e,this.sound=t,this.toneHz=r;let i=e.ctx;this.volume=n,this.srcBus=i.createGain(),this.env=i.createGain(),this.filter=i.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=2e4,this.chorus=new Oe(i),this.flanger=new ke(i),this.reverb=new je(i),this.echo=new Ae(i),this.trem=i.createGain(),this.pan=i.createStereoPanner(),this.out=i.createGain(),this.out.gain.value=0,this.analyser=i.createAnalyser(),this.analyser.fftSize=512,this.analyser.smoothingTimeConstant=.6,this.srcBus.connect(this.env).connect(this.filter).connect(this.chorus.input),this.chorus.output.connect(this.flanger.input),this.flanger.output.connect(this.reverb.input),this.reverb.output.connect(this.echo.input),this.echo.output.connect(this.trem).connect(this.pan).connect(this.out),this.out.connect(this.analyser),this.out.connect(e.layerBus),this.lfo=i.createOscillator(),this.lfoGain=i.createGain(),this.lfoGain.gain.value=0,this.lfo.connect(this.lfoGain),this.lfo.start(),this.buildSource();let a=i.currentTime;this.out.gain.setValueAtTime(0,a),this.out.gain.linearRampToValueAtTime(n,a+ge)}get frequency(){let e=this.sound;return e.kind===`tone`?this.toneHz??e.frequency:e.kind===`binaural`?e.carrier:e.kind===`sequence`?e.sequence[0]:e.kind===`additive`?[...e.partials].sort((e,t)=>t[1]-e[1])[0]?.[0]??null:null}get beatHz(){return this.sound.kind===`binaural`?this.sound.beat:null}get shapeable(){return this.sound.kind===`tone`}osc(e,t,n){let r=this.engine.ctx,i=r.createOscillator();i.frequency.value=e;let a=r.createGain();return a.gain.value=n,i.connect(a).connect(t),i.start(),this.stops.push(()=>{try{i.stop()}catch{}i.disconnect(),a.disconnect()}),{o:i,g:a}}buildSource(){let e=this.engine.ctx,t=this.sound;switch(t.kind){case`tone`:this.pitch=e.createConstantSource(),this.pitch.offset.value=this.toneHz??t.frequency,this.pitch.start(),this.baseOsc=e.createOscillator(),this.baseOsc.frequency.value=0,this.pitch.connect(this.baseOsc.frequency),this.baseGain=e.createGain(),this.baseGain.gain.value=.42,this.baseOsc.connect(this.baseGain).connect(this.srcBus),this.baseOsc.start(),this.stops.push(()=>{try{this.pitch.stop(),this.baseOsc.stop()}catch{}});break;case`binaural`:{let n=e.createChannelMerger(2);n.connect(this.srcBus);let r=e.createGain(),i=e.createGain();r.connect(n,0,0),i.connect(n,0,1),this.osc(t.carrier-t.beat/2,r,.4),this.osc(t.carrier+t.beat/2,i,.4);break}case`additive`:{let e=t.partials.reduce((e,t)=>e+t[1],0)||1;for(let[n,r]of t.partials)n>=20&&n<=16e3&&this.osc(n,this.srcBus,.6*r/e);break}case`sequence`:{let n=t.sequence.map(e=>this.osc(e,this.srcBus,0)),r=0,i=()=>{let t=e.currentTime;n.forEach((e,n)=>e.g.gain.setTargetAtTime(n===r?.45:0,t,.9)),r=(r+1)%n.length};if(this.engine.offline){for(let e=0,t=0;e<this.engine.duration;e+=6,t++)n.forEach((r,i)=>r.g.gain.setTargetAtTime(i===t%n.length?.45:0,e,.9));break}i(),this.timers.push(window.setInterval(i,6e3));break}case`file`:{let n=this.engine.bufferCache.get(t.file);if(this.engine.offline){if(!n)break;let t=e.createBufferSource();t.buffer=n,t.loop=!0;let r=e.createGain();r.gain.value=.7,t.connect(r).connect(this.srcBus),t.start();break}this.engine.loadBuffer(t.file).then(t=>{if(!this.engine.layers.has(this.id))return;let n=e.createBufferSource();n.buffer=t,n.loop=!0;let r=e.createGain();r.gain.value=.7,n.connect(r).connect(this.srcBus),n.start(),this.stops.push(()=>{try{n.stop()}catch{}n.disconnect(),r.disconnect()})}).catch(e=>console.warn(`[kyma] loop`,t.file,e));break}}}apply(e){this.effects=e;let t=this.engine.ctx.currentTime,n=W;this.shapeable&&this.applyVoice(e),e.filterEnabled?(this.filter.type={"Low Pass":`lowpass`,"High Pass":`highpass`,"Band Pass":`bandpass`}[e.filterType??n.filterType],this.filter.frequency.setTargetAtTime(e.filterCutoff??n.filterCutoff,t,.05),this.filter.Q.setTargetAtTime(.7+(e.filterResonance??0)*.6,t,.05)):(this.filter.type=`lowpass`,this.filter.frequency.setTargetAtTime(2e4,t,.05),this.filter.Q.value=.7),this.chorus.set(e),this.flanger.set(e),this.reverb.set(e),this.echo.set(e);let r=e.lfoEnabled?e.lfoTarget??n.lfoTarget:null,i=r===`Volume`?this.trem.gain:r===`Pan`?this.pan.pan:r===`Filter`?this.filter.frequency:r===`Delay`?this.echo.d.delayTime:r===`Reverb`?this.reverb.wet.gain:null;if(i!==this.lfoTarget){if(this.lfoTarget)try{this.lfoGain.disconnect(this.lfoTarget)}catch{}i&&this.lfoGain.connect(i),this.lfoTarget=i}this.lfo.type=Ce[e.lfoWaveform??n.lfoWaveform],this.lfo.frequency.setTargetAtTime(e.lfoRate??n.lfoRate,t,.05);let a=e.lfoDepth??n.lfoDepth,o=r?r===`Volume`?a*.5:r===`Pan`?a:r===`Filter`?a*(e.filterEnabled?(e.filterCutoff??n.filterCutoff)*.8:6e3):r===`Delay`?a*.05:a*.3:0;this.lfoGain.gain.setTargetAtTime(o,t,.05),this.trem.gain.setTargetAtTime(r===`Volume`?1-a*.5:1,t,.05)}applyVoice(e){let t=this.engine.ctx,n=t.currentTime,r=W,i=e.baseWaveform??`Sine`;if(i!==this.baseKey&&this.baseOsc&&(i===`Pulse`?this.baseOsc.setPeriodicWave(Se(t)):this.baseOsc.type=Ce[i],this.baseKey=i),e.vcoEnabled){if(!this.vco){let e=t.createOscillator();e.frequency.value=0,this.pitch.connect(e.frequency);let n=t.createGain();n.gain.value=0;let r=t.createOscillator(),i=t.createGain();i.gain.value=0,r.connect(i).connect(e.detune),r.start(),e.connect(n).connect(this.srcBus),e.start(),this.vco={osc:e,gain:n,driftLfo:r,driftGain:i},this.stops.push(()=>{try{e.stop(),r.stop()}catch{}})}let i=e.vcoMorph??r.vcoMorph;Math.abs(i-this.vcoMorph)>.01&&(this.vco.osc.setPeriodicWave(xe(t,i)),this.vcoMorph=i);let a=e.vcoAmplitude??r.vcoAmplitude;this.vco.gain.gain.setTargetAtTime(.5*a,n,.05),this.baseGain.gain.setTargetAtTime(.42*(1-.6*a),n,.05),this.vco.driftGain.gain.setTargetAtTime(this.drift*25,n,.05),this.vco.driftLfo.frequency.setTargetAtTime(this.driftSpeed,n,.05)}else this.vco&&(this.vco.gain.gain.setTargetAtTime(0,n,.05),this.baseGain.gain.setTargetAtTime(.42,n,.05));let a=e.harmonicsEnabled?Math.max(0,Math.min(8,e.harmonicsCount??r.harmonicsCount)):0,o=e.harmonicsGains??r.harmonicsGains,s=e.harmonicsSeries??r.harmonicsSeries,c=e.harmonicsEnabled&&e.perfectFifthEnabled?e.perfectFifthGain??r.perfectFifthGain:0,l=`${a}|${s}|${+!!e.harmonicsGoldenRatio}|${+(c>0)}`;if(l!==this.harmKey){let r=this.harm;this.harm=[],r.forEach(e=>{e.gain.gain.setTargetAtTime(0,n,.05),setTimeout(()=>{try{e.osc.stop()}catch{}e.osc.disconnect()},400)});let i=[];for(let t=1;t<=a;t++)i.push(we(s,!!e.harmonicsGoldenRatio,t));c>0&&i.push(1.5),i.forEach(e=>{let n=t.createOscillator();n.frequency.value=0;let r=t.createGain();r.gain.value=e,this.pitch.connect(r).connect(n.frequency);let i=t.createGain();i.gain.value=0,n.connect(i).connect(this.srcBus),n.start(),this.harm.push({osc:n,gain:i,mult:r})}),this.harmKey=l}this.harm.forEach((e,t)=>{let r=c>0&&t===this.harm.length-1?c:o[t]??.1;e.gain.gain.setTargetAtTime(.42*r/Math.sqrt(1+t),n,.05)}),e.arpEnabled?this.startArp(e):this.stopArp()}setDrift(e,t){this.drift=e,this.driftSpeed=t,this.apply(this.effects)}startArp(e){let t=W,n=e.arpPattern??t.arpPattern,r=e.arpRange??t.arpRange,i=e.arpSteps??t.arpSteps,a=e.arpGate??t.arpGate,o=`${n}|${r}|${i}`,s=this.engine.ctx;if(this.engine.offline&&this.pitch){let o=Te(n,r,i),s=60/Math.max(30,e.arpBPM??t.arpBPM)/2,c=this.frequency??220,l=this.env.gain;for(let e=.05,t=0;e<this.engine.duration;e+=s,t++)this.pitch.offset.setValueAtTime(c*o[t%o.length],e),l.setValueAtTime(1e-4,e),l.linearRampToValueAtTime(1,e+.01),l.setTargetAtTime(.8,e+.01,.05),l.setTargetAtTime(1e-4,e+s*a,.04)}else if(this.arp)this.arp.key!==o&&(this.arp.notes=Te(n,r,i),this.arp.key=o,this.arp.i=0);else{this.arp={timer:0,next:s.currentTime+.05,i:0,notes:Te(n,r,i),key:o};let e=()=>{let e=this.arp;if(!e||!this.pitch)return;let n=this.effects,r=60/Math.max(30,n.arpBPM??t.arpBPM)/2,i=this.frequency??220;for(;e.next<s.currentTime+.12;){let t=e.notes[e.i%e.notes.length];this.pitch.offset.setValueAtTime(i*t,e.next);let o=this.env.gain;o.setValueAtTime(1e-4,e.next),o.linearRampToValueAtTime(1,e.next+.01),o.setTargetAtTime(.8,e.next+.01,.05),o.setTargetAtTime(1e-4,e.next+r*(n.arpGate??a),.04);let c=(e.next-s.currentTime)*1e3;window.setTimeout(()=>this.engine.emitNote(t),Math.max(0,c)),e.next+=r,e.i++}};this.arp.timer=window.setInterval(e,25),e()}}stopArp(){if(!this.arp||!this.pitch)return;clearInterval(this.arp.timer),this.arp=void 0;let e=this.engine.ctx.currentTime;this.env.gain.cancelScheduledValues(e),this.env.gain.setTargetAtTime(1,e,.05),this.pitch.offset.cancelScheduledValues(e),this.pitch.offset.setTargetAtTime(this.frequency??220,e,.02)}setVolume(e){this.volume=e,this.out.gain.cancelScheduledValues(this.engine.ctx.currentTime),this.out.gain.setTargetAtTime(e,this.engine.ctx.currentTime,.04)}level(e){this.analyser.getFloatTimeDomainData(e);let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return Math.min(1,Math.sqrt(t/e.length)*3.2)}dispose(){let e=this.engine.ctx.currentTime;this.stopArp(),this.timers.forEach(clearInterval),this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(this.out.gain.value,e),this.out.gain.linearRampToValueAtTime(0,e+_e),window.setTimeout(()=>{this.stops.forEach(e=>e()),this.harm.forEach(e=>{try{e.osc.stop()}catch{}});try{this.lfo.stop()}catch{}this.out.disconnect()},800)}},Ne=class{ctx;offline=!1;duration=0;bufferCache=new Map;layerBus;masterFilter;analyser;preAnalyser;layers=new Map;buffers=new Map;sweepOsc=null;sweepGain=null;noteListeners=new Set;scratch=new Float32Array(512);masterCutoff=2e4;get running(){return!!this.ctx&&this.ctx.state===`running`}async unlock(){if(!this.ctx){try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}this.attach(new he({latencyHint:`interactive`}))}this.ctx.state!==`running`&&await this.ctx.resume(),this.visHooked||(this.visHooked=!0,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}))}visHooked=!1;attach(e){this.ctx=e,this.layerBus=e.createGain(),this.layerBus.gain.value=.62,this.masterFilter=e.createBiquadFilter(),this.masterFilter.type=`lowpass`,this.masterFilter.frequency.value=2e4;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3.5,t.attack.value=.01,t.release.value=.25,this.analyser=e.createAnalyser(),this.analyser.fftSize=2048,this.analyser.smoothingTimeConstant=.7,this.layerBus.connect(this.masterFilter).connect(t).connect(this.analyser).connect(e.destination),this.preAnalyser=e.createAnalyser(),this.preAnalyser.fftSize=2048,this.preAnalyser.smoothingTimeConstant=.75,this.layerBus.connect(this.preAnalyser)}loadBuffer(e){return this.buffers.has(e)||this.buffers.set(e,fetch(`/start/${e}`).then(t=>{if(!t.ok)throw Error(`${e} ${t.status}`);return t.arrayBuffer()}).then(e=>new Promise((t,n)=>this.ctx.decodeAudioData(e,t,n))).then(t=>(this.bufferCache.set(e,t),t))),this.buffers.get(e)}add(e,t,n,r={},i){if(!this.ctx)return null;this.layers.get(e)?.dispose();let a=new Me(this,t,n,i);return a.id=e,this.layers.set(e,a),a.apply(r),a}remove(e){let t=this.layers.get(e);t&&(this.layers.delete(e),t.dispose())}setMasterCutoff(e,t=0){this.masterCutoff=e,this.ctx&&(this.masterFilter.frequency.setTargetAtTime(e,this.ctx.currentTime,.04),this.masterFilter.Q.setTargetAtTime(.707+t*.9,this.ctx.currentTime,.04))}filterResponse(e){let t=new Float32Array(e.length),n=new Float32Array(e.length);return this.masterFilter?this.masterFilter.getFrequencyResponse(e,t,n):t.fill(1),t}bands=new Float32Array(64);fft=new Uint8Array(1024);spectrum(){let e=this.preAnalyser;if(!e)return this.bands.fill(0);e.getByteFrequencyData(this.fft);let t=this.ctx.sampleRate/2,n=this.fft.length;for(let e=0;e<64;e++){let r=20*1e3**(e/64),i=20*1e3**((e+1)/64),a=Math.floor(r/t*n),o=Math.max(a+1,Math.ceil(i/t*n)),s=0;for(let e=a;e<o&&e<n;e++)s=Math.max(s,this.fft[e]);let c=Math.max(0,(s/255-.25)/.75);this.bands[e]+=(c-this.bands[e])*.35}return this.bands}sweep(e){this.ctx&&(this.sweepOsc||(this.sweepGain=this.ctx.createGain(),this.sweepGain.gain.value=0,this.sweepGain.connect(this.layerBus),this.sweepOsc=this.ctx.createOscillator(),this.sweepOsc.connect(this.sweepGain),this.sweepOsc.start(),this.sweepGain.gain.setTargetAtTime(.42,this.ctx.currentTime,.12)),this.sweepOsc.frequency.setTargetAtTime(e,this.ctx.currentTime,.03))}stopSweep(){if(!this.sweepOsc)return;let e=this.sweepOsc,t=this.sweepGain;this.sweepOsc=this.sweepGain=null,t.gain.setTargetAtTime(0,this.ctx.currentTime,.15),window.setTimeout(()=>{try{e.stop()}catch{}t.disconnect()},900)}onNote(e){return this.noteListeners.add(e),()=>this.noteListeners.delete(e)}emitNote(e){this.noteListeners.forEach(t=>t(e))}level(){if(!this.analyser)return 0;let e=this.scratch;this.analyser.getFloatTimeDomainData(e);let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return Math.min(1,Math.sqrt(t/e.length)*3)}layerLevel(e){return this.layers.get(e)?.level(this.scratch)??0}waveform(e){this.analyser?.getFloatTimeDomainData(e)}},G=new Ne,Pe=`kyma_web_funnel_v2`,Fe=new URLSearchParams(location.search),Ie=()=>crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,Le=()=>({v:2,sessionId:Ie(),anonId:Ie(),step:`intro`,goals:[],mode:null,toneHz:null,answers:{},fx:{},volumes:{},muted:[],drift:.15,driftSpeed:.4,masterCutoff:2e4,masterRes:0,arpSlug:null,firstName:``,email:``,plan:`yearly`,sealed:!1,utm:Object.fromEntries([...Fe].filter(([e])=>e.startsWith(`utm_`)||[`ct`,`fbclid`,`gclid`,`gbraid`,`wbraid`].includes(e)))});function Re(){try{let e=JSON.parse(localStorage.getItem(Pe)??`null`);if(e?.v===2&&e.step!==`done`&&!Fe.has(`restart`))return{...Le(),...e}}catch{}return Le()}var K=t(Re()),q=t({data:null,audioOn:!1,readout:{hz:0,n:0,m:0,beat:0},checkout:null}),ze=()=>{try{localStorage.setItem(Pe,JSON.stringify(K))}catch{}},Be=()=>K.mode&&q.data?q.data.modes[K.mode]:null,Ve=()=>Be()?.questions??[],He=e=>Ve().find(t=>t.id===e)?.options.find(t=>t.id===K.answers[e]);function J(){let e=q.data,t=Be();if(!e||!t)return[];let n={id:`beat`,slug:t.beat,sound:e.sounds[t.beat],why:`Your goal`},r=[];if(K.toneHz){let e=`tone-hz-${K.toneHz}`;r.push({id:`tone`,slug:e,hz:K.toneHz,why:`Your pick`,sound:{kind:`tone`,title:`Your calm tone`,slug:e,audioType:`pure_frequency`,heard:`A steady ${K.toneHz} Hz tone, found by ear.`,frequency:K.toneHz}})}for(let i of t.questions){let t=He(i.id);if(t)for(let a of t.sounds){let o=e.sounds[a],s=`You said: ${t.label}`;o.kind===`binaural`?n={id:`beat`,slug:a,sound:o,why:s,q:i.id}:r.some(e=>e.slug===a)||r.push({id:`${i.id}:${a}`,slug:a,sound:o,why:s,q:i.id})}}return K.arpSlug&&e.sounds[K.arpSlug]&&r.push({id:`arp`,slug:K.arpSlug,sound:e.sounds[K.arpSlug],why:`Moves in fifths`}),[n,...r]}function Ue(){let e=q.data;if(!e)return null;let t=Math.min(900,Math.max(220,(K.toneHz??160)*2)),n=null,r=1/0;for(let i of e.pureTones??[]){let a=e.sounds[i];if(a?.kind!==`tone`||a.frequency<180||a.frequency>1e3)continue;let o=Math.abs(Math.log(a.frequency/t));o<r&&(r=o,n=i)}return n}var We=e=>{let t=Ve()[e];return t?J().filter(e=>e.q===t.id&&e.id!==`beat`):[]},Ge=Object.freeze({}),Y=e=>K.fx[e]??Ge;function Ke(e,t){K.fx[e]={...Y(e),...t},G.layers.get(e)?.apply(K.fx[e]),ze()}var X=e=>K.muted.includes(e)?0:K.volumes[e]??1;function qe(){if(!G.running)return;let e=J();!e.length&&q.data?.sounds[`binaural-alpha-10hz`]&&(e=[{id:`preview`,slug:`binaural-alpha-10hz`,sound:q.data.sounds[`binaural-alpha-10hz`],why:``}]);let t=new Set(e.map(e=>e.id));for(let e of[...G.layers.keys()])t.has(e)||G.remove(e);for(let t of e){let e=G.layers.get(t.id);if(!e||e.sound.slug!==t.slug||t.hz&&e.frequency!==t.hz){let e=G.add(t.id,t.sound,t.id===`preview`?.55:X(t.id),Y(t.id),t.hz);e&&t.id===`tone`&&e.setDrift(K.drift,K.driftSpeed)}}G.setMasterCutoff(K.masterCutoff,K.masterRes)}function Je(){let e=J().filter(e=>G.layers.has(e.id)&&X(e.id)>.02),t=e.map(e=>({l:e,w:X(e.id)*(.3+G.layerLevel(e.id))})).sort((e,t)=>+(t.l.id===`tone`)-(e.l.id===`tone`)||t.w-e.w),n=[],r=[],i=se(),a=0;for(let{l:e,w:o}of t){let t=G.layers.get(e.id);t.frequency&&n.push(t.frequency),t.beatHz&&r.push(t.beatHz);let s=pe(Y(e.id));for(let e of Object.keys(i))i[e]+=s[e]*o;a+=o}if(a>0)for(let e of Object.keys(i))i[e]/=a;let o=pe(Y(`tone`));i.wave01=o.wave01,i.vcoWave01=o.vcoWave01,i.lfoShape01=o.lfoShape01;let s=i.harmonics,c=Math.min(1,Math.max(0,e.length-1)*.25+s*.35+i.fifth*.12+i.golden*.12);return{freqs:n.slice(0,3),binauralBeats:r,fx:i,density:c,level:G.level(),masterCutoff:K.masterCutoff}}function Ye(){let e=[`intro`,`goals`,`tone`],t=[e=>[`vco`,`harm`,e?`flanger`:null],e=>[e?`swell`:null,`open`],e=>[e?`chorus`:null,`arp`,K.arpSlug&&Y(`arp`).arpEnabled?`echo`:null]];return Ve().forEach((n,r)=>{if(e.push(`q${r}`),!He(n.id))return;let i=We(r).length>0;i&&e.push(`added${r}`);for(let n of t[r]?.(i)??[])n&&e.push(n)}),[...e,`mix`,`name`,`seal`,`plan`,`email`,`paywall`]}var Xe=e=>{let t=Ye(),n=t.indexOf(e);for(let e=n;e>=0;e--){let n=/^q(\d)$/.exec(t[e]);if(n)return+n[1]}return 0},Ze={focus:`Focus`,calm:`Calm`,sleep:`Sleep`,recovery:`Recovery`,wake:`Wake`},Qe=()=>{if(!K.mode)return`Your Protocol`;let e=K.firstName.trim();return e?`${e}'s ${Ze[K.mode]} Protocol`:`${Ze[K.mode]} Protocol`};function $e(){let e=Be();return{name:Qe(),description:e?.angle??``,snapshots:J().map((e,t)=>{let n={...Y(e.id)};return K.masterCutoff<19999&&Object.assign(n,{filterEnabled:!0,filterType:`Low Pass`,filterCutoff:Math.round(K.masterCutoff),filterResonance:Math.round(K.masterRes*10)/10}),{id:Ie(),icSlug:e.slug,volume:Math.round(X(e.id)*100)/100,duration:1200,order:t,effects:me(n),...e.hz?{params:{frequencyHz:e.hz}}:{}}})}}var et=new Map,tt=(e,t)=>((et.get(e)??et.set(e,new Set).get(e)).add(t),()=>et.get(e).delete(t)),nt=(e,...t)=>et.get(e)?.forEach(e=>e(...t)),rt={x:innerWidth/2,y:innerHeight/2,r:100},it=n(`<div class="fallback svelte-1xht6z5"></div>`),at=d(`<line class="svelte-1xht6z5"></line>`),ot=d(`<g class="ticks svelte-1xht6z5"></g>`),st=n(`<div class="tone-line svelte-1xht6z5"><span class="svelte-1xht6z5"> </span></div> <div class="tone-hint top mono svelte-1xht6z5">Higher</div> <div class="tone-hint bottom mono svelte-1xht6z5">Lower</div>`,1),ct=n(`<span class="svelte-1xht6z5"> </span>`),lt=n(`<div class="readout mono svelte-1xht6z5" aria-live="off"><span class="svelte-1xht6z5"> </span> <span class="svelte-1xht6z5"> </span> <!> <span class="svelte-1xht6z5"> </span></div>`),ut=n(`<div><div class="dish svelte-1xht6z5"><canvas class="svelte-1xht6z5"></canvas> <!> <svg class="bezel svelte-1xht6z5" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="99.2" class="svelte-1xht6z5"></circle><!></svg> <!></div> <!></div>`);function dt(e,t){i(t,!0);let n=C(t,`toneMode`,3,!1),d,T,E=null,A=a(!1),j=a(300),M=a(!1),N=e=>Math.round(320*.25**Math.min(Math.max(e,0),1)),P=e=>Math.log(e/320)/Math.log(.25),I=a(0);ee(()=>{let e=matchMedia(`(max-width: 899px)`).matches;try{E=new ue(T,e?720:1100)}catch(e){console.warn(`[kyma] WebGL2 unavailable`,e),_(A,!0);return}E.getMix=()=>{let e=q.audioOn?Je():{freqs:[],binauralBeats:[],fx:Je().fx,density:.25,level:0,masterCutoff:2e4};return u(I)&&(e.freqs=[u(I),...e.freqs]),e},E.onReadout=e=>q.readout=e,E.start();let t=[G.onNote(()=>E?.kick(.32)),tt(`kick`,(e=1)=>E?.kick(e))],n=new ResizeObserver(()=>{let e=d.getBoundingClientRect();_(j,Math.floor(Math.min(e.width*.94,e.height*.94)),!0);let t=T.getBoundingClientRect();Object.assign(rt,{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2})});return n.observe(d),()=>{t.forEach(e=>e()),n.disconnect(),E?.destroy()}}),r(()=>{K.mode&&E?.setMode(K.mode)});function L(e){let t=T.getBoundingClientRect(),n=(e.clientY-t.top)/t.height;_(I,N(n),!0),G.sweep(u(I)),nt(`tone`,u(I))}function R(e){n()&&G.running&&(e.currentTarget.setPointerCapture(e.pointerId),_(M,!0),L(e))}let z=e=>{u(M)&&L(e)},ie=()=>{_(M,!1)};r(()=>{n()&&!u(I)&&_(I,K.toneHz??160,!0),!n()&&u(I)&&_(I,0)}),tt(`tone:keep`,()=>{G.stopSweep(),_(I,0)}),tt(`tone:set`,e=>{_(I,e,!0),G.running&&G.sweep(e)});let ae=g(()=>Math.max(3,Math.min(26,q.readout.n||8))),oe=g(()=>K.mode?F(K.mode):`rgb(204 139 242)`),se=e=>e<100?e.toFixed(1):Math.round(e).toString();var B=ut();let V;var H=o(B),U=o(H);S(U,e=>T=e,()=>T);var ce=k(U,2),le=e=>{var t=it();h(e,t)};m(ce,e=>{u(A)&&e(le)});var W=k(ce,2),de=k(o(W));O(de,()=>u(ae),e=>{var t=ot();re(t,21,()=>Array(u(ae)),te,(e,t,n)=>{let r=g(()=>n/u(ae)*Math.PI*2-Math.PI/2);var i=at();f((e,t,n,r)=>{w(i,`x1`,e),w(i,`y1`,t),w(i,`x2`,n),w(i,`y2`,r)},[()=>Math.cos(u(r))*99.2,()=>Math.sin(u(r))*99.2,()=>Math.cos(u(r))*96.6,()=>Math.sin(u(r))*96.6]),h(e,i)}),s(t),h(e,t)}),s(W);var fe=k(W,2),pe=e=>{var t=st(),n=c(t),r=o(n),i=p(r);s(n),ne(4),f(e=>{b(n,`top:${e??``}%`),D(i,`${(u(I)||160)??``} Hz`)},[()=>P(u(I)||160)*100]),h(e,t)};m(fe,e=>{n()&&e(pe)}),s(H);var me=k(H,2),he=e=>{var t=lt(),n=o(t),r=p(n),i=k(n,2),a=p(i),c=k(i,2),l=e=>{var t=ct(),n=p(t);f(e=>D(n,`beat ${e??``} Hz`),[()=>q.readout.beat.toFixed(+(q.readout.beat<10))]),h(e,t)};m(c,e=>{q.readout.beat&&e(l)});var u=k(c,2),d=p(u);s(t),f((e,t,n)=>{D(r,`${e??``} Hz`),D(a,`${q.readout.n??``}-fold · ${q.readout.m??``} rings`),D(d,`${t??``} ${n??``}`)},[()=>se(q.readout.hz),()=>J().length,()=>J().length===1?`layer`:`layers`]),h(e,t)};m(me,e=>{q.audioOn&&e(he)}),s(B),S(B,e=>d=e,()=>d),f(()=>{V=y(B,1,`stage svelte-1xht6z5`,null,V,{tone:n()}),b(B,`--accent:${u(oe)??``}`),b(H,`width:${u(j)??``}px;height:${u(j)??``}px`),w(H,`role`,n()?`slider`:`img`),w(H,`aria-label`,n()?`Tone: drag up or down`:`Live cymatic figure of your sound`),w(H,`aria-valuemin`,n()?80:void 0),w(H,`aria-valuemax`,n()?320:void 0),w(H,`aria-valuenow`,n()?u(I):void 0)}),x(`pointerdown`,H,R),x(`pointermove`,H,z),x(`pointerup`,H,ie),l(`pointercancel`,H,ie),h(e,B),v()}e([`pointerdown`,`pointermove`,`pointerup`]);var Z=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Z||{}),ft=[0,1],pt=[1,0],mt=[2,3],ht=[3,2],gt={L:ft,M:pt,Q:mt,H:ht},_t=/^\d*$/,vt=/^[A-Z0-9 $%*+./:-]*$/,yt=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,bt=1,xt=40,St=3,Ct=3,wt=40,Tt=10,Et=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Dt=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Ot=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<bt||e>xt)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Z.Timing),this.setFunctionModule(e,6,e%2==0,Z.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,$(r,e));this.setFunctionModule(8,7,$(r,6)),this.setFunctionModule(8,8,$(r,7)),this.setFunctionModule(7,8,$(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,$(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,$(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,$(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=$(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Z.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Z.Alignment)}setFunctionModule(e,t,n,r=Z.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Ut(t,n))throw RangeError(`Invalid argument`);let r=Dt[n[0]][t],i=Et[n[0]][t],a=Math.floor(Ht(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Wt(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=Gt(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(Ht(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=$(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=St:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*wt),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*wt}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=St:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*wt),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*wt}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Ct)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*Tt,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Q(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function $(e,t){return!!(e>>>t&1)}var kt=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},At=[1,10,12,14],jt=[2,9,11,13],Mt=[4,8,16,16];function Nt(e,t){return e[Math.floor((t+7)/17)+1]}function Pt(e){let t=[];for(let n of e)Q(n,8,t);return new kt(Mt,e.length,t)}function Ft(e){if(!Rt(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Q(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new kt(At,e.length,t)}function It(e){if(!zt(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=yt.indexOf(e.charAt(n))*45;r+=yt.indexOf(e.charAt(n+1)),Q(r,11,t)}return n<e.length&&Q(yt.indexOf(e.charAt(n)),6,t),new kt(jt,e.length,t)}function Lt(e){return e===``?[]:Rt(e)?[Ft(e)]:zt(e)?[It(e)]:[Pt(Vt(e))]}function Rt(e){return _t.test(e)}function zt(e){return vt.test(e)}function Bt(e,t){let n=0;for(let r of e){let e=Nt(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function Vt(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function Ht(e){if(e<bt||e>xt)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Ut(e,t){return Math.floor(Ht(e)/8)-Et[t[0]][e]*Dt[t[0]][e]}function Wt(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Kt(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Kt(n,2)}return t}function Gt(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Kt(t,e))}return n}function Kt(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function qt(e,t,n=1,r=40,i=-1,a=!0){if(!(bt<=n&&n<=r&&r<=xt)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Ut(o,t)*8,i=Bt(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[pt,mt,ht])a&&s<=Ut(o,e)*8&&(t=e);let c=[];for(let t of e){Q(t.mode[0],4,c),Q(t.numChars,Nt(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Ut(o,t)*8;Q(0,Math.min(4,l-c.length),c),Q(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Q(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Ot(o,t,u,i)}function Jt(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?Lt(e):Array.isArray(e)?[Pt(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=qt(c,gt[n],i,a,o,r),u=Yt({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function Yt(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Z.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function Xt(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Zt(e,t={}){let n=Jt(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${Xt(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${Xt(a)}" d="${l.join(``)}"/>`,c+=`</svg>`,c}var Qt=n(`<div class="qr svelte-14aexvz" role="img" aria-label="QR code that opens your sound on your iPhone"></div>`);function $t(e,t){i(t,!0);let n=C(t,`size`,3,168),r=g(()=>Zt(t.text,{border:2,whiteColor:`#ffffff`,blackColor:`#000000`}));var a=Qt();E(a,()=>u(r),!0),s(a),f(()=>b(a,`width:${n()??``}px;height:${n()??``}px`)),h(e,a),v()}var en=n(`<p class="hint mono" style="--i:3">Preparing your access…</p>`),tn=n(`<a class="cta svelte-1rwhfq5">Open my sound in Frequency Generator</a>`),nn=n(`<span class="cta off svelte-1rwhfq5"> </span>`),rn=n(`<li class="svelte-1rwhfq5"><span class="t svelte-1rwhfq5">Then open your sound. The app opens signed in, your sound loaded. No password, no code.</span> <!></li>`),an=n(`<li class="svelte-1rwhfq5"><span class="t svelte-1rwhfq5">Then scan this with your iPhone camera. It opens the app signed in, your sound loaded. No password, no code.</span> <div class="row qr-row svelte-1rwhfq5"><!><span class="hint svelte-1rwhfq5"> </span></div></li>`),on=n(`<i class="svelte-1rwhfq5">•</i>`),sn=n(`<p class="err svelte-1rwhfq5">We couldn't prepare the one-tap link. Your purchase is safe: sign in with your email in the app.</p>`),cn=n(`<ol class="steps svelte-1rwhfq5" style="--i:3"><li class="svelte-1rwhfq5"><span class="t svelte-1rwhfq5"> </span> <div class="row svelte-1rwhfq5"><img class="icon svelte-1rwhfq5" alt=""/><!></div></li> <!> <li class="svelte-1rwhfq5"><span class="t svelte-1rwhfq5"><b> </b> opens in the player: every layer and effect as you set them. Press play, or change anything.</span> <img class="phone svelte-1rwhfq5" alt="A program open in the app's player"/></li></ol> <p class="fallback svelte-1rwhfq5">Link not working? In the app, tap <b>I already have an account</b> and enter <b> </b>: we'll email you a 6-digit code <span class="dots mono svelte-1rwhfq5" aria-hidden="true"></span></p> <!>`,1),ln=n(`<div class="screen stagger"><p class="eyebrow accent" style="--i:0"> </p> <h1 class="display congrats svelte-1rwhfq5" style="--i:1"> </h1> <p class="line svelte-1rwhfq5" style="--i:2"><b class="svelte-1rwhfq5"> </b> is yours, ready to play and to change in Frequency Generator.</p> <!> <div class="spacer"></div> <p class="hint" style="--i:4">Your receipt and the link to manage or cancel come by email from Stripe. Questions: <a href="mailto:hello@frequencytonegenerator.com">hello@frequencytonegenerator.com</a></p></div>`);function un(e,t){i(t,!0);let n=C(t,`firstName`,3,``),r=C(t,`link`,3,``),a=C(t,`mock`,3,!1),l=C(t,`status`,3,`ready`),d=/iPhone|iPad|iPod/.test(navigator.userAgent),_=e=>`/start/img/${e}`,ee=g(()=>{let e=r().match(/token_hash=([^&]+)&email=([^&]+)/),t=a()?`https://frequencytonegenerator.com`:location.origin;return e?`${t}/start/open.html?th=${e[1]}&e=${e[2]}`:`${t}/start/open.html?demo=1`});var y=ln(),b=o(y),x=p(b,!0),S=k(b,2),E=p(S),O=k(S,2),A=o(O),j=p(A,!0);ne(),s(O);var M=k(O,2),N=e=>{var t=en();h(e,t)},P=e=>{var n=cn(),i=c(n),g=o(i),v=o(g),y=p(v),b=k(v,2),x=o(b),S=k(x);T(S,{}),s(b),s(g);var C=k(g,2),E=e=>{var t=rn(),n=k(o(t),2),i=e=>{var t=tn();f(()=>w(t,`href`,r())),h(e,t)},c=e=>{var t=nn(),n=p(t);f(()=>D(n,`Open my sound in Frequency Generator${a()?` · test mode`:``}`)),h(e,t)};m(n,e=>{r()?e(i):e(c,-1)}),s(t),h(e,t)},O=e=>{var t=an(),n=k(o(t),2),r=o(n);$t(r,{get text(){return u(ee)}});var i=k(r),c=p(i,!0);s(n),s(t),f(()=>D(c,a()?`Test mode: this code opens a demo page.`:`Works once, for one hour.`)),h(e,t)};m(C,e=>{d?e(E):e(O,-1)});var A=k(C,2),j=o(A),M=o(j),N=p(M,!0);ne(),s(j);var P=k(j,2);s(A),s(i);var F=k(i,2),I=k(o(F),3),L=p(I,!0),R=k(I,2);re(R,20,()=>[,,,,,,],te,(e,t)=>{var n=on();h(e,n)}),s(R),s(F);var z=k(F,2),ie=e=>{var t=sn();h(e,t)};m(z,e=>{l()===`error`&&e(ie)}),f((e,n)=>{D(y,`Get Frequency Generator on ${d?`your`:`your iPhone’s`} App Store.`),w(x,`src`,e),D(N,t.name),w(P,`src`,n),D(L,t.email||`your email`)},[()=>_(`app-icon.jpg`),()=>_(`app-player.jpg`)]),h(e,n)};m(M,e=>{l()===`loading`?e(N):e(P,-1)}),ne(4),s(y),f(()=>{D(x,a()?`Test mode · no payment made`:`Payment confirmed`),D(E,`Congratulations${n()?`, ${n()}`:``}.`),D(j,t.name)}),h(e,y),v()}var dn=null,fn=()=>dn??=fetch(`/start/data/funnel.json`).then(e=>e.json());export{Ne as C,F as D,fe as E,X as S,W as T,ze as _,nt as a,qe as b,We as c,Xe as d,He as f,Ve as g,Qe as h,rt as i,Y as l,$e as m,un as n,tt as o,Ue as p,dt as r,K as s,fn as t,J as u,Ke as v,G as w,q as x,Ye as y};