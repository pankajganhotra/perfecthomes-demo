// Perfect Homes concept hero: a procedural modern villa, lit by a live sun.
// Everything is drawn in code (no model or texture licences). Lazy loaded after first paint.
import * as THREE from 'three';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

// Sky and light stops by clock hour: zenith, horizon, sun colour, sun intensity, ambient sky, ambient ground, window glow
const C = (h) => new THREE.Color(h);
const STOPS = [
  [5.5, C('#1b2440'), C('#e9916b'), C('#ffb58a'), 0.9, C('#5b6b95'), C('#2a2f3c'), 0.9],
  [7.5, C('#5f93d1'), C('#f6c9a0'), C('#ffd9b0'), 2.6, C('#a7c4e6'), C('#6d6a58'), 0.35],
  [12, C('#2f72c4'), C('#bcd9f2'), C('#fff6e8'), 3.2, C('#b9d6f4'), C('#8a8a70'), 0.0],
  [16.5, C('#3f78c0'), C('#f3d9b4'), C('#ffe2b4'), 3.4, C('#b4cff0'), C('#8c836a'), 0.05],
  [18.2, C('#3b5a9a'), C('#ffa86b'), C('#ffa25a'), 2.6, C('#9aa8d4'), C('#7a604c'), 0.7],
  [19.4, C('#1f2a52'), C('#e0705a'), C('#ff7d4d'), 1.1, C('#6a72a6'), C('#3a3140'), 1.0],
  [21, C('#080d1f'), C('#25305a'), C('#8da2ff'), 0.0, C('#27335e'), C('#151a2a'), 1.0],
];
export const HOURS = [5.5, 21];

function sample(h) {
  h = clamp(h, STOPS[0][0], STOPS.at(-1)[0]);
  let i = 0;
  while (i < STOPS.length - 2 && h > STOPS[i + 1][0]) i++;
  const a = STOPS[i], b = STOPS[i + 1], t = smooth(clamp((h - a[0]) / (b[0] - a[0])));
  return {
    zen: a[1].clone().lerp(b[1], t), hor: a[2].clone().lerp(b[2], t), sun: a[3].clone().lerp(b[3], t),
    si: lerp(a[4], b[4], t), hemiS: a[5].clone().lerp(b[5], t), hemiG: a[6].clone().lerp(b[6], t), glow: lerp(a[7], b[7], t),
  };
}

// Sun path: rises east (+x), peaks south, sets west (-x). Night: moon low in the east.
function sunDir(h) {
  const k = clamp((h - 6) / 13);                // 6:00 .. 19:00
  const el = Math.sin(k * Math.PI) * 1.15;      // radians above horizon
  const az = lerp(-0.2, Math.PI + 0.2, k);      // sweep
  const e = Math.max(el, 0.04);
  return new THREE.Vector3(Math.cos(az) * Math.cos(e) * -1, Math.sin(e), Math.sin(az) * Math.cos(e) * 0.7 + 0.45).normalize();
}

const SKY_V = `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const SKY_F = `varying vec3 vP; uniform vec3 zen; uniform vec3 hor; uniform vec3 sunC; uniform vec3 sunD; uniform float night; uniform float cloud;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
void main(){
  float y = clamp(vP.y, 0.0, 1.0);
  vec3 col = mix(hor, zen, pow(y, 0.55));
  float d = max(dot(normalize(vP), normalize(sunD)), 0.0);
  col += sunC * (pow(d, 600.0) * 3.0 + pow(d, 48.0) * 0.45 + pow(d, 6.0) * 0.14);
  // stars
  vec2 g = floor(vP.xz / (0.012 + y * 0.02) * 1.0 + vP.y * 90.0);
  float s = step(0.9965, h21(floor(vec2(atan(vP.z, vP.x) * 260.0, vP.y * 260.0))));
  col += vec3(0.9, 0.95, 1.0) * s * night * smoothstep(0.08, 0.4, y);
  // soft clouds
  vec2 q = vP.xz / (vP.y + 0.35) * 1.6;
  float n = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { vec2 f = floor(q), u = fract(q); u = u*u*(3.0-2.0*u);
    float v = mix(mix(h21(f), h21(f+vec2(1,0)), u.x), mix(h21(f+vec2(0,1)), h21(f+vec2(1,1)), u.x), u.y); n += v * a; a *= 0.5; q *= 2.0; }
  float cl = smoothstep(0.55, 0.85, n) * smoothstep(0.02, 0.3, y) * cloud;
  col = mix(col, mix(hor, vec3(1.0), 0.55) * (0.55 + 0.45 * (1.0 - night)), cl * 0.55);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function createScene(canvas, { mobile = false, onFrame } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 600);

  // ---- sky
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunD: { value: new THREE.Vector3(0, 1, 0) }, night: { value: 0 }, cloud: { value: 1 } },
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), skyMat);
  scene.add(sky);
  scene.fog = new THREE.Fog('#bcd9f2', 70, 300);

  // ---- lights
  const hemi = new THREE.HemisphereLight('#ffffff', '#887766', 1.0); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffffff', 3);
  sun.castShadow = true;
  const SM = mobile ? 1024 : 2048;
  sun.shadow.mapSize.set(SM, SM);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 120 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const pool = new THREE.PointLight('#5fd0ff', 0, 14, 1.6); pool.position.set(7.5, 0.3, 5.5); scene.add(pool);
  const hall = new THREE.PointLight('#ffc27a', 0, 16, 1.5); hall.position.set(-2, 2, 2); scene.add(hall);

  // ---- materials
  const M = (o) => new THREE.MeshStandardMaterial(o);
  const plaster = M({ color: '#efeae0', roughness: 0.92 });
  const concrete = M({ color: '#b9b4aa', roughness: 0.95 });
  const timber = M({ color: '#9a6a43', roughness: 0.8 });
  const dark = M({ color: '#1a1d21', roughness: 0.55, metalness: 0.4 });
  const stone = M({ color: '#a69f92', roughness: 1 });
  const grass = M({ color: '#7d8f55', roughness: 1 });
  const glass = M({ color: '#a9cbd8', roughness: 0.03, metalness: 0.5, transparent: true, opacity: 0.28 });
  const inside = M({ color: '#2a3034', roughness: 0.9 });
  const water = M({ color: '#2aa7c9', roughness: 0.05, metalness: 0.2, emissive: '#0b5a78', emissiveIntensity: 0.15 });
  const glowMat = new THREE.MeshBasicMaterial({ color: '#ffb866', transparent: true, opacity: 0, fog: false });
  const leaf = M({ color: '#ffffff', roughness: 1 });
  const leaf2 = M({ color: '#ffffff', roughness: 1 });
  const shrubA = M({ color: '#5c8446', roughness: 1 }), shrubB = M({ color: '#47703d', roughness: 1 });
  const lampMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, fog: false });

  const add = (g, m, x, y, z, w, h, d, cast = true, recv = true, parent = scene) => {
    const o = new THREE.Mesh(g, m); o.scale.set(w, h, d); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = recv; parent.add(o); return o;
  };
  const box = new THREE.BoxGeometry(1, 1, 1);
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 10);

  // ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(380, 48), grass); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  add(box, stone, 0, 0.03, 12.5, 60, 0.06, 9, false);               // forecourt paving
  add(box, M({ color: '#4b4d52', roughness: 1 }), 0, 0.02, 24, 120, 0.05, 7, false); // road
  for (let i = -5; i <= 5; i++) add(box, M({ color: '#d8d2c4', roughness: 1 }), i * 10, 0.05, 24, 4, 0.02, 0.18, false);

  // house
  const house = new THREE.Group(); scene.add(house);
  add(box, concrete, 0, 0.25, -0.5, 24, 0.5, 14, true, true, house);        // plinth
  add(box, plaster, -3, 2.0, -1.5, 15, 3.0, 9, true, true, house);           // ground volume
  add(box, inside, -3.5, 1.9, 3.01, 8.5, 2.5, 0.02, false, false, house);
  add(box, glowMat, -3.5, 1.9, 3.025, 8.5, 2.5, 0.01, false, false, house);
  add(box, glass, -3.5, 1.9, 3.05, 8.5, 2.5, 0.04, false, false, house);     // glass front lower
  add(box, plaster, 8, 1.6, -0.5, 6, 2.2, 7, true, true, house);             // garage / wing
  add(box, dark, 8, 1.2, 3.02, 4, 1.7, 0.06, false, false, house);           // garage door
  add(box, timber, 8, 1.2, 3.0, 4.4, 1.9, 0.04, false, false, house);
  add(box, plaster, 2, 4.9, -0.5, 12, 3.0, 8.5, true, true, house);          // upper volume (cantilever)
  add(box, inside, 3.5, 4.9, 3.76, 7.5, 2.4, 0.02, false, false, house);
  add(box, glowMat, 3.5, 4.9, 3.775, 7.5, 2.4, 0.01, false, false, house);
  add(box, glass, 3.5, 4.9, 3.8, 7.5, 2.4, 0.04, false, false, house);
  add(box, timber, -3.2, 4.9, 3.8, 0.0 + 2.4, 3.0, 0.15, true, true, house);  // timber panel
  for (let i = 0; i < 14; i++) add(box, timber, -3.9 + i * 0.18, 4.9, 3.95, 0.07, 3.0, 0.3, true, false, house); // fins
  add(box, concrete, 2, 6.55, -0.5, 13.4, 0.35, 9.8, true, true, house);     // roof slab
  add(box, concrete, -3, 3.65, -1.5, 16.4, 0.3, 10.6, true, true, house);    // lower slab
  add(box, concrete, 8, 2.85, -0.5, 7.2, 0.3, 8.6, true, true, house);
  add(box, dark, -9.8, 2.0, 2.5, 0.3, 3.1, 3.5, true, true, house);          // stone-dark side wall
  add(box, glass, -3.5, 1.9, -6.02, 8, 2.5, 0.08, false, false, house);      // rear glass
  for (let i = 0; i < 5; i++) add(box, dark, -7.5 + i * 2.1, 1.9, 3.06, 0.07, 2.6, 0.1, false, false, house); // mullions
  // balcony rail
  add(box, glass, 3.5, 3.95, 4.7, 7.5, 0.9, 0.04, false, false, house);
  add(box, concrete, 3.5, 3.55, 4.4, 7.5, 0.12, 1.2, true, true, house);

  // pool + deck
  add(box, stone, 7.5, 0.04, 8.5, 12, 0.08, 6.5, false, true, house);
  const poolW = add(box, water, 7.5, 0.1, 8.5, 9, 0.04, 3.6, false, true, house);
  add(box, concrete, 7.5, 0.06, 8.5, 9.6, 0.05, 4.2, false, true, house);
  add(box, dark, 7.5, 0.12, 8.5, 9, 0.02, 3.6, false, false).visible = false;

  // boundary wall + gate posts
  add(box, concrete, -22, 0.6, 18, 24, 1.2, 0.35, true, true);
  add(box, concrete, 22, 0.6, 18, 24, 1.2, 0.35, true, true);
  add(box, dark, -8.6, 1.0, 18, 0.5, 2.0, 0.5); add(box, dark, 8.6, 1.0, 18, 0.5, 2.0, 0.5);
  add(box, concrete, -17, 0.6, 0, 0.35, 1.2, 36, true, true); add(box, concrete, 17 + 14, 0.6, 0, 0.35, 1.2, 36, true, true);

  // trees (instanced, deterministic)
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const R = rnd(7);
  const TC = ['#4f7a3a', '#648b3f', '#3e6a3a', '#76913f', '#55803f'].map((c) => new THREE.Color(c));
  const trees = [];
  const spots = [[-14, 12], [-12, 4], [-15, -4], [-8, -11], [6, -12], [14, -9], [20, -4], [23, 5], [34, 8], [-18, 13], [-26, 14], [30, 16], [27, 10], [-24, 4], [-22, -8], [0, -14], [18, -13], [30, -6], [-5, -16]];
  spots.slice(0, mobile ? 12 : 19).forEach(([x, z]) => { trees.push([x, z, 2.2 + R() * 2.4]); });
  const trunkI = new THREE.InstancedMesh(cyl, M({ color: '#5a4332', roughness: 1 }), trees.length);
  const cA = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), leaf, trees.length);
  const cB = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), leaf2, trees.length);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
  trees.forEach(([x, z, h], i) => {
    mtx.compose(v.set(x, h * 0.5, z), q, s.set(0.18 + h * 0.03, h, 0.18 + h * 0.03)); trunkI.setMatrixAt(i, mtx);
    const r = 1.4 + h * 0.5;
    mtx.compose(v.set(x, h + r * 0.55, z), q, s.set(r, r * 0.9, r)); cA.setMatrixAt(i, mtx);
    mtx.compose(v.set(x + r * 0.35, h + r * 1.05, z - r * 0.2), q, s.set(r * 0.7, r * 0.65, r * 0.7)); cB.setMatrixAt(i, mtx);
  });
  trees.forEach((t, i) => { cA.setColorAt(i, TC[i % TC.length]); cB.setColorAt(i, TC[(i + 2) % TC.length].clone().multiplyScalar(1.15)); });
  [trunkI, cA, cB].forEach((m) => { m.castShadow = true; m.receiveShadow = true; scene.add(m); });
  // shrubs along the plinth
  for (let i = 0; i < 9; i++) add(new THREE.IcosahedronGeometry(1, 1), i % 2 ? shrubA : shrubB, -9 + i * 2.6, 0.55, 4.0, 0.9, 0.7, 0.9);

  // garden lamps (glow at dusk)
  const lamps = [];
  for (let i = 0; i < 7; i++) { const l = add(new THREE.SphereGeometry(0.16, 8, 6), lampMat, -10 + i * 3.2, 0.5, 6.6 + (i % 2) * 0.2, 1, 1, 1, false, false); lamps.push(l); add(cyl, dark, -10 + i * 3.2, 0.25, 6.6 + (i % 2) * 0.2, 0.04, 0.5, 0.04); }

  // distant context: a few mid-rise blocks and a ring of trees, kept in the fog
  const nb = new THREE.Group(); scene.add(nb);
  [[-120, -150, 22, 46, 16], [-70, -170, 18, 62, 16], [-20, -180, 16, 40, 14], [95, -150, 20, 54, 16], [150, -110, 18, 38, 16], [-160, -70, 20, 50, 16], [190, -10, 18, 44, 18]].forEach(([x, z, w, h, d], i) => {
    add(box, M({ color: i % 2 ? '#c9c4bb' : '#b7b3ae', roughness: 1 }), x, h / 2, z, w, h, d, false, false, nb);
  });
  const ringN = mobile ? 40 : 90, ring = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), leaf, ringN);
  const RR = rnd(11);
  for (let i = 0; i < ringN; i++) { const a = RR() * Math.PI * 2, r = 85 + RR() * 60, sc = 5 + RR() * 5; mtx.compose(v.set(Math.cos(a) * r, sc * 0.8, Math.sin(a) * r - 10), q, s.set(sc, sc * 0.9, sc)); ring.setMatrixAt(i, mtx); ring.setColorAt(i, TC[i % TC.length]); }
  scene.add(ring);

  // ---- environment map from sky (glass/water reflections)
  const pm = new THREE.PMREMGenerator(renderer);
  const skyOnly = new THREE.Scene(); const skyClone = new THREE.Mesh(sky.geometry, skyMat); skyOnly.add(skyClone);
  let envRT = null;
  function updateEnv() { envRT?.dispose(); envRT = pm.fromScene(skyOnly, 0, 1, 1000, { size: 64 }); scene.environment = envRT.texture; scene.environmentIntensity = 0.5; }

  // ---- time of day
  let hour = 17.5;
  function setTime(h, env = true) {
    hour = h;
    const s = sample(h), d = sunDir(h), night = clamp((h - 19.4) / 1.4);
    skyMat.uniforms.zen.value.copy(s.zen); skyMat.uniforms.hor.value.copy(s.hor); skyMat.uniforms.sunC.value.copy(s.sun);
    skyMat.uniforms.sunD.value.copy(d); skyMat.uniforms.night.value = night;
    scene.fog.color.copy(s.hor).lerp(s.zen, 0.15);
    sun.color.copy(s.sun); sun.intensity = s.si; sun.position.copy(d).multiplyScalar(60); sun.target.position.set(2, 2, 2);
    if (h > 19.6) { sun.color.set('#8da2ff'); sun.intensity = 0.35 * night; }
    hemi.color.copy(s.hemiS); hemi.groundColor.copy(s.hemiG); hemi.intensity = lerp(0.7, 1.0, 1 - night * 0.5);
    const g = s.glow; glowMat.opacity = clamp(g * 0.92); lampMat.opacity = clamp(g * 1.1);
    hall.intensity = g * 220; pool.intensity = g * 70;
    water.emissiveIntensity = 0.12 + g * 0.8;
    renderer.toneMappingExposure = lerp(1.0, 1.25, night) * (h < 7 ? 1.1 : 1);
    if (env) updateEnv();
  }

  // ---- camera path (the flight)
  const PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(46, 24, 52), new THREE.Vector3(30, 14, 42), new THREE.Vector3(14, 6.5, 32), new THREE.Vector3(2, 3.4, 22),
    new THREE.Vector3(-9, 3.0, 18), new THREE.Vector3(-18, 4.2, 15),
  ], false, 'catmullrom', 0.5);
  const LOOK = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 3, 0), new THREE.Vector3(1, 3, 0), new THREE.Vector3(1, 3.2, 2), new THREE.Vector3(0, 3.4, 2), new THREE.Vector3(-1, 3.2, 3), new THREE.Vector3(2, 3, 3),
  ], false, 'catmullrom', 0.5);
  const look = new THREE.Vector3(), pos = new THREE.Vector3();
  let size = { w: 1, h: 1 }, shiftX = 0;
  function pose(u, px = 0, py = 0, shift = 0) {
    PATH.getPoint(clamp(u), pos); LOOK.getPoint(clamp(u), look);
    pos.x += px * 2.2; pos.y += py * 1.2;
    camera.position.copy(pos); camera.lookAt(look);
    camera.fov = lerp(30, 38, smooth(clamp(u * 1.2)));
    const portrait = size.w / size.h < 0.9;
    camera.fov += portrait ? 18 : 0;
    camera.setViewOffset(size.w, size.h, -shift * size.w, 0, size.w, size.h);
    camera.updateProjectionMatrix();
  }
  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    size = { w, h };
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75)); renderer.setSize(w, h, false);
    camera.aspect = w / h;
  }
  new ResizeObserver(resize).observe(canvas); resize();

  const state = { u: 0, px: 0, py: 0, shift: 0 };
  function render() {
    pose(state.u, state.px, state.py, state.shift);
    if (state.wave) { poolW.position.y = 0.1 + Math.sin(performance.now() / 700) * 0.003; }
    renderer.render(scene, camera);
    onFrame?.();
  }
  setTime(hour);
  return { house, renderer, scene, camera, state, setTime, getTime: () => hour, render, resize, pose, dispose() { renderer.dispose(); } };
}
