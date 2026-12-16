// Mohamed — Sea (guide step 3)
// Uses: Water from 'three/addons/objects/Water.js', public/textures/waternormals.jpg. Writes world.getWaveHeight.
import * as THREE from "three";
import { world } from "../world.js";
import { Water } from "three/addons/objects/Water.js";

const { lerp } = THREE.MathUtils;

// calm vs storm colours
const calmColor = new THREE.Color(0x001e0f); // dark sea green
const stormColor = new THREE.Color(0x0b1418); // almost black grey

let water, uniforms;

export function init(scene, camera, renderer) {
  // the ripple image, repeat it over the whole sea instead of stretching it
  const normals = new THREE.TextureLoader().load("./textures/waternormals.jpg");
  normals.wrapS = normals.wrapT = THREE.RepeatWrapping;

  water = new Water(new THREE.PlaneGeometry(10000, 10000), {
    waterNormals: normals,
    sunDirection: world.sunDirection, // same object as the sky's sun, so el reflection stays m3aha
    sunColor: 0xffd9a8, // warm sunset light
    waterColor: calmColor.clone(),
    distortionScale: 3,
    fog: true, // for the fog in step 4
  });
  water.rotation.x = -Math.PI / 2; // plane starts standing like a wall, lay it flat
  uniforms = water.material.uniforms;
  scene.add(water);

  // the real wave height for zeyad's boat. el water itself stays flat, this is just the math
  world.getWaveHeight = (x, z, t) => {
    const size = lerp(0.3, 1.5, world.storm); // bigger waves in the storm
    return (
      size *
      (Math.sin(x * 0.05 + t * 0.8) * 0.6 +
        Math.sin(z * 0.08 + t * 1.1) * 0.3 +
        Math.sin((x + z) * 0.12 + t * 1.7) * 0.1)
    );
  };
}

export function update(dt, time) {
  uniforms.time.value += dt; // moves the ripples

  // lerp(calm, storm, world.storm)
  uniforms.distortionScale.value = lerp(3, 8, world.storm);
  uniforms.waterColor.value.lerpColors(calmColor, stormColor, world.storm);
}
