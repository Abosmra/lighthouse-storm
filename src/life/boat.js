// Zeyad — Moving boat (guide step 2)
// Uses: CatmullRomCurve3. Reads world.getWaveHeight, world.storm.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { world } from '../world.js';

const loader = new GLTFLoader();

let boat1 = null;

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

  boat1 = await loadModel('./models/Rowboat.glb');
  scene.add(boat1);
  boat1.position.set(30,1, 120);
  boat1.scale.setScalar(0.01);

  boat1.updateMatrixWorld(true);
  world.walkables.push(boat1);
}

export function update(dt, time) {
  
  if(boat1){
    boat1.position.set(30,world.getWaveHeight(30,120,time) + 1,120)
  }
}
