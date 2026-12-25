// Zeyad — Static models (guide step 1)
// Uses: GLTFLoader, LoadingManager, public/models/*.glb. Writes world.lampPosition.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { world } from '../world.js';

const loader = new GLTFLoader();

async function loadModel(path){
  const gltf = await loader.loadAsync(path);
  const model = gltf.scene;

  model.traverse((child) =>{
    if(child.isMesh){
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return model;
}

export async function init(scene, camera, renderer) {

  //load the models using the written function
  const dock = await loadModel('./models/Dock.glb');
  const lightHouse = await loadModel('./models/Light House.glb');

  //add models to scene
  scene.add(dock);
  scene.add(lightHouse);

  //change position
  dock.position.set(30, world.getIslandHeight(30,105), 105);

  lightHouse.position.set(10, world.getIslandHeight(10, 6) - 2, 6);

  //change size

  lightHouse.scale.setScalar(7);

  //rotate (x,y,z)
  lightHouse.rotation.set(0,0,0);

  dock.updateMatrixWorld(true);
  world.walkables.push(dock);

  lightHouse.traverse((child) => {
  if (child.isMesh) {
    child.material.metalness = 0;
  }
});

  //point the front
  //lightHouse.lookAt(0,0,0);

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
