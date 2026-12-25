// Zeyad — Lightning and thunder (guide step 5)
// Uses: Line / TubeGeometry. Reads world.storm, world.flashLight.
import * as THREE from 'three';
import { world } from '../world.js';

let bolt = null;
let flash = 0;
let nextStrike = 2;
export let struck = false;

function buildBoltPoints() {
  const points = [];
  let x = THREE.MathUtils.randFloatSpread(240);
  let z = THREE.MathUtils.randFloatSpread(240);
  const steps = 12;

  for (let i = 0; i <= steps; i++) {
    const y = THREE.MathUtils.lerp(220, 0, i / steps);
    if (i > 0 && i < steps) {
      x += THREE.MathUtils.randFloatSpread(16);
      z += THREE.MathUtils.randFloatSpread(16);
    }
    points.push(new THREE.Vector3(x, y, z));
  }

  return points;
}

export function init(scene, camera, renderer) {

  const geometry = new THREE.BufferGeometry().setFromPoints(buildBoltPoints());
  const material = new THREE.LineBasicMaterial({
    color: 'white',
    transparent: true,
    opacity: 0
  });

  bolt = new THREE.Line(geometry, material);
  bolt.visible = false;
  scene.add(bolt);
}

export function update(dt, time) {
  if (!bolt) return;

  struck = false;

  if (flash > 0) {
    flash = Math.max(0, flash - dt * 5);
    bolt.material.opacity = flash;
    bolt.visible = flash > 0;

    if (world.flashLight) {
      world.flashLight.intensity = flash * 12;
    }
  }

  if (world.storm > 0.3) {
    nextStrike -= dt;
    if (nextStrike <= 0) {
      bolt.geometry.setFromPoints(buildBoltPoints());
      flash = 1;
      struck = true;
      bolt.visible = true;
      nextStrike = THREE.MathUtils.randFloat(2, 5) / world.storm;
    }
  }
}
