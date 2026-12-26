// Zeyad — Static models (guide step 1)
// Uses: loadModel, public/models/*.glb. Writes world.lampPosition.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

export async function init(scene, camera, renderer) {
  await loadModel('Dock', { scene, x: 30, z: 105, walkable: true });
  const lightHouse = await loadModel('Light House', { scene, x: 10, z: 6, yOffset: -2, scale: 7 });

  //find the dimensions of the model box
  lightHouse.updateMatrixWorld(true);
  const LHbox = new THREE.Box3().setFromObject(lightHouse);
  LHbox.expandByVector(new THREE.Vector3(-6, 0, -6));
  world.colliders.push(LHbox);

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

  // rocks on the right and left sides of the island (custom shrunk colliders)
  const rocks = [
    await loadModel('Rock1', { scene, x: 88, z: 38, yOffset: -1.5, scale: 5, brightness: 2.5 }),
    await loadModel('Rock2', { scene, x: 76, z: 50, yOffset: -0.9, scale: 3, brightness: 2.5 }),
    await loadModel('Rock3', { scene, x: 91, z: 54, yOffset: -0.6, scale: 2, brightness: 2.5 }),
    await loadModel('Rock1', { scene, x: 80, z: 62, yOffset: -0.45, scale: 1.5, brightness: 2.5 }),
    await loadModel('Rock3', { scene, x: -52, z: 12, yOffset: -1.2, scale: 4, brightness: 2.5 }),
    await loadModel('Rock2', { scene, x: -44, z: 24, yOffset: -0.6, scale: 2, brightness: 2.5 }),
  ];

  for (const rock of rocks) {
    rock.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(rock);
    box.expandByVector(new THREE.Vector3(-2, 0, -2));
    world.colliders.push(box);
  }
}

export function update(dt, time) {
  // static models so update not needed
}
