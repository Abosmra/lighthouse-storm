// Mohamed — Camera controls (guide step 8)
// Uses: OrbitControls from 'three/addons/controls/OrbitControls.js'.
import * as THREE from "three";
import { world } from "../world.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

let controls, savedCamera;

const minHeight = 3; // how close the camera can get to the water or the ground

export function init(scene, camera, renderer) {
  savedCamera = camera;

  // start a bit up and back so u see the whole island
  camera.position.set(0, 60, 250);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 10, 0); // look at the middle of the island
  controls.enableDamping = true; // smooth, keeps sliding a bit after u let go

  controls.maxPolarAngle = Math.PI / 2 - 0.05; // cant look from under the target
  controls.screenSpacePanning = false; // panning slides along the ground, not down into the water
  controls.minDistance = 20; // cant go inside the island
  controls.maxDistance = 800; // cant go too far

  controls.update();
}

export function update(dt, time) {
  controls.update(); // needed every frame cuz of the damping

  // el target cant go under the water either
  if (controls.target.y < 0) controls.target.y = 0;

  // the lowest the camera can be right here: above the water or above the island, whichever is higher
  let x = savedCamera.position.x;
  let z = savedCamera.position.z;
  let ground = Math.max(0, world.getIslandHeight(x, z));
  if (savedCamera.position.y < ground + minHeight) {
    savedCamera.position.y = ground + minHeight; // push it back up
  }
}
