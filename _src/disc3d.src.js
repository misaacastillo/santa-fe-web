// Disco de freno ventilado en 3D, liviano. Se empaqueta con esbuild en assets/js/disc3d.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, Path, ExtrudeGeometry,
  LatheGeometry, BoxGeometry, CylinderGeometry, TorusGeometry, MeshStandardMaterial, Vector2,
  PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace, DirectionalLight, AmbientLight,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function mountDisc(canvas, opts = {}) {
  const still = !!opts.still;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new AmbientLight(0xffffff, 0.25));
  const key = new DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5); scene.add(key);
  const rim = new DirectionalLight(0xff4a3d, 1.2); rim.position.set(-4, -1, -3); scene.add(rim);

  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 6.2);

  const steel = new MeshStandardMaterial({ color: 0xc9cdd1, metalness: 0.92, roughness: 0.32 });
  const steelDark = new MeshStandardMaterial({ color: 0x6d737a, metalness: 0.85, roughness: 0.55 });
  const hatMat = new MeshStandardMaterial({ color: 0x3a3d42, metalness: 0.7, roughness: 0.6 });
  const red = new MeshStandardMaterial({ color: 0xe62e2e, metalness: 0.25, roughness: 0.38 });

  const disc = new Group();

  // Pista de frenado: dos caras con perforaciones, separadas por aletas (disco ventilado)
  const R = 1.5, r = 0.78, face = 0.07, gap = 0.12;
  const ring = new Shape(); ring.absarc(0, 0, R, 0, Math.PI * 2, false);
  const inner = new Path(); inner.absarc(0, 0, r, 0, Math.PI * 2, true); ring.holes.push(inner);
  const rows = [1.02, 1.2, 1.36];
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * Math.PI * 2;
    rows.forEach((rad, k) => {
      const a = a0 + k * 0.09;
      const h = new Path(); h.absarc(Math.cos(a) * rad, Math.sin(a) * rad, 0.035, 0, Math.PI * 2, true);
      ring.holes.push(h);
    });
  }
  const faceGeo = new ExtrudeGeometry(ring, { depth: face, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 96 });
  const f1 = new Mesh(faceGeo, steel); f1.position.z = gap / 2;
  const f2 = new Mesh(faceGeo, steel); f2.position.z = -gap / 2 - face;
  disc.add(f1, f2);
  const vaneGeo = new BoxGeometry(R - r - 0.06, 0.035, gap);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const v = new Mesh(vaneGeo, steelDark);
    const m = (R + r) / 2;
    v.position.set(Math.cos(a) * m, Math.sin(a) * m, 0);
    v.rotation.z = a + 0.25;
    disc.add(v);
  }

  // Campana central (sombrero) con agujeros de bulones
  const hatProfile = [
    new Vector2(0.3, -0.06), new Vector2(0.8, -0.06), new Vector2(0.8, 0.02),
    new Vector2(0.62, 0.05), new Vector2(0.6, 0.42), new Vector2(0.3, 0.42),
  ];
  const hat = new Mesh(new LatheGeometry(hatProfile, 96), hatMat);
  hat.rotation.x = Math.PI / 2;
  disc.add(hat);
  const cap = new Shape(); cap.absarc(0, 0, 0.6, 0, Math.PI * 2, false);
  const hub = new Path(); hub.absarc(0, 0, 0.3, 0, Math.PI * 2, true); cap.holes.push(hub);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const b = new Path(); b.absarc(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.06, 0, Math.PI * 2, true); cap.holes.push(b);
  }
  const capMesh = new Mesh(new ExtrudeGeometry(cap, { depth: 0.05, bevelEnabled: false, curveSegments: 64 }), hatMat);
  capMesh.position.z = 0.4;
  disc.add(capMesh);

  // Mordaza (caliper) roja, fija: el disco gira debajo
  const caliper = new Group();
  const cs = new Shape();
  const a1 = -0.55, a2 = 0.55, ro = R + 0.16, ri = R - 0.5;
  cs.absarc(0, 0, ro, a1, a2, false);
  cs.absarc(0, 0, ri, a2, a1, true);
  const calGeo = new ExtrudeGeometry(cs, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4, curveSegments: 40 });
  const cal = new Mesh(calGeo, red); cal.position.z = -0.25;
  caliper.add(cal);
  const pin = new Mesh(new CylinderGeometry(0.06, 0.06, 0.7, 24), steelDark);
  pin.rotation.x = Math.PI / 2; pin.position.set(Math.cos(0.42) * (R + 0.05), Math.sin(0.42) * (R + 0.05), 0);
  const pin2 = pin.clone(); pin2.position.set(Math.cos(-0.42) * (R + 0.05), Math.sin(-0.42) * (R + 0.05), 0);
  caliper.add(pin, pin2);
  const bleed = new Mesh(new TorusGeometry(0.05, 0.02, 12, 24), steelDark);
  bleed.position.set(Math.cos(0.1) * (R + 0.1), Math.sin(0.1) * (R + 0.1), 0.3);
  caliper.add(bleed);
  caliper.rotation.z = -0.35;

  const rig = new Group();
  rig.add(disc, caliper);
  rig.rotation.set(-0.42, 0.55, 0.08);
  scene.add(rig);

  let w = 0, h = 0;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width); h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  const ro2 = new ResizeObserver(resize); ro2.observe(canvas);

  let tx = 0, ty = 0, cx = 0, cy = 0, spin = 0, scrollK = 0;
  const onMove = (e) => { tx = (e.clientX / window.innerWidth - 0.5); ty = (e.clientY / window.innerHeight - 0.5); };
  const onScroll = () => { scrollK = Math.min(1, window.scrollY / window.innerHeight); };
  if (!still) {
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  let visible = true, raf = 0, last = performance.now();
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf && !still) loop(); });
  io.observe(canvas);

  function frame(dt) {
    spin += dt * (0.35 + scrollK * 2.2);
    disc.rotation.z = -spin;
    cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
    rig.rotation.x = -0.42 + cy * 0.25 + scrollK * 0.25;
    rig.rotation.y = 0.55 + cx * 0.35;
    renderer.render(scene, camera);
  }
  function loop() {
    raf = 0;
    if (!visible || document.hidden) return;
    const now = performance.now(); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    frame(dt);
    raf = requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf && !still) { last = performance.now(); loop(); } });

  if (still) { frame(0); } else { loop(); }
  canvas.classList.add('is-ready');
  return { resize };
}
