export const RIG_BOX = { width: 560, height: 680, left: 40, top: 200, art: 480 } as const;

export const POSE_INDEX = { idle: 0, open: 1, joy: 2, tired: 3 } as const;

export const LANDMARKS = {
  eyes: [
    198, 263, 31, 1, 282, 263, 31, 1, 222, 254, 32, 1, 307, 251, 30, 1, 0, 0, 0, 0, 0, 0, 0, 0, 214,
    268, 29, 1, 298, 270, 27, 1,
  ],
  ears: [
    172, 186, -0.55, -0.83, 302, 186, 0.52, -0.85, 178, 186, -0.55, -0.83, 292, 186, 0.47, -0.88,
    188, 188, -0.5, -0.86, 292, 188, 0.53, -0.85, 178, 182, -0.94, 0.33, 300, 182, 0.94, 0.33,
  ],
  earLengths: [120, 120, 120, 120, 120, 120, 140, 140],
  mouths: [240, 301, 267, 303, 241, 288, 252, 309],
} as const;

export const VERTEX_SHADER = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0., 1.); }`;

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uAtlas, uViews;
uniform float uReal;
uniform vec2 uSize, uOff;
uniform float uScale, uLod, uTexel;
float lod;
uniform float uTurn, uBlur, uA, uB, uMix, uLift, uShift, uBend, uMouth, uMouthW, uMouthSrc, uPuff;
uniform vec2 uSq, uEar, uLook, uLid, uLidLow, uGulp;
uniform vec4 uEyes[8], uEars[8];
uniform float uEarLen[8];
uniform vec2 uMouthC[4];
out vec4 o;

vec4 tex(float pose, vec2 q) {
  if (q.x < 1. || q.y < 1. || q.x > 479. || q.y > 479.) return vec4(0);
  return textureLod(uAtlas, vec2((pose * 480. + q.x) / 1920., q.y / 480.), lod);
}
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }

vec4 character(float pose, vec2 q) {
  int pi = int(pose + .5);
  for (int i = 0; i < 2; i++) {
    vec4 e = uEars[pi * 2 + i]; float L = uEarLen[pi * 2 + i];
    vec2 v = q - e.xy; float al = dot(v, e.zw), len = max(length(v), .001);
    float hd = length((q - vec2(240., 330.)) / vec2(118., 160.));
    float w = smoothstep(-.05 * L, .8 * L, al) * smoothstep(.25, .65, al / len) * smoothstep(.9, 1.06, hd) * smoothstep(e.y + 150., e.y + 115., q.y);
    float th = clamp(i == 0 ? -uEar.x : uEar.y, -.7, .7) * w;
    th *= smoothstep(.25, .65, dot(rot(v, -th), e.zw) / len);
    q = e.xy + rot(v, -th);
  }
  vec2 M = uMouthC[pi];
  for (int i = 0; i < 2; i++) {
    vec2 C = M + vec2(i == 0 ? -38. : 38., 6.), d = q - C;
    q = C + d * (1. - uPuff * .2 * exp(-dot(d, d) / (2. * 24. * 24.)));
  }
  vec2 qm = q;
  float lidMask = 0., lash = 0., shade = 0.; vec2 lidSrc = q;
  for (int i = 0; i < 2; i++) {
    vec4 E = uEyes[pi * 2 + i];
    if (E.w < .5) continue;
    vec2 d = qm - E.xy; float r = length(d) / E.z;
    float lid = i == 0 ? uLid.x : uLid.y;
    float inside = smoothstep(1.2, 1.1, r);
    float edge = E.y - 1.22 * E.z + lid * 2.4 * E.z + lid * .28 * E.z * (1. - pow(d.x / E.z, 2.));
    if (lid > .01 && inside > 0.) {
      float m = inside * smoothstep(edge + 1.4, edge - 1.4, qm.y);
      if (m > lidMask) { lidMask = m; lidSrc = qm - vec2(0., 2.2 * E.z); }
      lash = max(lash, inside * smoothstep(2.6, .6, abs(qm.y - edge)) * smoothstep(.0, .12, lid));
      shade = max(shade, inside * smoothstep(edge, edge + 2., qm.y) * smoothstep(edge + 9., edge + 2., qm.y) * smoothstep(.0, .2, lid));
    }
    float low = i == 0 ? uLidLow.x : uLidLow.y;
    float edgeL = E.y + 1.22 * E.z - low * 1.9 * E.z - low * .9 * E.z * (1. - pow(d.x / E.z, 2.));
    if (low > .01 && inside > 0.) {
      float m = inside * smoothstep(edgeL - 1.4, edgeL + 1.4, qm.y);
      if (m > lidMask) { lidMask = m; lidSrc = qm + vec2(0., 2.1 * E.z); }
      lash = max(lash, .55 * inside * smoothstep(2.4, .6, abs(qm.y - edgeL)) * smoothstep(.0, .15, low));
    }
    float f = 1. - smoothstep(.3, .98, r);
    q -= uLook * f;
  }
  vec4 c = tex(pose, q);
  c.rgb *= 1. - .22 * shade;
  if (lidMask > 0.) { vec4 lc = tex(pose, lidSrc); lc.rgb *= .95; c = mix(c, lc, lidMask); }
  c.rgb = mix(c.rgb, vec3(.33, .1, .14) * c.a, .75 * lash);
  if (uMouth > .02 && uMouthSrc > .5) {
    bool open = uMouthSrc < 1.5;
    vec2 Ms = open ? vec2(267., 303.) : vec2(241., 289.), hs = open ? vec2(25., 21.) : vec2(36., 23.);
    vec2 sc = vec2(uMouthW, .35 + .75 * uMouth);
    vec2 sp = Ms + (qm - M) / sc;
    float m = smoothstep(1., .6, length((sp - Ms) / hs)) * smoothstep(.02, .2, uMouth);
    c = mix(c, tex(open ? 1. : 2., sp), m);
  }
  if (cos(uTurn) < 0.) {
    float fm = smoothstep(1., .72, length((qm - vec2(240., 272.)) / vec2(122., 76.)));
    vec4 fur = tex(pose, vec2(qm.x, 318. + (qm.y - 196.) * .72));
    c = mix(c, fur, fm * fur.a);
    c.rgb *= .9;
  }
  return c;
}

vec4 vtex(int i, vec2 q, bool m) {
  if (m) q.x = 480. - q.x;
  if (q.x < 1. || q.y < 1. || q.x > 479. || q.y > 479.) return vec4(0);
  return textureLod(uViews, vec2((float(i) * 480. + q.x) / 2400., q.y / 480.), lod);
}
vec4 view(int k, vec2 q) {
  int idx[9] = int[9](0, 1, 2, 3, 4, 3, 2, 1, 0);
  if (idx[k] == 0) { vec4 a = character(uA, q); if (uMix > .001) a = mix(a, character(uB, q), uMix); return a; }
  return vtex(idx[k], q, k > 4);
}
vec4 renderReal(vec2 p) {
  vec2 F = vec2(240., 462.);
  vec2 q = p + vec2(-uShift, uLift);
  q = F + (q - F) / uSq;
  float h = clamp((F.y - q.y) / 390., 0., 1.);
  q = F + rot(q - F, -uBend * pow(h, 1.4));
  float ang[9] = float[9](0., 40., 80., 135., 180., 225., 280., 320., 360.);
  float a = mod(degrees(uTurn), 360.);
  int k = 0;
  for (int i = 0; i < 8; i++) if (a >= ang[i]) k = i;
  float t = (a - ang[k]) / (ang[k + 1] - ang[k]);
  vec2 qa = q, qb = q;
  float s = 1. - .1 * sin(3.14159 * t);
  qa.x = 240. + (q.x - 240.) / s + t * 10.;
  qb.x = 240. + (q.x - 240.) / s - (1. - t) * 10.;
  return mix(view(k, qa), view(k + 1, qb), smoothstep(.3, .7, t));
}

vec4 render(vec2 p) {
  if (uReal > .5) return renderReal(p);
  vec2 F = vec2(240., 462.);
  vec2 q = p + vec2(-uShift, uLift);
  float c = cos(uTurn), sx = max(abs(c), .42);
  q.x = 240. + (q.x - 240.) / sx;
  if (c < 0.) q.x = 480. - q.x;
  float side = clamp((q.x - 240.) / 130., -1., 1.);
  q = F + (q - F) / uSq;
  float h = clamp((F.y - q.y) / 390., 0., 1.);
  q = F + rot(q - F, -uBend * pow(h, 1.4));
  q.x = 240. + (q.x - 240.) / (1. + uGulp.y * .08 * exp(-pow((q.y - uGulp.x) / 24., 2.)));
  vec4 a = character(uA, q);
  if (uMix > .001) a = mix(a, character(uB, q), uMix);
  a.rgb *= 1. - .22 * abs(sin(uTurn)) * (.5 + .5 * side * sign(sin(uTurn)) * sign(c + .0001));
  return a;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uScale - uOff;
  lod = uLod;
  if (uBlur < .5) { o = render(p); return; }
  lod = max(uLod, log2(max(uBlur / 6. * uTexel, 1.)));
  vec4 acc = vec4(0);
  for (int k = -3; k <= 3; k++) acc += render(p + vec2(float(k) * uBlur / 6., 0.));
  o = acc / 7.;
}`;
