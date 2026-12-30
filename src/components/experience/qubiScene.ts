/**
 * Qubi: the Qubtic robot. Built entirely from primitives, so there is no model
 * file to download and nothing third party to license.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const FOREST = 0x164e33;
const LIME = 0xccff00;
const SHELL = 0xf6f3ea;
const VISOR = 0x06170f;

export interface QubiHandle {
  /** Wave and hop, used when the robot is tapped. */
  cheer: () => void;
  dispose: () => void;
}

export function mountQubi(host: HTMLElement, { still }: { still: boolean }): QubiHandle {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.25, 9.4);
  camera.lookAt(0, 0.05, 0);

  const key = new THREE.DirectionalLight(0xfff1d6, 1.6);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight(LIME, 1.4);
  rim.position.set(-4, 1, -3);
  scene.add(key, rim);

  const shell = new THREE.MeshPhysicalMaterial({ color: SHELL, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.2 });
  const forest = new THREE.MeshPhysicalMaterial({ color: FOREST, roughness: 0.35, metalness: 0.25, clearcoat: 0.8 });
  const visor = new THREE.MeshPhysicalMaterial({ color: VISOR, roughness: 0.08, metalness: 0.4, clearcoat: 1 });
  const glow = new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false });

  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    return object;
  };

  const robot = new THREE.Group();
  scene.add(robot);

  // Head: a soft cube, echoing the Qubtic name.
  const head = new THREE.Group();
  head.position.y = 0.72;
  head.add(mesh(new RoundedBoxGeometry(1.9, 1.5, 1.45, 6, 0.42), shell));
  head.add(mesh(new RoundedBoxGeometry(1.52, 0.98, 0.2, 5, 0.1), visor, 0, -0.02, 0.68));

  const eyeGeometry = new THREE.CapsuleGeometry(0.11, 0.14, 6, 16);
  const eyes = [-0.33, 0.33].map((x) => mesh(eyeGeometry, glow, x, 0.04, 0.8));
  eyes.forEach((eye) => head.add(eye));

  const smile = mesh(new THREE.TorusGeometry(0.15, 0.028, 8, 24, Math.PI), glow, 0, -0.2, 0.8);
  smile.rotation.z = Math.PI;
  head.add(smile);

  for (const side of [-1, 1]) {
    const ear = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.18, 32), forest, side * 0.99, 0, 0);
    ear.rotation.z = Math.PI / 2;
    const dot = mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 32), glow, side * 1.09, 0, 0);
    dot.rotation.y = Math.PI / 2;
    head.add(ear, dot);
  }

  head.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 12), forest, 0, 0.9, 0));
  const tip = mesh(new RoundedBoxGeometry(0.2, 0.2, 0.2, 3, 0.04), glow, 0, 1.13, 0);
  head.add(tip);
  robot.add(head);

  // Body
  const body = new THREE.Group();
  body.position.y = -0.62;
  const torso = mesh(new THREE.CapsuleGeometry(0.56, 0.34, 12, 40), shell);
  torso.scale.set(1.05, 1, 0.9);
  const belt = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.2, 40), forest, 0, -0.2, 0);
  belt.scale.set(1.05, 1, 0.9);
  const badge = mesh(new RoundedBoxGeometry(0.28, 0.28, 0.1, 3, 0.05), forest, 0, 0.16, 0.5);
  badge.rotation.z = Math.PI / 4;
  const core = mesh(new THREE.SphereGeometry(0.06, 16, 16), glow, 0, 0.16, 0.57);
  body.add(torso, belt, badge, core);
  robot.add(body);

  // Floating hands (no arms, so waving stays smooth)
  const makeHand = (side: number) => {
    const hand = new THREE.Group();
    hand.add(mesh(new RoundedBoxGeometry(0.36, 0.44, 0.3, 5, 0.14), shell));
    const thumb = mesh(new THREE.CapsuleGeometry(0.065, 0.12, 6, 12), shell, -side * 0.21, 0.04, 0.04);
    thumb.rotation.z = side * 0.5;
    const cuff = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 24), forest, 0, -0.27, 0);
    hand.add(thumb, cuff);
    hand.position.set(side * 1.02, -0.62, 0.15);
    robot.add(hand);
    return hand;
  };
  const leftHand = makeHand(-1);
  const rightHand = makeHand(1);

  // Hover ring and soft landing pad
  const hover = mesh(new THREE.TorusGeometry(0.4, 0.04, 12, 48), glow, 0, -1.35, 0);
  hover.rotation.x = Math.PI / 2;
  robot.add(hover);
  const pad = mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.14, 64), shell, 0, -1.85, 0);
  const padRing = mesh(new THREE.TorusGeometry(0.92, 0.025, 10, 64), glow, 0, -1.77, 0);
  padRing.rotation.x = Math.PI / 2;
  scene.add(pad, padRing);

  // Orbiting building blocks
  const cubeGeometry = new RoundedBoxGeometry(0.22, 0.22, 0.22, 3, 0.05);
  const cubes = [forest, glow, shell, forest, glow].map((material, index) => {
    const cube = mesh(cubeGeometry, material);
    cube.userData.phase = (index / 5) * Math.PI * 2;
    scene.add(cube);
    return cube;
  });

  const pointer = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    pointer.x = THREE.MathUtils.clamp((event.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2), -1, 1);
    pointer.y = THREE.MathUtils.clamp((event.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2), -1, 1);
  };

  const timer = new THREE.Timer();
  let elapsed = 0;
  let cheerStart = 0.4; // greet on arrival

  const pose = (t: number, delta: number) => {
    const ease = 1 - Math.pow(0.001, delta);
    robot.position.y = Math.sin(t * 1.6) * 0.09;
    head.rotation.y += (pointer.x * 0.55 - head.rotation.y) * ease;
    head.rotation.x += (pointer.y * 0.25 - head.rotation.x) * ease;
    head.rotation.z = Math.sin(t * 0.8) * 0.03;
    body.rotation.y += (pointer.x * 0.22 - body.rotation.y) * ease;

    const blink = t % 3.8 < 0.14 ? 0.12 : 1;
    eyes.forEach((eye) => (eye.scale.y = blink));
    tip.rotation.y = t * 1.8;
    hover.scale.setScalar(1 + Math.sin(t * 6) * 0.06);
    padRing.scale.setScalar(1 + Math.sin(t * 2) * 0.04);

    const age = t - cheerStart;
    const cheering = age > 0 && age < 1.8;
    const lift = cheering ? Math.sin(Math.min(age / 1.8, 1) * Math.PI) : 0;
    rightHand.position.set(1.02 + lift * 0.28, -0.62 + lift * 1.05 + Math.sin(t * 1.6 + 1) * 0.04, 0.15 + lift * 0.3);
    rightHand.rotation.z = cheering ? Math.sin(age * 14) * 0.45 * lift - lift * 0.2 : 0;
    leftHand.position.y = -0.62 + Math.sin(t * 1.6 + 2) * 0.05;
    robot.position.y += cheering && age < 0.6 ? Math.sin((age / 0.6) * Math.PI) * 0.18 : 0;

    cubes.forEach((cube) => {
      const angle = t * 0.42 + cube.userData.phase;
      cube.position.set(Math.cos(angle) * 1.85, -0.35 + Math.sin(angle * 2) * 0.28, Math.sin(angle) * 1.1);
      cube.rotation.set(angle, angle * 1.3, 0);
    });
  };

  const render = (timestamp?: number) => {
    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), 0.05);
    elapsed += delta;
    pose(elapsed, delta);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (still) {
      pose(3, 1);
      renderer.render(scene, camera);
    }
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  // Only animate while on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    if (still) return;
    renderer.setAnimationLoop(entry.isIntersecting ? render : null);
  });
  visibility.observe(host);
  if (!still) window.addEventListener('pointermove', onPointer, { passive: true });

  return {
    cheer: () => {
      cheerStart = elapsed;
    },
    dispose: () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      [shell, forest, visor, glow].forEach((material) => material.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
