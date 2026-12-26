// Zeyad — Static models (guide step 1)
// Uses: loadModel, public/models/*.glb. Writes world.lampPosition.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

export async function init(scene, camera, renderer) {
  await loadModel('Dock', { scene, x: 30, z: 105, walkable: true });
  const lightHouse = await loadModel('Light House', { scene, x: 10, z: 6, yOffset: -2, scale: 7, collider: true });

  //find the dimensions of the model box
  const LHbox = new THREE.Box3().setFromObject(lightHouse);

  //set the position of the beam
  world.lampPosition.set(
    lightHouse.position.x,
    LHbox.max.y - 0.5,
    lightHouse.position.z
  );

  // camp: rotX leans a bit with the sand slope; tents face the fire
  await loadModel('Campfire', { scene, x: 30, z: 65, scale: 20, rotX: 0.1, collider: true });
  await loadModel('Tent', { scene, x: 16, z: 69, scale: 5, rotX: 0.1, rotY: 1.8, collider: true });
  await loadModel('Tent', { scene, x: 46, z: 61, scale: 5, rotX: 0.1, rotY: -1.3, collider: true });

  // rocks on the right side of the island
  await loadModel('Rock1', { scene, x: 88, z: 38, yOffset: -1.5, scale: 5, brightness: 2.5, collider: true });
  await loadModel('Rock2', { scene, x: 76, z: 50, yOffset: -0.9, scale: 3, brightness: 2.5, collider: true });
  await loadModel('Rock3', { scene, x: 91, z: 54, yOffset: -0.6, scale: 2, brightness: 2.5, collider: true });
  await loadModel('Rock1', { scene, x: 80, z: 62, yOffset: -0.45, scale: 1.5, brightness: 2.5, collider: true });

  // rocks on the left side
  await loadModel('Rock3', { scene, x: -52, z: 12, yOffset: -1.2, scale: 4, brightness: 2.5, collider: true });
  await loadModel('Rock2', { scene, x: -44, z: 24, yOffset: -0.6, scale: 2, brightness: 2.5, collider: true });
}

// why is this needed if the models are static/ dont have animations?
export function update(dt, time) {
  // TODO
}
