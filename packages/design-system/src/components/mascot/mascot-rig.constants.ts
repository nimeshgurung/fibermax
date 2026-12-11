export const RIG_ART = 480;
export const RIG_MARGIN = 0.14;

type Vec2 = readonly [number, number];
type Vec4 = readonly [number, number, number, number];

type PoseMarks = {
  eyes: readonly [Vec4, Vec4];
  ears: readonly [Vec4, Vec4];
  earLength: Vec2;
  mouth: Vec2;
};

export const RIG_MARKS: readonly [PoseMarks, ...PoseMarks[]] = [
  {
    eyes: [
      [198, 263, 31, 1],
      [282, 263, 31, 1],
    ],
    ears: [
      [172, 186, -0.55, -0.83],
      [302, 186, 0.52, -0.85],
    ],
    earLength: [120, 120],
    mouth: [240, 301],
  },
  {
    eyes: [
      [222, 254, 32, 1],
      [307, 251, 30, 1],
    ],
    ears: [
      [178, 186, -0.55, -0.83],
      [292, 186, 0.47, -0.88],
    ],
    earLength: [120, 120],
    mouth: [267, 303],
  },
  {
    eyes: [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    ears: [
      [188, 188, -0.5, -0.86],
      [292, 188, 0.53, -0.85],
    ],
    earLength: [120, 120],
    mouth: [241, 288],
  },
  {
    eyes: [
      [214, 268, 29, 1],
      [298, 270, 27, 1],
    ],
    ears: [
      [178, 182, -0.94, 0.33],
      [300, 182, 0.94, 0.33],
    ],
    earLength: [140, 140],
    mouth: [252, 309],
  },
];

export const RIG_SHADER = `
uniform shader atlas;
uniform float uTile; uniform float uScale; uniform float uOff;
uniform float uPose; uniform float uBend; uniform float uMouth; uniform float uPuff;
uniform vec2 uEar; uniform vec2 uLook; uniform float uLid; uniform vec2 uGulp;
uniform vec4 uEye0; uniform vec4 uEye1; uniform vec4 uEar0; uniform vec4 uEar1;
uniform vec2 uEarLen; uniform vec2 uMouthAt;

float ss(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0., 1.);
  return t * t * (3. - 2. * t);
}
vec2 rot(vec2 v, float a) {
  float c = cos(a); float s = sin(a);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}
vec4 tex(float pose, vec2 q) {
  float s = uTile / 480.;
  vec2 at = clamp(q, vec2(2.), vec2(478.));
  float inside = step(2., q.x) * step(2., q.y) * step(q.x, 478.) * step(q.y, 478.);
  return atlas.eval(vec2(pose * uTile + at.x * s, at.y * s)) * inside;
}
vec2 earWarp(vec2 q, vec4 e, float L, float turn) {
  vec2 v = q - e.xy;
  float al = dot(v, e.zw); float len = max(length(v), .001);
  float hd = length((q - vec2(240., 330.)) / vec2(118., 160.));
  float w = ss(-.05 * L, .8 * L, al) * ss(.25, .65, al / len) * ss(.9, 1.06, hd) * ss(e.y + 150., e.y + 115., q.y);
  float th = clamp(turn, -.45, .45) * w;
  th *= ss(.25, .65, dot(rot(v, -th), e.zw) / len);
  return e.xy + rot(v, -th);
}
half4 main(vec2 xy) {
  vec2 F = vec2(240., 462.);
  vec2 q = xy / uScale - vec2(uOff);
  float h = clamp((F.y - q.y) / 390., 0., 1.);
  q = F + rot(q - F, -uBend * pow(h, 1.4));
  float gy = (q.y - uGulp.x) / 24.;
  q.x = 240. + (q.x - 240.) / (1. + uGulp.y * .08 * exp(-gy * gy));
  q = earWarp(q, uEar0, uEarLen.x, -uEar.x);
  q = earWarp(q, uEar1, uEarLen.y, uEar.y);
  for (int i = 0; i < 2; i++) {
    vec2 C = uMouthAt + vec2(i == 0 ? -38. : 38., 6.);
    vec2 d = q - C;
    q = C + d * (1. - uPuff * .2 * exp(-dot(d, d) / 1152.));
  }
  vec2 qm = q;
  float lidMask = 0.; float lash = 0.; float shade = 0.; vec2 lidSrc = q;
  for (int i = 0; i < 2; i++) {
    vec4 E = i == 0 ? uEye0 : uEye1;
    if (E.w > .5) {
      vec2 d = qm - E.xy;
      float r = length(d) / E.z; float nx = d.x / E.z;
      float inside = ss(1.2, 1.1, r);
      float cover = ss(1.5, 1.12, r);
      vec2 fur = vec2(mix(E.x, 240., .5), 372.) + d;
      float edge = E.y - 1.22 * E.z + uLid * 2.4 * E.z + uLid * .28 * E.z * (1. - nx * nx);
      if (uLid > .01 && cover > 0.) {
        float m = cover * ss(edge + 1.4, edge - 1.4, qm.y);
        if (m > lidMask) { lidMask = m; lidSrc = fur; }
        float shut = E.y + E.z * (.15 + .3 * (1. - nx * nx));
        lash = max(lash, inside * ss(2.6, .6, abs(qm.y - edge)) * ss(0., .12, uLid));
        lash = max(lash, ss(3.4, 1.2, abs(qm.y - shut)) * ss(.95, .7, abs(nx)) * ss(.55, .9, uLid));
        shade = max(shade, inside * ss(edge, edge + 2., qm.y) * ss(edge + 9., edge + 2., qm.y) * ss(0., .2, uLid));
      }
      q -= uLook * (1. - ss(.3, .98, r));
    }
  }
  vec4 c = tex(uPose, q);
  c.rgb *= 1. - .22 * shade;
  if (lidMask > 0.) {
    vec4 lc = tex(uPose, lidSrc);
    lc.rgb *= .95;
    c = mix(c, lc, lidMask);
  }
  c.rgb = mix(c.rgb, vec3(.33, .1, .14) * c.a, .75 * lash);
  if (uMouth > .02) {
    vec2 Ms = vec2(267., 303.);
    vec2 sp = Ms + (qm - uMouthAt) / vec2(.9, .35 + .75 * uMouth);
    float m = ss(1., .6, length((sp - Ms) / vec2(25., 21.))) * ss(.02, .2, uMouth);
    c = mix(c, tex(1., sp), m);
  }
  return half4(c);
}`;
