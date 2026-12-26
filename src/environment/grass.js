// Mohamed — Grass in the wind (guide step 6)
// Uses: loadModel, Grass.glb. Reads world.getIslandHeight, world.storm.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

const { lerp } = THREE.MathUtils;
const tufts = [];
let windTime = 0;

export async function init(scene, camera, renderer) {
  const grassModel = await loadModel('Grass');

  // put the root at y = 0 so rotating tilts from the ground
  const box = new THREE.Box3().setFromObject(grassModel);
  grassModel.children.forEach((child) => (child.position.y -= box.min.y));

  for (let i = 0; i < 2000; i++) {
    const x = THREE.MathUtils.randFloat(-80, 110);
    const z = THREE.MathUtils.randFloat(-60, 100);
    const y = world.getIslandHeight(x, z);

    if (y < 11) continue; // skip water / off the island

    const grass = grassModel.clone();
    grass.position.set(x, y, z);
    grass.rotation.order = 'ZXY'; // spin around Y first, then sway left/right with Z
    grass.rotation.y = Math.random() * Math.PI * 2;
    grass.scale.setScalar(THREE.MathUtils.randFloat(0.8, 1.4));
    scene.add(grass);

    tufts.push({ mesh: grass, phase: x * 0.15 + z * 0.15 });
  }
}

export function update(dt, time) {
  const speed = lerp(2, 9, world.storm);
  const strength = lerp(0.08, 0.5, world.storm);
  windTime += dt * speed;

  for (const tuft of tufts) {
    const sway = Math.sin(windTime + tuft.phase);
    const gust = Math.sin(windTime * 2.3 + tuft.phase * 2) * 0.35 * world.storm;
    tuft.mesh.rotation.z = (sway + gust) * strength;
  }
}
