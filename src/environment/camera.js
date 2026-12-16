// Mohamed — Camera controls (guide step 8)
// Uses: PointerLockControls from 'three/addons/controls/PointerLockControls.js'. WASD + mouse look like an fps game.
import * as THREE from "three";
import { world } from "../world.js";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

let controls, savedCamera;

const speed = 40; // units per second
const fastSpeed = 120; // when holding shift
const minHeight = 3; // how close the camera can get to the water or the ground
const maxDistance = 800; // cant fly too far from the island

// which keys are pressed rn
let keys = {};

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
  });
  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });
}

export function update(dt, time) {
  // only move while the mouse is locked, so typing elsewhere doesnt move u
  if (!controls.isLocked) return;

  let move = keys["ShiftLeft"] ? fastSpeed : speed;
  let step = move * dt; // dt so it moves the same on diffrent fps

  if (keys["KeyW"]) controls.moveForward(step);
  if (keys["KeyS"]) controls.moveForward(-step);
  if (keys["KeyD"]) controls.moveRight(step);
  if (keys["KeyA"]) controls.moveRight(-step);
  if (keys["Space"]) savedCamera.position.y += step; // up
  if (keys["KeyC"]) savedCamera.position.y -= step; // down

  // cant go under the water or into the island
  let x = savedCamera.position.x;
  let z = savedCamera.position.z;
  let ground = Math.max(0, world.getIslandHeight(x, z));
  if (savedCamera.position.y < ground + minHeight) {
    savedCamera.position.y = ground + minHeight; // push it back up
  }

  // cant fly off forever
  let flat = Math.sqrt(x * x + z * z);
  if (flat > maxDistance) {
    savedCamera.position.x = (x / flat) * maxDistance;
    savedCamera.position.z = (z / flat) * maxDistance;
  }
}
