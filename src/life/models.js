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
  world.colliders.push(LHbox);
  const size = LHbox.getSize(new THREE.Vector3());
  console.log('size (W,H,D): ', size);
  console.log('Bottom y: ', LHbox.min.y,' Top y: ', LHbox.max.y);

  //set the position of the beam
  world.lampPosition.set(
    lightHouse.position.x,
    LHbox.max.y - 0.5,
    lightHouse.position.z
  )
}

// why is this needed if the models are static/ dont have animations?
export function update(dt, time) {
  // TODO
}
