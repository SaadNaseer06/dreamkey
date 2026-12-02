// The DreamKey: a polished brass key built in code (no model file).
// Its bow is a house with a keyhole cut through it. It floats in the hero, follows the
// pointer, and on scroll flies into the lock on the front door.

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function buildKey(material) {
  const key = new THREE.Group();

  // bow: a house, with a keyhole through it
  const house = new THREE.Shape();
  house.moveTo(-0.62, -0.55); house.lineTo(0.62, -0.55); house.lineTo(0.62, 0.12); house.lineTo(0, 0.74); house.lineTo(-0.62, 0.12); house.closePath();
  const hole = new THREE.Path();
  hole.moveTo(0.06, -0.1);
  hole.absarc(0, 0.08, 0.19, -1.249, 4.391, false);
  hole.lineTo(-0.12, -0.38); hole.lineTo(0.12, -0.38); hole.closePath();
  house.holes.push(hole);
  const bowGeo = new THREE.ExtrudeGeometry(house, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.045, bevelSegments: 6, curveSegments: 40 });
  bowGeo.translate(0, 1.03, -0.08);
  key.add(new THREE.Mesh(bowGeo, material));

  // collar
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 20, 48), material);
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.4;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.2, 40), material);
  neck.position.y = 0.3;
  const ring2 = ring.clone(); ring2.position.y = 0.19; ring2.scale.setScalar(0.85);
  key.add(ring, neck, ring2);

  // shaft and tip
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.9, 40), material);
  shaft.position.y = -0.75;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), material);
  tip.position.y = -1.7;
  key.add(shaft, tip);

  // bit: the teeth
  const bit = new THREE.Shape();
  [[0.04, -0.82], [0.34, -0.82], [0.34, -0.96], [0.23, -1.02], [0.34, -1.09], [0.34, -1.2], [0.2, -1.27], [0.34, -1.35], [0.34, -1.5], [0.26, -1.6], [0.04, -1.6]]
    .forEach(([x, y], i) => (i ? bit.lineTo(x, y) : bit.moveTo(x, y)));
  bit.closePath();
  const bitGeo = new THREE.ExtrudeGeometry(bit, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 3 });
  bitGeo.translate(0, 0, -0.035);
  key.add(new THREE.Mesh(bitGeo, material));

  key.position.y = -0.02; // centre the 3.45-unit-tall key on its middle
  const pivot = new THREE.Group();
  pivot.add(key);
  return pivot;
}

export function createKey(canvas, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 1.05;
  const keyLight = new THREE.DirectionalLight('#fff1d6', 2.2); keyLight.position.set(-4, 6, 8);
  const rim = new THREE.DirectionalLight('#ffd9a0', 1.4); rim.position.set(6, -2, -4);
  scene.add(keyLight, rim);

  const FOV = 28, CAM_Z = 14;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.set(0, 0, CAM_Z);

  const brass = new THREE.MeshPhysicalMaterial({ color: '#dcae5c', metalness: 1, roughness: 0.27, clearcoat: 0.45, clearcoatRoughness: 0.22, transparent: true });
  const key = buildKey(brass);
  scene.add(key);

  let W = 1, H = 1, worldH = 1, worldW = 1;
  const rest = { x: 0.7, y: 0.5, size: 0.6 }; // fractions of the canvas
  const target = { x: 0.5, y: 0.5, size: 0.06 };
  let progress = 0, active = true, ptrX = 0, ptrY = 0, sx = 0, sy = 0;

  function resize() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    worldH = 2 * Math.tan((FOV * Math.PI) / 360) * CAM_Z;
    worldW = worldH * camera.aspect;
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  addEventListener('pointermove', (e) => { ptrX = e.clientX / innerWidth - 0.5; ptrY = e.clientY / innerHeight - 0.5; }, { passive: true });

  const toWorld = (fx, fy) => [(fx - 0.5) * worldW, -(fy - 0.5) * worldH];
  const sizeToScale = (frac) => (frac * worldH) / 3.45;

  const t0 = performance.now();
  let first = null;
  function frame(now) {
    if (!active) return;
    const t = reduced ? 0 : (now - t0) / 1000;
    sx += (ptrX - sx) * 0.06; sy += (ptrY - sy) * 0.06;
    const k = ease(clamp(progress));
    const idle = 1 - k;

    const [rx, ry] = toWorld(rest.x, rest.y);
    const [tx, ty] = toWorld(target.x, target.y);
    key.position.set(lerp(rx, tx, k), lerp(ry, ty, k) + Math.sin(t * 1.1) * 0.08 * idle, 0);
    key.scale.setScalar(lerp(sizeToScale(rest.size), sizeToScale(target.size), Math.pow(k, 0.8)));
    // floating: tilted, turning slowly, leaning toward the pointer; flying: upright, then tip into the door
    key.rotation.set(
      lerp(sy * 0.35, Math.PI / 2, ease(clamp((k - 0.55) / 0.45))),
      (Math.sin(t * 0.45) * 0.55 + sx * 0.7) * idle,
      lerp(-0.42, 0, k),
    );
    brass.opacity = 1 - clamp((progress - 0.92) / 0.08);
    renderer.render(scene, camera);
    if (first) { first(); first = null; }
  }
  renderer.setAnimationLoop(frame);

  return {
    ready: new Promise((r) => { first = r; }),
    setProgress(p) { progress = p; },
    setRest(x, y, size) { Object.assign(rest, { x, y, size }); },
    setTarget(x, y, size) { Object.assign(target, { x, y, size }); },
    setActive(v) {
      if (v === active) return;
      if (v) { active = true; renderer.setAnimationLoop(frame); return; }
      // draw the current (finished) state once before sleeping, so a fast scroll never leaves a stale key on screen
      frame(performance.now());
      active = false;
      renderer.setAnimationLoop(null);
    },
  };
}
