// Mohamed — Lights, shadows, fog (guide step 4)
// Uses: DirectionalLight, HemisphereLight, FogExp2. Writes world.flashLight.
import * as THREE from "three";
import { world } from "../world.js";

const { lerp } = THREE.MathUtils;

// calm vs storm fog colours
const calmFog = new THREE.Color("sienna");
const stormFog = new THREE.Color("darkslategray");

let sun, skyLight, fog;

export function init(scene, camera, renderer) {
  // el shams, same direction as the one in the sky
  sun = new THREE.DirectionalLight("orange", 3);
  sun.position.copy(world.sunDirection); // copy so we dont move the real one
  sun.position.multiplyScalar(300); // push it far away from the island
  scene.add(sun);

  // shadows. the box has to be big enough to fit the whole island
  sun.castShadow = true;
  sun.shadow.camera.left = -150;
  sun.shadow.camera.right = 150;
  sun.shadow.camera.top = 150;
  sun.shadow.camera.bottom = -150;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 600;
  sun.shadow.mapSize.set(2048, 2048); // bigger = sharper shadows
  sun.shadow.normalBias = 0.5; // removes the weird stripes on the ground

  // scene.add(new THREE.CameraHelper(sun.shadow.camera)); // test: shows the shadow box

  // weak light from everywhere so the dark side isnt totally black
  skyLight = new THREE.HemisphereLight("lightskyblue", "tan", 1);
  scene.add(skyLight);

  // fog
  fog = new THREE.FogExp2(calmFog.clone(), 0.0005);
  scene.fog = fog;

  // lightning flash for zeyad, off until lightning.js turns it up
  let flash = new THREE.DirectionalLight("white", 0);
  flash.position.set(0, 300, 100);
  scene.add(flash);
  world.flashLight = flash;
}

export function update(dt, time) {
  // lerp(calm, storm, world.storm)
  sun.intensity = lerp(3, 0.2, world.storm); // el shams btes5tafy fel storm
  skyLight.intensity = lerp(1, 0.5, world.storm);
  fog.density = lerp(0.0005, 0.006, world.storm);
  fog.color.lerpColors(calmFog, stormFog, world.storm);
}
