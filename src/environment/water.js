// Mohamed — Sea (guide step 3)
// Uses: Water from 'three/addons/objects/Water.js', public/textures/waternormals.jpg. Writes world.getWaveHeight.
import * as THREE from "three";
import { world } from "../world.js";
import { lightDirection } from "./sky.js";
import { Water } from "three/addons/objects/Water.js";

const { lerp, smoothstep } = THREE.MathUtils;

// calm vs storm colours
const calmColor = new THREE.Color("darkslategray");
const stormColor = new THREE.Color("black");

// sun vs moon reflection colours
const sunColor = new THREE.Color("cornsilk");
const moonColor = new THREE.Color(0.08, 0.09, 0.12); // dim gray

let water, uniforms, points;

export function init(scene, camera, renderer) {
  // the ripple image, repeat it over the whole sea instead of stretching it
  const normals = new THREE.TextureLoader().load("./textures/waternormals.jpg");
  normals.wrapS = normals.wrapT = THREE.RepeatWrapping;

  // cut the sea into 200x200 squares so it can bend.
  // ^3 pulls the points to the middle, so there are a lot near the island and few far away
  const geometry = new THREE.PlaneGeometry(2, 2, 200, 200);
  points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    points.setXY(i, points.getX(i) ** 3 * 5000, points.getY(i) ** 3 * 5000);
  }

  water = new Water(geometry, {
    waterNormals: normals,
    sunDirection: lightDirection, // same object as in sky.js, so el reflection follows the sun and the moon
    waterColor: calmColor.clone(),
    distortionScale: 3,
    fog: true, // for the fog in step 4
  });
  water.rotation.x = -Math.PI / 2; // plane starts standing like a wall, lay it flat
  uniforms = water.material.uniforms;
  scene.add(water);

  // the wave height at any x, z. zeyad's boat uses it too, so it floats on the same waves
  world.getWaveHeight = (x, z, t) => {
    const size = lerp(0.3, 5, world.storm); // bigger waves in the storm
    return (
      size *
      (Math.sin(x * 0.05 + t * 0.8) * 0.6 +
        Math.sin(z * 0.08 + t * 1.1) * 0.3 +
        Math.sin((x + z) * 0.12 + t * 1.7) * 0.1)
    );
  };
}

export function update(dt, time) {
  uniforms.time.value += dt * lerp(1, 3, world.storm); // moves the ripples, 3x faster in the storm

  // move every point up or down. the plane is lying down, so its z is our up and its y is our -z
  for (let i = 0; i < points.count; i++) {
    points.setZ(i, world.getWaveHeight(points.getX(i), -points.getY(i), time));
  }
  points.needsUpdate = true;

  // lerp(calm, storm, world.storm)
  uniforms.distortionScale.value = lerp(3, 25, world.storm);
  uniforms.waterColor.value.lerpColors(calmColor, stormColor, world.storm);

  // el shams or el amar
  uniforms.sunColor.value.lerpColors(moonColor, sunColor, smoothstep(world.sunDirection.y, -0.1, 0.1));
}
