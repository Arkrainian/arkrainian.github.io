import {
  ACESFilmicToneMapping, AdditiveBlending, Box3, BufferAttribute, Color, ConeGeometry, DirectionalLight,
  DoubleSide, Group, LinearFilter, MathUtils, Matrix3, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  OrthographicCamera, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, ShaderMaterial,
  SphereGeometry, BackSide, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { fragmentShader, vertexShader } from './blackHole.glsl.js';

const { clamp, degToRad: rad, smoothstep } = MathUtils;

// Interpolate keyframes [p, ...values] with smooth easing between stops.
function track(keys, p) {
  if (p <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i];
      const t = smoothstep(p, a[0], b[0]);
      return a.slice(1).map((v, k) => v + (b[k + 1] - v) * t);
    }
  }
  return keys[keys.length - 1].slice(1);
}

// p, distance (Schwarzschild radii), elevation°, azimuth°, screen shift x, y
const HOLE = [
  [0.00, 21.0, 7, 0, 0.40, 0.26],
  [0.26, 25.0, 4, 26, 0.12, 0.44],
  [0.36, 25.0, 3, 34, 0.10, 0.44],
  [0.52, 24.0, -6, 60, -0.10, 0.44],
  [0.62, 23.0, -5, 68, -0.08, 0.42],
  [0.76, 12.0, 9, 96, 0, 0.02],
  [0.88, 7.0, 20, 118, 0, 0],
  [1.00, 1.55, 52, 150, 0, 0],
];
// p, x, y, scale, pitch°, yaw°, roll° (x and y are fractions of the visible half-frame)
const F22 = [
  [0.00, 0.52, -0.42, 3.4, 18, 122, 28],
  [0.12, 0.50, -0.32, 3.9, 24, 118, 34],
  [0.26, 0.46, -0.06, 5.3, 34, 52, 12],
  [0.36, 0.42, -0.02, 5.3, 40, 34, 24],
  [0.45, -1.9, 0.9, 5.0, 24, 60, 60],
];
const SU57 = [
  [0.38, -2.1, -1.1, 5.0, 30, -60, -50],
  [0.51, -0.48, -0.16, 6.2, 38, -42, -14],
  [0.61, -0.42, -0.12, 6.0, 42, -26, -26],
  [0.71, -0.12, -0.16, 1.7, 12, -4, 10],
  [0.77, 0.0, 0.02, 0.03, 2, 0, 60],
];

function environment(renderer) {
  // A dark hangar with one long warm strip (the disk) and a cold one opposite.
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(10, 16, 16), new ShaderMaterial({
    side: BackSide,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 d; void main(){ vec3 n = normalize(d);
      vec3 c = mix(vec3(.012,.016,.022), vec3(.10,.125,.16), smoothstep(-.3,1.,n.y));
      c += vec3(1.0,.62,.34) * 5. * exp(-pow((n.y-.12)*7.,2.)) * smoothstep(.1,.9,-n.z*.6+n.x*.7);
      c += vec3(.45,.62,.9) * 2.2 * exp(-pow((n.y-.35)*5.,2.)) * smoothstep(.2,1.,-n.x);
      gl_FragColor = vec4(c,1.); }`,
  })));
  const pm = new PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return tex;
}

function normalise(root, spec) {
  // Put the airframe at the origin, unit length, nose along -Z, up +Y.
  const inner = new Group();
  inner.add(root);
  inner.rotation.set(...spec.rotation);
  inner.updateMatrixWorld(true);
  const box = new Box3().setFromObject(inner);
  const size = box.getSize(new Vector3()), mid = box.getCenter(new Vector3());
  const outer = new Group();
  outer.add(inner);
  inner.position.sub(mid);
  outer.scale.setScalar(1 / size.z);
  outer.updateMatrixWorld(true);
  return { outer, inner };
}

const CAMO = /* glsl */ `
  float cHash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
  float cNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+vec2(1,1)),f.x),f.y); }`;

function paintSu57(outer) {
  // The model ships unpainted. This is the Su-57's blocky "pixel" scheme.
  const skin = new MeshStandardMaterial({ roughness: 0.46, metalness: 0.45, side: DoubleSide });
  skin.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBody; varying vec3 vBody;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBody = aBody;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBody;${CAMO}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 cell = floor(vBody.xz / .0105) * .0105;
        float n = cNoise(cell*9.+3.)*.68 + cNoise(cell*24.)*.32 + (cHash(cell*91.)-.5)*.10;
        vec3 paint = mix(vec3(.34,.40,.46), vec3(.13,.18,.24), step(.47, n));
        paint = mix(paint, vec3(.05,.075,.11), step(.62, n));
        diffuseColor.rgb = paint;`);
  };
  const glass = new MeshPhysicalMaterial({ color: 0x1a1208, metalness: 0.9, roughness: 0.08, clearcoat: 1 });
  const v = new Vector3(), m = new Matrix4();
  outer.traverse((o) => {
    if (!o.isMesh) return;
    const pos = o.geometry.attributes.position, body = new Float32Array(pos.count * 3);
    m.copy(o.matrixWorld);
    for (let i = 0; i < pos.count; i++) v.fromBufferAttribute(pos, i).applyMatrix4(m).toArray(body, i * 3);
    o.geometry.setAttribute('aBody', new BufferAttribute(body, 3));
    o.material = /02/.test(o.material.name) ? glass : skin;
  });
}

function burner(x, y, z, r, len) {
  const geo = new ConeGeometry(r, len, 20, 1, true);
  geo.translate(0, len / 2, 0);
  geo.rotateX(Math.PI / 2);
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    uniforms: { uT: { value: 0 }, uLen: { value: len } },
    vertexShader: 'varying float k; varying vec3 n; varying vec3 e; uniform float uLen; void main(){ k = position.z/uLen; vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); e = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: `varying float k; varying vec3 n; varying vec3 e; uniform float uT;
      void main(){ float core = pow(abs(dot(n,e)),1.6); float shock = .72+.28*sin(k*42.-uT*26.);
      float a = core*pow(1.-k,1.7)*shock; vec3 c = mix(vec3(.62,.74,1.),vec3(1.,.5,.2),smoothstep(0.,.55,k));
      gl_FragColor = vec4(c*a*1.5, a); }`,
  });
  const m = new Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
}

// Sizes in bytes, so progress is right even when the server omits Content-Length.
const FILES = { '/space/milky-way.webp': 1204504, '/models/f22.glb': 473488, '/models/su57.glb': 435420 };

function downloader(onProgress) {
  const got = {};
  const total = Object.values(FILES).reduce((a, b) => a + b);
  const report = () => onProgress?.(Object.values(got).reduce((a, b) => a + b, 0) / total);
  return async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    const reader = res.body.getReader(), chunks = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
      got[url] = Math.min(size, FILES[url]);
      report();
    }
    return new Blob(chunks);
  };
}

export function createFlight(canvas, { reducedMotion = false, onProgress, onReady } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.autoClear = false;

  // Pass 1: the black hole, at reduced resolution. Pass 2: copy up. Pass 3: aircraft.
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new PlaneGeometry(2, 2);
  const u = {
    uPos: { value: new Vector3() }, uCam: { value: new Matrix3() }, uShift: { value: new Vector2() },
    uAspect: { value: 1 }, uTan: { value: 0.4 }, uTime: { value: 12 }, uSky: { value: 0 }, uFade: { value: 1 },
    uStars: { value: null },
  };
  const holeScene = new Scene();
  holeScene.add(new Mesh(quad, new ShaderMaterial({ vertexShader, fragmentShader, uniforms: u, depthTest: false, toneMapped: false })));
  const target = new WebGLRenderTarget(4, 4, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  const copyScene = new Scene();
  copyScene.add(new Mesh(quad, new ShaderMaterial({
    vertexShader, uniforms: { t: { value: target.texture } }, depthTest: false, depthWrite: false, toneMapped: false,
    fragmentShader: 'varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); }',
  })));

  const air = new Scene();
  air.environment = environment(renderer);
  const cam = new PerspectiveCamera(24, 1, 0.1, 60);
  cam.position.z = 16;
  const warm = new DirectionalLight(new Color(1, 0.74, 0.5), 3.2);
  const cold = new DirectionalLight(new Color(0.55, 0.7, 1), 1.5);
  cold.position.set(-4, 5, 3);
  air.add(warm, cold);

  const jets = {};
  const burners = [];
  let disposed = false, w = 1, h = 1, scale = 0.62, goal = 0, p = 0, visible = true, raf = 0, last = 0, slow = 0, frames = 0;
  const pointer = new Vector2(), drift = new Vector2();

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const download = downloader(onProgress);
  const model = async (url) => loader.parseAsync(await (await download(url)).arrayBuffer(), '');
  const jobs = [
    download('/space/milky-way.webp').then(async (blob) => {
      const src = URL.createObjectURL(blob);
      const t = await new TextureLoader().loadAsync(src);
      URL.revokeObjectURL(src);
      t.wrapS = RepeatWrapping; t.minFilter = LinearFilter; t.generateMipmaps = false;
      u.uStars.value = t;
    }),
    model('/models/f22.glb').then(({ scene }) => {
      const { outer } = normalise(scene, { rotation: [0, Math.PI, 0] });
      scene.traverse((o) => { if (o.isMesh) { o.material.envMapIntensity = 1.35; if (o.material.map) o.material.color.setRGB(0.80, 0.83, 0.88); if (o.material.map) o.material.map.colorSpace = SRGBColorSpace; } });
      jets.f22 = new Group().add(outer);
      [-0.036, 0.036].forEach((x) => { const b = burner(x, 0.0, 0.40, 0.026, 0.42); burners.push(b); jets.f22.add(b); });
      air.add(jets.f22);
    }),
    model('/models/su57.glb').then(({ scene }) => {
      const { outer } = normalise(scene, { rotation: [0, Math.PI, 0] });
      paintSu57(outer);
      jets.su57 = new Group().add(outer);
      [-0.075, 0.075].forEach((x) => { const b = burner(x, 0.0, 0.42, 0.026, 0.42); burners.push(b); jets.su57.add(b); });
      air.add(jets.su57);
    }),
  ];
  Promise.allSettled(jobs).then(() => { if (!disposed) onReady?.(); });

  function resize() {
    w = canvas.clientWidth || 1; h = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    target.setSize(Math.max(2, Math.round(w * scale)), Math.max(2, Math.round(h * scale)));
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    u.uAspect.value = w / h;
  }

  const place = (jet, keys, t, from, to) => {
    if (!jet) return;
    jet.visible = p >= from && p <= to;
    if (!jet.visible) return;
    const [x, y, s, pitch, yaw, roll] = track(keys, p);
    const halfH = Math.tan(rad(cam.fov / 2)) * cam.position.z, halfW = halfH * cam.aspect;
    const tall = cam.aspect < 0.9;
    // On a phone the copy sits below, so the aircraft flies in the upper half.
    const on = Math.abs(x) < 0.9;
    jet.position.set(x * halfW * (tall && on ? 0.15 : 1), (y + (tall ? 0.3 + 0.24 * (1 - smoothstep(p, 0, 0.2)) : 0)) * halfH, 0);
    jet.scale.setScalar(s * clamp(cam.aspect / 1.5, tall ? 0.44 : 0.62, 1.15));
    const sway = reducedMotion ? 0 : 1;
    jet.rotation.set(
      rad(pitch + drift.y * 5 + sway * Math.sin(t * 0.7) * 1.2),
      rad(yaw + drift.x * 8),
      rad(roll + sway * Math.sin(t * 0.5) * 2.2), 'XYZ');
  };

  const fwd = new Vector3(), right = new Vector3(), up = new Vector3();
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    p += (goal - p) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 6));
    drift.lerp(pointer, 1 - Math.exp(-dt * 3));
    if (!reducedMotion) u.uTime.value += dt;
    const t = u.uTime.value;

    const [dist, el, az, sx, sy] = track(HOLE, p);
    const tall = w / h < 0.9;
    const D = dist * (tall ? 1 + 0.5 * smoothstep(dist, 5, 14) : 1);
    const e = rad(el + drift.y * 1.2), a = rad(az + drift.x * 2.5);
    u.uPos.value.set(D * Math.cos(e) * Math.sin(a), D * Math.sin(e), D * Math.cos(e) * Math.cos(a));
    fwd.copy(u.uPos.value).normalize();
    right.set(0, 1, 0).cross(fwd).normalize();
    up.copy(fwd).cross(right);
    // A slight dutch tilt, like a camera ship in a bank.
    const tilt = rad(-14 * (1 - smoothstep(p, 0.62, 0.76)));
    const r2 = right.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(up, Math.sin(tilt));
    const u2 = up.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(right, -Math.sin(tilt));
    u.uCam.value.set(r2.x, u2.x, fwd.x, r2.y, u2.y, fwd.y, r2.z, u2.z, fwd.z);
    u.uShift.value.set(tall ? sx * 0.4 : sx, tall ? sy + 0.12 : sy);
    u.uSky.value += ((u.uStars.value ? 1 : 0) - u.uSky.value) * Math.min(1, dt * 2);
    u.uFade.value = 1 - smoothstep(p, 0.93, 1);

    warm.position.set(sx * 9, 2 + sy * 6, -2.5);
    place(jets.f22, F22, t, 0, 0.449);
    place(jets.su57, SU57, t + 3, 0.381, 0.769);
    burners.forEach((b) => { b.material.uniforms.uT.value = t; });

    renderer.setRenderTarget(target);
    renderer.render(holeScene, flat);
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(copyScene, flat);
    renderer.clearDepth();
    renderer.render(air, cam);

    // Trade black hole resolution for frame rate on slower machines.
    if (++frames > 20 && dt > 0.028) slow++;
    if (frames % 60 === 0) {
      if (slow > 25 && scale > 0.3) { scale *= 0.8; resize(); }
      slow = 0;
    }
    schedule();
  }
  function schedule() { if (!raf && visible && !disposed) raf = requestAnimationFrame(frame); }

  const onPointer = (ev) => {
    if (reducedMotion || ev.pointerType === 'touch') return;
    pointer.set(ev.clientX / window.innerWidth - 0.5, ev.clientY / window.innerHeight - 0.5);
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  schedule();

  return {
    setProgress(v) { goal = clamp(v, 0, 1); schedule(); },
    setVisible(v) { visible = v; if (v) schedule(); },
    distanceAt: (v) => track(HOLE, v)[0],
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      u.uStars.value?.dispose();
      air.environment?.dispose();
      [air, holeScene, copyScene].forEach((s) => s.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.dispose();
        o.material.map?.dispose();
        o.material.dispose();
      }));
      target.dispose();
      renderer.dispose();
    },
  };
}
