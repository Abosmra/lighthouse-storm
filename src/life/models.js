// Zeyad — Static models (guide step 1)
// Uses: loadModel, public/models/*.glb. Writes world.lampPosition.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

export async function init(scene, camera, renderer) {
  const dock = await loadModel('Dock', { scene, x: 30, z: 105 });
  dock.updateMatrixWorld(true);
  world.walkables.push(dock);

  const lightHouse = await loadModel('Light House', { scene, x: 10, z: 6, yOffset: -2, scale: 7 });

  //find the dimensions of the model box
  const LHbox = new THREE.Box3().setFromObject(lightHouse);
  LHbox.expandByVector(new THREE.Vector3(-6,0,-6));
  world.colliders.push(LHbox);

  //set the position of the beam
  world.lampPosition.set(
    lightHouse.position.x,
    LHbox.max.y - 0.5,
    lightHouse.position.z
  )
}

export function update(dt, time) {
  // static models so update not needed
}
