/**
 * Qubi in 3D: a jointed assistant robot built from simple shapes, so there is no
 * model file to download and nothing third party to license.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Mood } from './qubiScript';

const FOREST = 0x164e33;
const LIME = 0xccff00;

/** The guide's moods, plus the two working poses of its helpers. */
export type Pose = Mood | 'hold' | 'carry';

export interface QubiState {
  mood: Pose;
  talking: boolean;
  flying: boolean;
  /** Changes when Qubi moves to a new part of the page. */
  part: number;
  /** True while the mouse is over the robot. */
  hover?: boolean;
  /** Goes up by one each time the visitor clicks the robot. */
  joy?: number;
}

export interface QubiHandle {
  set: (state: QubiState) => void;
  dispose: () => void;
}

/** Arm angles: how far out from the body and how far forward, at the shoulder and at the elbow. */
type Arm = { out: number; front: number; bend: number; curl: number };
const rest: Arm = { out: 0.2, front: 0, bend: 0.08, curl: -0.25 };
const poses: Record<Pose, [left: Arm, right: Arm]> = {
  hold: [rest, { out: 1.15, front: -0.5, bend: 0.55, curl: -0.3 }],
  carry: [{ out: 0.35, front: -1.05, bend: -0.1, curl: -0.6 }, { out: 0.35, front: -1.05, bend: -0.1, curl: -0.6 }],
  wave: [rest, { out: 1.6, front: -0.35, bend: 1.25, curl: -0.15 }],
  point: [{ out: 1.02, front: -0.7, bend: 0.15, curl: -0.15 }, rest],
  cheer: [{ out: 1.8, front: -0.45, bend: 0.95, curl: -0.2 }, { out: 1.8, front: -0.45, bend: 0.95, curl: -0.2 }],
  think: [rest, { out: -0.05, front: -0.55, bend: -0.45, curl: -2 }],
};

export function mountQubi(host: HTMLElement, { still, portrait = false }: { still: boolean; /** Frames the head only, for the small avatar. */ portrait?: boolean }): QubiHandle {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.className = 'q3-canvas';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;

  const camera = new THREE.PerspectiveCamera(28, 0.85, 0.1, 50);
  camera.position.set(0, portrait ? 0.84 : 0.1, portrait ? 4.9 : 10.1);
  camera.lookAt(0, portrait ? 0.84 : -0.35, 0);
  if (portrait) camera.aspect = 1;

  const key = new THREE.DirectionalLight(0xfff4e0, 1.8);
  key.position.set(-3, 4, 5);
  const rim = new THREE.DirectionalLight(LIME, 2);
  rim.position.set(4, 2, -3);
  // Soft light from below keeps the underside from turning grey.
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0xcfe0c4, 0.7));

  const shell = new THREE.MeshPhysicalMaterial({ color: 0xeeece4, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.15 });
  const paint = new THREE.MeshPhysicalMaterial({ color: FOREST, roughness: 0.28, metalness: 0.55, clearcoat: 1 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x3b433f, roughness: 0.35, metalness: 0.9 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x04100a, roughness: 0.04, metalness: 0.6, clearcoat: 1, envMapIntensity: 0.9 });
  const glow = new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false });

  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    return object;
  };
  const ball = (r: number) => new THREE.SphereGeometry(r, 32, 24);
  const tube = (r: number, length: number) => new THREE.CapsuleGeometry(r, length, 8, 24);
  const ring = (r: number, thick: number) => new THREE.TorusGeometry(r, thick, 16, 64);

  const robot = new THREE.Group();
  scene.add(robot);

  // Head: a helmet with a wraparound glass visor and a headset microphone.
  const head = new THREE.Group();
  head.position.y = 0.84;
  head.scale.setScalar(1.18);
  const helmet = new THREE.Group();
  helmet.scale.set(1, 0.9, 0.93);
  helmet.add(mesh(ball(0.82), shell));
  helmet.add(mesh(new THREE.SphereGeometry(0.832, 48, 32, Math.PI / 2 - 1.15, 2.3, 1.02, 1.08), glass));
  const crest = mesh(new THREE.TorusGeometry(0.825, 0.045, 12, 64, Math.PI * 0.55), paint);
  crest.rotation.set(0, Math.PI / 2, Math.PI * 0.32);
  helmet.add(crest);
  head.add(helmet);

  // Face: tall rounded eyes with a catch light and a wide smile, laid flat on the curve of the visor.
  const shine = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const onVisor = (x: number, y: number) => {
    const z = 0.93 * Math.sqrt(0.832 ** 2 - x ** 2 - (y / 0.9) ** 2) + 0.012;
    const spot = new THREE.Group();
    spot.position.set(x, y, z);
    spot.rotation.set(-Math.atan2(y, z), Math.atan2(x, z), 0, 'YXZ');
    head.add(spot);
    return spot;
  };
  /** A rounded stroke along part of a circle, with soft ends. */
  const curve = (radius: number, thick: number, from: number, sweep: number) => {
    const stroke = new THREE.Group();
    const arc = mesh(new THREE.TorusGeometry(radius, thick, 16, 48, sweep), glow);
    arc.rotation.z = from;
    stroke.add(arc);
    for (const angle of [from, from + sweep]) stroke.add(mesh(ball(thick), glow, Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
    return stroke;
  };
  const eyes = [-0.25, 0.25].map((x) => {
    const spot = onVisor(x, 0.05);
    const open = new THREE.Group();
    const iris = mesh(ball(1), glow);
    iris.scale.set(0.115, 0.145, 0.024);
    open.add(iris, mesh(ball(0.038), shine, 0.036, 0.052, 0.024), mesh(ball(0.017), shine, -0.034, -0.05, 0.026));
    const happy = curve(0.105, 0.036, 0, Math.PI);
    happy.position.set(0, -0.03, 0.016);
    spot.add(open, happy);
    return { open, happy };
  });
  const gaze = { x: 0, y: 0 };
  const lips = onVisor(0, -0.2);
  const smile = curve(0.15, 0.033, Math.PI * 1.17, Math.PI * 0.66);
  smile.position.y = 0.11;
  const speaking = mesh(ball(1), glow);
  lips.add(smile, speaking);
  for (const side of [-1, 1]) {
    const pod = mesh(new THREE.CylinderGeometry(0.27, 0.3, 0.2, 40), paint, side * 0.82, 0, 0);
    pod.rotation.z = Math.PI / 2;
    const light = mesh(ring(0.14, 0.022), glow, side * 0.935, 0, 0);
    light.rotation.y = Math.PI / 2;
    head.add(pod, light);
  }
  const boom = new THREE.CatmullRomCurve3([new THREE.Vector3(0.9, -0.1, 0.1), new THREE.Vector3(0.8, -0.42, 0.55), new THREE.Vector3(0.4, -0.44, 0.8)]);
  head.add(mesh(new THREE.TubeGeometry(boom, 32, 0.028, 10), steel));
  head.add(mesh(ball(0.075), paint, 0.4, -0.44, 0.8));
  robot.add(head);

  // Neck and body.
  robot.add(mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.34, 32), steel, 0, -0.06, 0));
  for (const y of [0.02, -0.1]) {
    const collar = mesh(ring(0.27, 0.025), steel, 0, y, 0);
    collar.rotation.x = Math.PI / 2;
    robot.add(collar);
  }
  const outline = [[0, -1.62], [0.34, -1.6], [0.46, -1.42], [0.6, -0.98], [0.76, -0.62], [0.74, -0.4], [0.55, -0.24], [0.26, -0.18], [0, -0.17]];
  const chest = mesh(new THREE.LatheGeometry(outline.map(([x, y]) => new THREE.Vector2(x, y)), 64), shell);
  chest.scale.z = 0.7;
  robot.add(chest);
  // Chest emblem: the Qubtic mark on a flat round badge. The face is painted as one
  // picture, so the ring and the circle are always true to each other.
  const art = document.createElement('canvas');
  art.width = art.height = 512;
  const pen = art.getContext('2d')!;
  pen.fillStyle = '#ffffff';
  pen.beginPath();
  pen.arc(256, 256, 256, 0, Math.PI * 2);
  pen.fill();
  const face = new THREE.CanvasTexture(art);
  face.colorSpace = THREE.SRGBColorSpace;
  face.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const logo = new Image();
  logo.onload = () => {
    // The mark sits slightly off centre in its file, so it is nudged back.
    pen.drawImage(logo, 9, 29, 470, 470);
    face.needsUpdate = true;
    if (still) renderer.render(scene, camera);
  };
  logo.src = '/images/brand/qubtic-icon.png';

  const badge = new THREE.Group();
  badge.position.set(0, -0.72, 0.55);
  badge.rotation.x = -0.06;
  const disc = mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.12, 64), paint);
  disc.rotation.x = Math.PI / 2;
  badge.add(
    disc,
    mesh(new THREE.CircleGeometry(0.272, 64), new THREE.MeshBasicMaterial({ map: face, toneMapped: false }), 0, 0, 0.062),
    mesh(ring(0.292, 0.026), paint, 0, 0, 0.06),
  );
  robot.add(badge);

  // Body details: a collar, side panels and a lower shell.
  const collarBand = mesh(ring(0.52, 0.035), paint, 0, -0.27, 0);
  collarBand.rotation.x = Math.PI / 2;
  collarBand.scale.y = 0.72;
  robot.add(collarBand);
  for (const side of [-1, 1]) {
    const panel = mesh(tube(0.035, 0.32), paint, side * 0.62, -0.74, 0.22);
    panel.rotation.z = side * 0.32;
    robot.add(panel, mesh(ball(0.03), glow, side * 0.5, -1.12, 0.34));
  }
  const hips = mesh(new THREE.CylinderGeometry(0.46, 0.3, 0.3, 48), shell, 0, -1.52, 0);
  hips.scale.z = 0.72;
  robot.add(hips);
  const belt = mesh(ring(0.5, 0.06), paint, 0, -1.3, 0);
  belt.rotation.x = Math.PI / 2;
  belt.scale.y = 0.72;
  robot.add(belt);
  robot.add(mesh(new THREE.CylinderGeometry(0.3, 0.14, 0.34, 32), steel, 0, -1.78, 0));
  const nozzle = mesh(ring(0.17, 0.045), steel, 0, -1.94, 0);
  nozzle.rotation.x = Math.PI / 2;
  robot.add(nozzle);
  const fire = new THREE.Group();
  fire.position.y = -1.94;
  const flames = (
    [
      [0xff4a12, 0.6, 0.18, 0.78],
      [0xff8a00, 0.85, 0.135, 0.6],
      [0xffd23f, 0.95, 0.095, 0.42],
      [0xfff6d5, 1, 0.055, 0.24],
    ] as const
  ).map(([color, opacity, width, length], i) => {
    const drop = [[0, 0], [0.8, -0.08], [1, -0.24], [0.7, -0.5], [0.3, -0.78], [0, -1]].map(([x, y]) => new THREE.Vector2(x * width, y * length));
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const flame = mesh(new THREE.LatheGeometry(drop, 32), material, 0, 0, i * 0.012);
    flame.renderOrder = i + 1;
    fire.add(flame);
    return flame;
  });
  const embers = [0, 1, 2, 3, 4].map((i) => {
    const ember = mesh(ball(0.022), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb020 : 0xff5a1f, transparent: true, toneMapped: false }));
    fire.add(ember);
    return ember;
  });
  const heat = new THREE.PointLight(0xff7a1a, 2.4, 2.4);
  heat.position.set(0, -2.15, 0.3);
  robot.add(fire, heat);

  // Arms with shoulder, elbow and hand joints.
  const arms = [-1, 1].map((side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.9, -0.42, 0);
    shoulder.add(mesh(ball(0.2), paint));
    shoulder.add(mesh(tube(0.15, 0.28), shell, 0, -0.33, 0));
    const elbow = new THREE.Group();
    elbow.position.y = -0.62;
    elbow.add(mesh(ball(0.13), steel));
    elbow.add(mesh(tube(0.17, 0.24), shell, 0, -0.3, 0));
    const wrist = mesh(ring(0.13, 0.032), glow, 0, -0.53, 0);
    wrist.rotation.x = Math.PI / 2;
    // A white glove, so the hand still reads on dark sections, on a solid wrist joint.
    const hand = new THREE.Group();
    hand.position.y = -0.7;
    hand.scale.setScalar(1.25);
    hand.add(mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.14, 24), steel, 0, 0.1, 0));
    hand.add(mesh(new RoundedBoxGeometry(0.25, 0.21, 0.17, 4, 0.08), shell));
    hand.add(mesh(ball(0.055), paint, 0, 0, 0.065));
    // The first finger is the one next to the thumb, used for pointing.
    const fingers = [-side * 0.075, 0, side * 0.075].map((x) => {
      const finger = mesh(tube(0.04, 0.08), shell, x, -0.14, 0);
      hand.add(finger);
      return finger;
    });
    const thumb = mesh(tube(0.045, 0.06), shell, -side * 0.15, -0.035, 0.02);
    thumb.rotation.z = -side * 0.7;
    hand.add(thumb);
    elbow.add(wrist, hand);
    shoulder.add(elbow);
    robot.add(shoulder);
    return { side, shoulder, elbow, fingers, now: { ...rest }, speed: { out: 0, front: 0, bend: 0, curl: 0 } };
  });

  let state: QubiState = { mood: 'wave', talking: false, flying: false, part: -1 };
  let moodSince = 0;
  let turnSince = -9;
  let time = 0;
  let joyAt = -9;
  const pointer = { x: 0, y: 0 };

  const draw = (delta: number) => {
    time += delta;
    const ease = still ? 1 : 1 - Math.exp(-delta * 9);
    const waving = !still && state.mood === 'wave' && time - moodSince < 3.2;
    // A click gets a hop, closed happy eyes and a big grin. Helpers keep hold of their things.
    const joy = still ? 0 : Math.max(0, 1 - (time - joyAt) / 1.6);
    const working = state.mood === 'hold' || state.mood === 'carry';
    const pose: Pose = joy > 0 && !working ? 'cheer' : state.mood;
    arms.forEach((arm, i) => {
      const target = poses[pose][i];
      (Object.keys(arm.now) as (keyof Arm)[]).forEach((joint) => {
        if (still) {
          arm.now[joint] = target[joint];
          return;
        }
        // A soft spring: arms overshoot a touch and settle.
        arm.speed[joint] += ((target[joint] - arm.now[joint]) * 110 - arm.speed[joint] * 13) * delta;
        arm.now[joint] += arm.speed[joint] * delta;
      });
      const swing = waving && arm.side === 1 ? Math.sin(time * 9) * 0.45 : 0;
      const sway = still ? 0 : Math.sin(time * 1.6 + i * 2) * 0.04;
      // The pointing arm stretches one finger and tucks the others in.
      const pointing = pose === 'point' && arm.side === -1;
      arm.fingers.forEach((finger, f) => {
        const length = !pointing ? 1 : f === 0 ? 1.7 : 0.5;
        finger.scale.y = length;
        finger.position.y = -0.14 - (length - 1) * 0.075;
      });
      arm.shoulder.rotation.set(arm.now.front, 0, arm.side * (arm.now.out + sway));
      arm.elbow.rotation.set(arm.now.curl, 0, arm.side * (arm.now.bend + swing));
    });

    head.rotation.y += (pointer.x * 0.5 - head.rotation.y) * ease;
    head.rotation.x += (pointer.y * 0.25 - head.rotation.x) * ease;
    head.rotation.z += ((state.mood === 'think' ? -0.13 : 0.05) - head.rotation.z) * ease;
    const blink = !still && time % 4.3 > 4.15 ? 0.12 : 1;
    // Happy closed eyes for a cheer, and for a moment with each hello.
    const joyful = joy > 0 || Boolean(state.hover) || state.mood === 'cheer' || (!still && state.mood === 'wave' && time - moodSince < 1.4);
    // The eyes slide across the visor after the mouse.
    gaze.x += (pointer.x * 0.055 - gaze.x) * ease;
    gaze.y += (-pointer.y * 0.045 - gaze.y) * ease;
    eyes.forEach(({ open, happy }) => {
      open.position.set(gaze.x, gaze.y, 0);
      happy.position.set(gaze.x, gaze.y - 0.03, 0.016);
      open.visible = !joyful;
      happy.visible = joyful;
      open.scale.y = blink;
    });
    const talking = state.talking && !still;
    smile.visible = !talking;
    smile.scale.setScalar(joy > 0 || state.hover ? 1.3 : 1);
    speaking.visible = talking;
    speaking.scale.set(0.1, 0.028 + Math.abs(Math.sin(time * 11)) * 0.065, 0.02);
    if (!still) {
      robot.position.y = Math.sin(time * 1.9) * 0.08 + Math.abs(Math.sin(time * 9)) * 0.22 * joy;
      // Lean into the scroll, and spin once on arriving somewhere new.
      // Helpers stay upright here: the page tilts them, together with what they hold.
      const lean = state.flying && state.mood !== 'hold' && state.mood !== 'carry' ? 0.14 : 0;
      robot.rotation.z += (lean - robot.rotation.z) * ease;
      const turn = Math.min(1, (time - turnSince) / 0.8);
      robot.rotation.y = -0.18 + (turn < 1 ? (1 - Math.pow(1 - turn, 3)) * Math.PI * 2 : 0);
      const power = state.flying ? 1.9 : 1;
      flames.forEach((flame, i) => {
        const flick = Math.sin(time * (23 + i * 7) + i * 2) * 0.09 + Math.sin(time * 41 + i) * 0.05;
        flame.scale.y += (power * (1 + flick) - flame.scale.y) * ease;
        flame.scale.x = flame.scale.z = 1 - flick * 0.6;
        flame.rotation.z = Math.sin(time * 13 + i) * 0.05;
      });
      embers.forEach((ember, i) => {
        const age = (time * 1.4 + i * 0.2) % 1;
        ember.position.set(Math.sin(i * 7 + time * 3) * 0.16 * age, -0.2 - age * 0.72, 0.05);
        ember.scale.setScalar(1 - age);
      });
      heat.intensity = 2 + Math.sin(time * 27) * 0.6;
    } else {
      robot.rotation.y = -0.18;
    }
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = renderer.domElement;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    draw(0);
  };
  const watcher = new ResizeObserver(resize);
  watcher.observe(renderer.domElement);
  resize();

  const look = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    pointer.x = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / 320));
    pointer.y = Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 3) / 320));
  };

  let last = performance.now();
  const tick = (now: number) => {
    const delta = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    draw(delta);
  };
  // A robot that is off screen takes a rest.
  const seen = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? tick : null));
  if (!still) {
    window.addEventListener('pointermove', look, { passive: true });
    seen.observe(renderer.domElement);
  }

  return {
    set(next) {
      if (next.mood !== state.mood || next.part !== state.part) moodSince = time;
      if (state.part >= 0 && next.part >= 0 && next.part !== state.part) turnSince = time;
      if ((next.joy ?? 0) > (state.joy ?? 0)) {
        joyAt = time;
        if (next.mood !== 'hold' && next.mood !== 'carry') turnSince = time;
      }
      state = next;
      if (still) draw(0);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      window.removeEventListener('pointermove', look);
      watcher.disconnect();
      seen.disconnect();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        (object.material as THREE.MeshBasicMaterial).map?.dispose();
        (object.material as THREE.Material).dispose();
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      // Hand the drawing context back now: browsers allow only a few at once.
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
