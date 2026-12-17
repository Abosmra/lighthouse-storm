// Mohamed — Sky and sun (guide step 2)
// Uses: Sky from 'three/addons/objects/Sky.js', PMREMGenerator. Writes world.sunDirection.
import * as THREE from "three";
import { world } from "../world.js";
import { Sky } from "three/addons/objects/Sky.js";

const { lerp, degToRad } = THREE.MathUtils;

// el shams fein (in degrees)
const elevation = 3; // how high, low = sunset
const azimuth = 180; // which side, 180 = in front of the camera

let sky, uniforms;
let savedScene, savedRenderer;
let generator, skyScene, envMap, lastStorm;

export function init(scene, camera, renderer) {
  savedScene = scene;
  savedRenderer = renderer;

  sky = new Sky();
  sky.scale.setScalar(10000);
  uniforms = sky.material.uniforms;
  uniforms.showSunDisc.value = 0; // no hard sun circle, just the glow

  // sun direction, the water and lights use it too
  const phi = degToRad(90 - elevation);
  const theta = degToRad(azimuth);
  world.sunDirection.setFromSphericalCoords(1, phi, theta);
  uniforms.sunPosition.value.copy(world.sunDirection); // 7ot el shams hnak basically

  // pmrem: take a 360 photo of the sky and use it as lighting. skyScene = el studio
  generator = new THREE.PMREMGenerator(renderer);
  skyScene = new THREE.Scene();
  updateEnvironment();
}

export function update(dt, time) {
  // world.storm = (Math.sin(time * 0.5) + 1) / 2; // test: storm goes up and down by itself

  // lerp(calm, storm, world.storm)
  uniforms.turbidity.value = lerp(2, 20, world.storm);
  uniforms.rayleigh.value = lerp(1, 0.3, world.storm);
  uniforms.mieCoefficient.value = lerp(0.002, 0.01, world.storm);
  uniforms.mieDirectionalG.value = lerp(0.95, 0.7, world.storm);
  uniforms.cloudCoverage.value = lerp(0.4, 1, world.storm);
  uniforms.cloudDensity.value = lerp(0.4, 0.9, world.storm);
  savedRenderer.toneMappingExposure = lerp(0.5, 0.15, world.storm);

  uniforms.time.value = time; // el clouds bt-move

  // retake the photo only when the storm changed enough, it's slow
  if (Math.abs(world.storm - lastStorm) > 0.05) updateEnvironment();
}

// takes the sky photo and uses it as the lighting
function updateEnvironment() {
  if (envMap) envMap.dispose(); // throw away the old photo
  skyScene.add(sky); // sky goes in the studio
  envMap = generator.fromScene(skyScene);
  savedScene.environment = envMap.texture;
  savedScene.add(sky); // rag3 el sky lel world
  lastStorm = world.storm;
}
