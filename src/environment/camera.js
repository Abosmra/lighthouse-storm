// Mohamed — Camera controls (guide step 8)
// Uses: OrbitControls from 'three/addons/controls/OrbitControls.js'.
import * as THREE from "three";
import { world } from "../world.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

let controls;

export function init(scene, camera, renderer) {
  // start a bit up and back so u see the whole island
  camera.position.set(0, 60, 250);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 10, 0); // look at the middle of the island
  controls.enableDamping = true; // smooth, keeps sliding a bit after u let go

  controls.maxPolarAngle = Math.PI / 2 - 0.05; // cant go under the water
  controls.minDistance = 20; // cant go inside the island
  controls.maxDistance = 800; // cant go too far

  controls.update();
}

export function update(dt, time) {
  controls.update(); // needed every frame cuz of the damping
}
