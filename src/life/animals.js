// Zeyad — Seagulls and keeper (guide step 3)
// Uses: GLTFLoader, AnimationMixer (call mixer.update(dt) every frame!).

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { world } from '../world.js';

const loader = new GLTFLoader();
const mixers = [];

async function loadAnimatedModel(path){
  const gltf = await loader.loadAsync(path);
  const model = gltf.scene;

  model.traverse((child) => {
    if(child.isMesh){
      child.castShadow = true;
      child.recieveShadow = true;
    }
  })

  console.log(path, gltf.animations.map((clip) => clip.name))

  let mixer = null;
  if(gltf.animations.length > 0){
    mixer = new THREE.AnimationMixer(model);
    mixer.clipAction(gltf.animations[0]).play();
    mixers.push(mixer);
  }
  return { model, animations: gltf.animations, mixer };
}

export async function init(scene, camera, renderer) {
  //TODO
}

export function update(dt, time) {
  //TODO
}
