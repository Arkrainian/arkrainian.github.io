// A Schwarzschild black hole, ray traced per pixel. Units: Schwarzschild radius = 1.
// Each ray obeys the null geodesic equation in its orbital plane, written as an
// acceleration: a = -3/2 h^2 r_vec / r^5, with h the conserved angular momentum.
export const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export const fragmentShader = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec3 uPos;
uniform mat3 uCam;
uniform vec2 uShift;
uniform float uAspect, uTan, uTime, uSky, uFade;
uniform sampler2D uStars;

const float R_IN = 2.7;
const float R_OUT = 9.5;
const float PI = 3.14159265;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p, float wrap) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, wrap), x1 = mod(i.x + 1.0, wrap);
  return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x),
             mix(hash(vec2(x0, i.y + 1.0)), hash(vec2(x1, i.y + 1.0)), f.x), f.y);
}

float streaks(float r, float a, float t) {
  // Keplerian shear: inner gas laps outer gas.
  float turn = (a + t * 2.2 / pow(r, 1.5)) / (2.0 * PI);
  float n = noise(vec2(turn * 14.0, r * 3.2), 14.0) * 0.45;
  n += noise(vec2(turn * 26.0, r * 9.0), 26.0) * 0.33;
  n += noise(vec2(turn * 40.0, r * 24.0), 40.0) * 0.22;
  return n;
}

vec4 disk(vec3 p, vec3 dir) {
  float r = length(p.xz);
  if (r < R_IN || r > R_OUT) return vec4(0.0);
  float a = atan(p.z, p.x);
  // Two phases crossfade so the shear never winds up into noise.
  float cyc = uTime / 40.0, f0 = fract(cyc), f1 = fract(cyc + 0.5);
  float n = mix(streaks(r, a, f0 * 40.0), streaks(r, a + 2.0, f1 * 40.0), abs(2.0 * f0 - 1.0));
  float edge = smoothstep(R_IN, R_IN + 0.7, r) * smoothstep(R_OUT, R_OUT - 5.0, r);
  float dens = edge * smoothstep(0.22, 0.78, n);

  // Orbital speed of a circular orbit, then Doppler and gravitational shift.
  float beta = sqrt(0.5 / (r - 1.0));
  vec3 vel = normalize(vec3(p.z, 0.0, -p.x));
  float g = sqrt(1.0 - 1.0 / r) * sqrt(1.0 - beta * beta) / (1.0 + beta * dot(vel, dir));
  float temp = pow(R_IN / r, 0.75) * g;
  vec3 col = mix(vec3(0.62, 0.20, 0.06), vec3(1.0, 0.62, 0.30), smoothstep(0.25, 0.7, temp));
  col = mix(col, vec3(1.0, 0.93, 0.84), smoothstep(0.65, 1.15, temp));
  col = mix(col, vec3(0.80, 0.89, 1.0), smoothstep(1.15, 1.7, temp));
  float glow = pow(g, 3.0) * pow(R_IN / r, 1.6) * 3.4;
  return vec4(col * glow * (0.25 + dens), clamp(dens * 1.15, 0.0, 0.94));
}

vec3 stars(vec3 d) {
  vec2 uv = vec2(atan(d.z, d.x) / (2.0 * PI) + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5);
  vec3 c = texture2D(uStars, uv).rgb;
  c = pow(c, vec3(2.3)) * 1.15;
  // Crisp points on top of the panorama, which is soft at this field of view.
  vec3 q = d * 90.0, id = floor(q), f = fract(q) - 0.5;
  float h = hash(id.xy + id.z * 17.3);
  if (h > 0.972) {
    float s = smoothstep(0.12, 0.0, length(f - (vec3(hash(id.yz), hash(id.zx), hash(id.xy)) - 0.5) * 0.6));
    c += s * mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.86, 0.7), hash(id.zy)) * (h - 0.972) * 38.0;
  }
  return c * uSky;
}

void main() {
  vec2 ndc = (vUv * 2.0 - 1.0 - uShift) * vec2(uAspect, 1.0) * uTan;
  vec3 dir = normalize(uCam * vec3(ndc, -1.0));
  vec3 p = uPos, v = dir;
  vec3 col = vec3(0.0);
  float trans = 1.0;
  vec3 hv = cross(p, v);
  float h2 = dot(hv, hv);
  bool caught = false;

  // Straight-line skip to the region where bending matters.
  float b = dot(p, v), c = dot(p, p) - 196.0;
  if (c > 0.0) {
    float disc = b * b - c;
    if (disc > 0.0 && b < 0.0) p += v * (-b - sqrt(disc));
    else { gl_FragColor = vec4(stars(v) * uFade, 1.0); return; }
  }

  for (int i = 0; i < 150; i++) {
    float r2 = dot(p, p), r = sqrt(r2);
    if (r < 1.01) { caught = true; break; }
    if (r2 > 200.0 && dot(p, v) > 0.0) break;
    float dt = clamp(0.085 * r, 0.03, 0.9);
    // Do not step over the thin disk at a coarse stride.
    vec3 a0 = -1.5 * h2 * p / (r2 * r2 * r);
    vec3 np = p + v * dt + 0.5 * a0 * dt * dt;
    float nr2 = dot(np, np);
    vec3 a1 = -1.5 * h2 * np / (nr2 * nr2 * sqrt(nr2));
    vec3 nv = v + 0.5 * (a0 + a1) * dt;
    if (p.y * np.y < 0.0) {
      vec3 hit = mix(p, np, p.y / (p.y - np.y));
      vec4 d = disk(hit, normalize(nv));
      col += trans * d.rgb * d.a;
      trans *= 1.0 - d.a;
      if (trans < 0.02) break;
    }
    p = np; v = nv;
  }
  if (!caught) col += trans * stars(normalize(v));
  // Filmic shoulder.
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 1.35)) * uFade;
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
  gl_FragColor = vec4(col, 1.0);
}`;
