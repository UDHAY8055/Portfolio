// Stylised 3D avatar (Memoji-like), built from simple shapes with Three.js.
// Colours come from AVATAR in content.js. The head follows the mouse and blinks.
import * as THREE from "three";

const sph = (r, ws = 48, hs = 32, ...rest) => new THREE.SphereGeometry(r, ws, hs, ...rest);

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function frameGeo(w, h, r, t) {
  const outer = roundedRect(w, h, r);
  const inner = roundedRect(w - t * 2, h - t * 2, Math.max(r - t, 0.01));
  outer.holes.push(new THREE.Path(inner.getPoints(24).reverse()));
  return new THREE.ExtrudeGeometry(outer, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 16 });
}

// Paints skin + a short full beard onto the head sphere's UV map, with soft edges and stubble.
function beardTexture(skinHex, beardHex) {
  const W = 1024, H = 512;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const img = g.createImageData(W, H);
  const sk = new THREE.Color(skinHex), bd = new THREE.Color(beardHex);
  const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let py = 0; py < H; py++) {
    const theta = (py / H) * Math.PI; // canvas top = sphere top
    for (let px = 0; px < W; px++) {
      const phi = (px / W) * Math.PI * 2;
      const x = -Math.cos(phi) * Math.sin(theta), y = Math.cos(theta), z = Math.sin(phi) * Math.sin(theta);
      const ax = Math.abs(x);
      // upper edge of the beard: low under the nose, rising along the cheeks to the sideburns
      let edge = -0.3 + 0.38 * Math.pow(ax, 1.4);
      edge += smooth(0.78, 0.95, ax) * 0.28; // sideburns
      let m = 1 - smooth(edge - 0.035, edge + 0.035, y);
      m *= smooth(-0.55, -0.2, z + (y < -0.6 ? 0.6 : 0)); // not on the back of the head, but wrap under the jaw
      const n = rnd();
      m *= 0.93 + n * 0.07;
      const k = Math.min(1, m * (0.97 + n * 0.08));
      const r = sk.r * (1 - k) + bd.r * k, gg = sk.g * (1 - k) + bd.g * k, b = sk.b * (1 - k) + bd.b * k;
      const i = (py * W + px) * 4;
      img.data[i] = Math.pow(r, 1 / 2.2) * 255; img.data[i + 1] = Math.pow(gg, 1 / 2.2) * 255; img.data[i + 2] = Math.pow(b, 1 / 2.2) * 255; img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function buildAvatar(C) {
  const skin = new THREE.MeshPhysicalMaterial({ color: C.skin, roughness: 0.55, sheen: 0.6, sheenColor: new THREE.Color(0xff9e8a), sheenRoughness: 0.5, clearcoat: 0.08 });
  const hair = new THREE.MeshPhysicalMaterial({ color: C.hair, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const beard = new THREE.MeshStandardMaterial({ color: C.beard, roughness: 0.95 });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf6f2ee, roughness: 0.15, clearcoat: 1 });
  const iris = new THREE.MeshPhysicalMaterial({ color: C.eyes, roughness: 0.2, clearcoat: 1 });
  const black = new THREE.MeshPhysicalMaterial({ color: 0x0b0706, roughness: 0.1, clearcoat: 1 });
  const lip = new THREE.MeshStandardMaterial({ color: C.lips, roughness: 0.5 });
  const frame = new THREE.MeshPhysicalMaterial({ color: C.glasses, roughness: 0.25, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.95 });
  const lens = new THREE.MeshPhysicalMaterial({ color: 0xbfd4ff, roughness: 0.05, transparent: true, opacity: 0.12, clearcoat: 1, depthWrite: false });
  const shirt = new THREE.MeshStandardMaterial({ color: C.shirt, roughness: 0.8 });
  const shirtDark = new THREE.MeshStandardMaterial({ color: new THREE.Color(C.shirt).multiplyScalar(0.7), roughness: 0.8 });
  const btn = new THREE.MeshStandardMaterial({ color: 0xe8e4dd, roughness: 0.4 });

  const root = new THREE.Group();
  const add = (parent, geo, mat, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...p); m.scale.set(...s); m.rotation.set(...r);
    parent.add(m); return m;
  };

  /* ── Body ── */
  const body = new THREE.Group(); root.add(body);
  add(body, sph(1, 64, 32), shirt, [0, -2.4, -0.1], [1.65, 1.15, 0.95]);
  add(body, new THREE.CylinderGeometry(0.36, 0.4, 0.7, 32), skin, [0, -1.15, -0.05]);
  // collar
  add(body, new THREE.BoxGeometry(0.55, 0.32, 0.08), shirtDark, [-0.27, -1.4, 0.4], [1, 1, 1], [0.5, 0.25, 0.6]);
  add(body, new THREE.BoxGeometry(0.55, 0.32, 0.08), shirtDark, [0.27, -1.4, 0.4], [1, 1, 1], [0.5, -0.25, -0.6]);
  add(body, new THREE.CylinderGeometry(0.42, 0.46, 0.18, 32, 1, true), shirtDark, [0, -1.38, -0.05]);
  [-1.75, -2.1].forEach((y) => add(body, sph(0.04, 16, 12), btn, [0, y, 0.82 + (y + 1.75) * 0.2], [1, 1, 0.5]));

  /* ── Head ── */
  const head = new THREE.Group(); root.add(head);
  // face: skin with the beard painted on softly
  const faceMat = skin.clone();
  faceMat.color = new THREE.Color(0xffffff);
  faceMat.map = beardTexture(C.skin, C.beard);
  add(head, sph(1, 96, 64), faceMat, [0, 0, 0], [0.95, 1.1, 0.98]);
  // ears
  [-1, 1].forEach((sx) => {
    add(head, sph(0.2), skin, [sx * 0.93, -0.02, -0.05], [0.5, 1, 0.75]);
    if (C.earring) add(head, new THREE.TorusGeometry(0.06, 0.016, 12, 32), new THREE.MeshPhysicalMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.2 }), [sx * 0.95, -0.24, 0.02], [1, 1, 1], [0, Math.PI / 2, 0]);
  });
  // nose
  add(head, sph(0.13), skin, [0, -0.12, 0.98], [0.95, 1, 1]);
  add(head, sph(0.06), skin, [-0.08, -0.17, 0.95]);
  add(head, sph(0.06), skin, [0.08, -0.17, 0.95]);

  // eyes (+ upper lids for the relaxed look)
  const lids = [];
  [-1, 1].forEach((sx) => {
    const eye = new THREE.Group(); eye.position.set(sx * 0.33, 0.1, 0.76); head.add(eye);
    add(eye, sph(0.2), white, [0, 0, 0], [1, 0.95, 0.7]);
    add(eye, sph(0.11), iris, [0, -0.01, 0.1], [1, 1, 0.5]);
    add(eye, sph(0.06), black, [0, -0.01, 0.14], [1, 1, 0.4]);
    add(eye, sph(0.026), white, [0.035, 0.035, 0.155]);
    const lid = add(eye, sph(0.212, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), skin, [0, 0, 0], [1.02, 0.97, 0.75], [-0.05, 0, 0]);
    lid.userData.open = -0.05; lids.push(lid);
    // brows
    add(head, new THREE.CapsuleGeometry(0.05, 0.26, 8, 16), hair, [sx * 0.34, 0.37, 0.9], [1, 1, 0.7], [0, sx * 0.25, Math.PI / 2 + sx * 0.12]);
  });

  // beard: a shell around the jaw, plus sideburns, moustache and chin
  const shell = (r, phiS, phiL, thS, thL) => sph(r, 64, 40, phiS, phiL, thS, thL);
  add(head, sph(0.26), beard, [0, -0.97, 0.5], [1.15, 0.6, 0.9]);
  [-1, 1].forEach((sx) => add(head, new THREE.CapsuleGeometry(0.055, 0.22, 8, 16), beard, [sx * 0.12, -0.33, 1.0], [1, 1, 0.8], [0, 0, Math.PI / 2 - sx * 0.3]));
  // mouth: smile with teeth
  const smile = add(head, new THREE.TorusGeometry(0.16, 0.035, 16, 48, Math.PI), lip, [0, -0.44, 0.97], [1, 0.7, 1], [0.15, 0, Math.PI]);
  add(head, sph(0.15, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), white, [0, -0.44, 0.93], [1, 0.55, 0.45], [0.1, 0, 0]);
  smile.renderOrder = 1;

  // hair: cap, back, and a swept, wavy quiff
  add(head, shell(1.07, 0, Math.PI * 2, 0, 1.15), hair, [0, 0.02, -0.03], [0.96, 1.1, 1]);
  add(head, shell(1.06, Math.PI / 2 + 1.15, Math.PI * 2 - 2.3, 0.9, 1.0), hair, [0, 0.02, -0.03], [0.96, 1.1, 1]);
  // [x, y, z, radius, scaleX, scaleY, scaleZ, tiltZ]
  [
    [0.05, 0.98, 0.12, 0.62, 1.55, 0.7, 1.35, -0.12],
    [-0.38, 0.88, 0.5, 0.42, 1.35, 0.72, 0.95, 0.32],
    [0.3, 0.95, 0.52, 0.42, 1.4, 0.68, 0.95, -0.3],
    [0.72, 0.68, 0.25, 0.32, 1.0, 0.9, 1.1, -0.6],
    [-0.74, 0.62, 0.25, 0.3, 1.0, 0.9, 1.1, 0.6],
    [0, 0.85, -0.45, 0.6, 1.45, 0.8, 1.1, 0],
  ].forEach(([x, y, z, r, a, b, c, rz]) => add(head, sph(r), hair, [x, y, z], [a, b, c], [0.15, 0, rz]));
  // side hair over the ears
  [-1, 1].forEach((sx) => add(head, sph(0.32), hair, [sx * 0.86, 0.45, -0.15], [0.5, 1, 1]));

  // glasses
  const glasses = new THREE.Group(); glasses.position.set(0, 0.1, 1.0); head.add(glasses);
  [-1, 1].forEach((sx) => {
    const f = add(glasses, frameGeo(0.5, 0.36, 0.1, 0.045), frame, [sx * 0.33, 0, 0], [1, 1, 1], [0, sx * 0.12, 0]);
    f.geometry.translate(0, 0, -0.015);
    add(glasses, new THREE.ShapeGeometry(roundedRect(0.44, 0.3, 0.08)), lens, [sx * 0.33, 0, 0.005], [1, 1, 1], [0, sx * 0.12, 0]);
    add(glasses, new THREE.BoxGeometry(0.035, 0.035, 0.95), frame, [sx * 0.6, 0.06, -0.48], [1, 1, 1], [0, -sx * 0.25, 0]);
  });
  add(glasses, new THREE.CapsuleGeometry(0.02, 0.1, 6, 12), frame, [0, 0.06, 0.02], [1, 1, 1], [0, 0, Math.PI / 2]);

  head.position.y = 0.15;

  /* ── Animation ── */
  let nextBlink = 2, blinkT = -1;
  function update(t, dt, mx, my) {
    head.rotation.y = mx * 0.55;
    head.rotation.x = my * 0.3 + Math.sin(t * 0.9) * 0.02;
    head.rotation.z = -mx * 0.06 + Math.sin(t * 0.7) * 0.02;
    body.rotation.y = mx * 0.18;
    root.position.y = Math.sin(t * 1.1) * 0.03;
    if (t > nextBlink && blinkT < 0) { blinkT = 0; nextBlink = t + 2.5 + Math.random() * 3; }
    let close = 0;
    if (blinkT >= 0) { blinkT += dt; close = Math.sin(Math.min(blinkT / 0.16, 1) * Math.PI); if (blinkT > 0.16) blinkT = -1; }
    lids.forEach((l) => (l.rotation.x = l.userData.open + close * 1.5));
  }
  return { root, update };
}

export function mountAvatar(container, colors, pointer) {
  const canvas = document.createElement("canvas");
  canvas.className = "avatar-canvas";
  container.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  camera.position.set(0, -0.35, 12);
  camera.lookAt(0, -0.7, 0);

  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x2a0e08, 1.2));
  const key = new THREE.DirectionalLight(0xfff0e0, 2.4); key.position.set(-3, 3, 6); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffd8c0, 0.7); fill.position.set(4, 0, 5); scene.add(fill);
  const rimL = new THREE.PointLight(0xff3d1f, 40, 20); rimL.position.set(-3.5, 1, -2.5); scene.add(rimL);
  const rimR = new THREE.PointLight(0xff7a1a, 32, 20); rimR.position.set(3.5, 1.5, -2.5); scene.add(rimR);

  const avatar = buildAvatar(colors);
  scene.add(avatar.root);

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(container);
  const clock = new THREE.Clock();
  let cx = 0, cy = 0;
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    cx += (pointer.x - cx) * 0.08; cy += (pointer.y - cy) * 0.08;
    avatar.update(clock.elapsedTime, dt, cx, cy);
    renderer.render(scene, camera);
  })();
}
