// Zeyad — Static models (guide step 1)
// Uses: loadModel, public/models/*.glb. Writes world.lampPosition.
import * as THREE from 'three';
import { OBB } from 'three/addons/math/OBB.js';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

function makeOBB(model, scaleX = 0, scaleZ = 0){

  // save original box rotation
  const savedRot = model.rotation.clone();
  model.rotation.set(0,0,0);
  model.updateMatrixWorld(true);

  // create original box
  const box = new THREE.Box3().setFromObject(model);

  model.rotation.copy(savedRot);
  model.updateMatrixWorld(true);

  const obb = new OBB().fromBox3(box);
  obb.halfSize.x *= scaleX;
  obb.halfSize.z *= scaleZ;

  const rotMat = new THREE.Matrix4().makeRotationFromEuler(model.rotation);
  obb.rotation.setFromMatrix4(rotMat);

  return obb;
}

export async function init(scene, camera, renderer) {

  await loadModel('Dock', { scene, x: 30, z: 105, walkable: true});
  const lightHouse = await loadModel('Light House', { scene, x: 10, z: 6, yOffset: -2, scale: 7});

  //find the dimensions of the model box
  lightHouse.updateMatrixWorld(true);
  world.colliders.push(makeOBB(lightHouse,0.8,0.8));


  const LHbox = new THREE.Box3().setFromObject(lightHouse);
  //set the position of the beam
  world.lampPosition.set(
    lightHouse.position.x,
    LHbox.max.y - 0.5,
    lightHouse.position.z
  );

  // camp: rotX leans a bit with the sand slope; tents face the fire
  const campFire = await loadModel('Campfire', { scene, x: 30, z: 65, scale: 20, rotX: 0.1});

  world.colliders.push(makeOBB(campFire,0.1,0.1));

  const tents = [
  await loadModel('Tent', { scene, x: 16, z: 69, scale: 5, rotX: 0.1, rotY: 1.8}),
  await loadModel('Tent', { scene, x: 46, z: 61, scale: 5, rotX: 0.1, rotY: -1.3}),
  ];

  const sw = 0.75;
  const sd = 0.5;
  world.colliders.push(makeOBB(tents[0],sw,sd), makeOBB(tents[1],sw,sd));


  // rocks on the right and left sides of the island (custom shrunk colliders)
  const rocks = await Promise.all ([
    await loadModel('Rock1', { scene, x: 88, z: 38, yOffset: -1.5, scale: 5, brightness: 2.5 }),
    await loadModel('Rock2', { scene, x: 76, z: 50, yOffset: -0.9, scale: 3, brightness: 2.5 }),
    await loadModel('Rock3', { scene, x: 91, z: 54, yOffset: -0.6, scale: 2, brightness: 2.5 }),
    await loadModel('Rock1', { scene, x: 80, z: 62, yOffset: -0.45, scale: 1.5, brightness: 2.5 }),
    await loadModel('Rock3', { scene, x: -52, z: 12, yOffset: -1.2, scale: 4, brightness: 2.5 }),
    await loadModel('Rock2', { scene, x: -44, z: 24, yOffset: -0.6, scale: 2, brightness: 2.5 }),
  ]);

  for (const rock of rocks) {
    world.colliders.push(makeOBB(rock,0.75,0.75));
  }
}

export function update(dt, time) {
  // static models so update not needed
}
