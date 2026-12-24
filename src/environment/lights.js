// Mohamed — Lights, shadows, fog (guide step 4)
// Uses: DirectionalLight, HemisphereLight, FogExp2. Writes world.flashLight.
import * as THREE from "three";
import { world } from "../world.js";
import { lightDirection, nightColor } from "./sky.js";

const { lerp, smoothstep } = THREE.MathUtils;

// light colours
const dayLight = new THREE.Color("cornsilk");
const sunsetLight = new THREE.Color("orange");
const moonLight = new THREE.Color("lightsteelblue");

// fog colours
const dayFog = new THREE.Color("lightsteelblue");
const sunsetFog = new THREE.Color("sienna");
const stormFog = new THREE.Color("darkslategray");

let sun, skyLight, fog;

export function init(scene, camera, renderer) {
  // el shams. at night the same light becomes the moon light, update moves it
  sun = new THREE.DirectionalLight();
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
  fog = new THREE.FogExp2(dayFog.clone(), 0.0005);
  scene.fog = fog;

  // lightning flash for zeyad, off until lightning.js turns it up
  let flash = new THREE.DirectionalLight("white", 0);
  flash.position.set(0, 300, 100);
  scene.add(flash);
  world.flashLight = flash;
}

export function update(dt, time) {
  const sunY = world.sunDirection.y; // how high the sun is, less than 0 = night
  const day = smoothstep(sunY, 0, 0.5); // 0 = sunset or night, 1 = day

  // put the light where the sun or the moon is
  sun.position.copy(lightDirection); // copy so we dont move the real one
  sun.position.multiplyScalar(300); // push it far away from the island

  if (sunY > 0) {
    sun.color.lerpColors(sunsetLight, dayLight, day);
    sun.intensity = 6;
  } else {
    sun.color.copy(moonLight);
    sun.intensity = 2;
  }
  // fade to 0 at the horizon, so u dont see it jump from the sun to the moon
  sun.intensity *= smoothstep(lightDirection.y, 0, 0.2);
  sun.intensity *= lerp(1, 0.05, world.storm); // el shams btes5tafy fel storm

  skyLight.intensity = lerp(0.3, 1, day) * lerp(1, 0.5, world.storm);

  // fog: night -> sunset -> day, then the storm on top
  fog.color.lerpColors(nightColor, sunsetFog, smoothstep(sunY, -0.2, 0));
  fog.color.lerp(dayFog, day);
  fog.color.lerp(stormFog, world.storm * lerp(0.2, 1, smoothstep(sunY, -0.2, 0))); // less at night so it doesnt glow
  fog.density = lerp(0.0005, 0.006, world.storm);
}
