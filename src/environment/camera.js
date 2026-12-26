// Mohamed — Camera controls (guide step 8)
// Uses: PointerLockControls from 'three/addons/controls/PointerLockControls.js'. WASD + mouse look, walk or fly like minecraft.
import * as THREE from "three";
import { world } from "../world.js";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

let controls, savedCamera;

// fly mode
const flySpeed = 40; // units per second
const flyFastSpeed = 120; // when holding shift
const minHeight = 3; // how close u can fly to the water or the ground

// walk mode
const walkSpeed = 12;
const walkFastSpeed = 24; // sprint with shift
const eyeHeight = 2; // how tall u are
const gravity = 40; // how fast u fall
const jumpSpeed = 14; // how high u jump

const maxDistance = 800; // cant go too far from the island
const doubleTapTime = 300; // ms between 2 space presses to count as a double tap

let flying = true; // start in fly mode cuz we start up in the air
let fallSpeed = 0; // how fast u r going up/down rn (walk mode only)
let onGround = false;
let lastSpaceTime = 0;

// which keys are pressed rn
let keys = {};
//zeyad adding a sphere around the camera for collision
const playerRadius = 1.5;
const closest = new THREE.Vector3();
const push = new THREE.Vector3();
const raycaster = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);
const rayOrigin = new THREE.Vector3();

function pushOutOfColliders(pos) {

  for (const box of world.colliders) {

    const minY = box.isBox3 ? box.min.y : box.center.y - box.halfSize.y;
    const maxY = box.isBox3 ? box.max.y : box.center.y + box.halfSize.y;

    //condition means vertically clear of object
    if (pos.y - eyeHeight >= maxY || pos.y + 0.5 <= minY) continue;

    box.clampPoint(pos, closest);
    push.subVectors(pos, closest);
    push.y = 0;
    const dist = push.length();

    if (dist > 0 && dist < playerRadius) {
      push.multiplyScalar((playerRadius - dist) / dist);
      pos.add(push);
    } else if (dist === 0) {
      if (box.isBox3) {
        const dxMin = Math.abs(pos.x - box.min.x);
        const dxMax = Math.abs(box.max.x - pos.x);
        const dzMin = Math.abs(pos.z - box.min.z);
        const dzMax = Math.abs(box.max.z - pos.z);
        const minD = Math.min(dxMin, dxMax, dzMin, dzMax);
        if (minD === dxMin) pos.x = box.min.x - playerRadius;
        else if (minD === dxMax) pos.x = box.max.x + playerRadius;
        else if (minD === dzMin) pos.z = box.min.z - playerRadius;
        else pos.z = box.max.z + playerRadius;
      }
      else {
        push.subVectors(pos, box.center);
        push.y = 0;
        if (push.lengthSq() === 0) push.set(1, 0, 0);
        push.normalize().multiplyScalar(playerRadius);
        pos.add(push);
      }
    }
  }
}

function getWalkableHeight(x, y, z) {
  if (world.walkables.length === 0) return -Infinity;
  rayOrigin.set(x, y + 1, z); // start near head height so it hits planks below
  raycaster.set(rayOrigin, down);
  const hits = raycaster.intersectObjects(world.walkables, true);
  return hits.length > 0 ? hits[0].point.y : -Infinity;
}
/////

export function init(scene, camera, renderer) {
  savedCamera = camera;

  // start a bit up and back so u see the whole island
  camera.position.set(0, 60, 250);
  camera.lookAt(0, 10, 0);

  controls = new PointerLockControls(camera, renderer.domElement);

  // click the scene to grab the mouse, esc to let it go
  renderer.domElement.addEventListener("click", () => {
    controls.lock();
  });

  // remember which keys are down
  window.addEventListener("keydown", (e) => {
    keys[e.code] = true;

    // space twice fast = switch between fly and walk (holding space doesnt count)
    if (e.code === "Space" && !e.repeat) {
      let now = performance.now();
      if (now - lastSpaceTime < doubleTapTime) {
        flying = !flying;
        fallSpeed = 0;
        lastSpaceTime = 0; // so a 3rd tap doesnt switch back straight away
      } else {
        lastSpaceTime = now;
      }
    }
  });
  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });
}

export function update(dt, time) {
  // only move while the mouse is locked, so typing elsewhere doesnt move u
  if (!controls.isLocked) return;

  let step;
  if (flying) {
    step = (keys["ShiftLeft"] ? flyFastSpeed : flySpeed) * dt;
  } else {
    step = (keys["ShiftLeft"] ? walkFastSpeed : walkSpeed) * dt;
  }

  // wasd, always flat along the ground (looking up doesnt make u go up)
  if (keys["KeyW"]) controls.moveForward(step);
  if (keys["KeyS"]) controls.moveForward(-step);
  if (keys["KeyD"]) controls.moveRight(step);
  if (keys["KeyA"]) controls.moveRight(-step);

  pushOutOfColliders(savedCamera.position);

  // cant go too far
  let x = savedCamera.position.x;
  let z = savedCamera.position.z;
  let flat = Math.sqrt(x * x + z * z);
  if (flat > maxDistance) {
    x = (x / flat) * maxDistance;
    z = (z / flat) * maxDistance;
    savedCamera.position.x = x;
    savedCamera.position.z = z;
  }

  // the ground right under u (the waves count as ground too)
  let ground = Math.max(
    world.getWaveHeight(x, z, time),
    getWalkableHeight(x, savedCamera.position.y, z),
  );

  if (flying) {
    // space up, c down
    if (keys["Space"]) savedCamera.position.y += step;
    if (keys["KeyC"]) savedCamera.position.y -= step;

    // cant fly into the island or the water
    if (savedCamera.position.y < ground + minHeight) {
      savedCamera.position.y = ground + minHeight;
    }
  } else {
    // jump, only if ur standing on something
    if (keys["Space"] && onGround) {
      fallSpeed = jumpSpeed;
      onGround = false;
    }

    // gravity pulls u down a bit more every frame
    fallSpeed -= gravity * dt;
    savedCamera.position.y += fallSpeed * dt;

    // landed: stand on the ground
    if (savedCamera.position.y <= ground + eyeHeight) {
      savedCamera.position.y = ground + eyeHeight;
      fallSpeed = 0;
      onGround = true;
    }
  }
}
