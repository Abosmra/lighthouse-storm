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
      child.receiveShadow = true;
    }
  })

  console.log(path, gltf.animations.map((clip) => clip.name))

  let mixer = null;
  if(gltf.animations.length > 0){
    mixer = new THREE.AnimationMixer(model);
    mixers.push(mixer);
  }
  return { model, animations: gltf.animations, mixer };
}

let stork = null;
let storkAction = null;

export async function init(scene, camera, renderer) {

  const {model, animations: storkAnim, mixer: storkMixer} = await loadAnimatedModel('./models/Stork.glb');
  stork = model;

  stork.position.set(50, 110, 4);
  stork.scale.setScalar(0.06);

  const clip = THREE.AnimationClip.findByName(storkAnim, 'storkFly_B');

  if (clip && storkMixer) {
    storkAction = storkMixer.clipAction(clip);
    storkAction.timeScale = 0.6;
    storkAction.play();
  }
  scene.add(stork);

}

export function update(dt, time) {

  for (const mixer of mixers){
    mixer.update(dt);
  }

  if(stork){
    const radius = 55;
    const speed = 0.45;
    const angle = time * speed;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = 120 + Math.sin(time * 1.5) * 2;

    stork.position.set(x,y,z);

    const nextAngle = angle + 0.05;
    stork.lookAt(
      Math.cos(nextAngle) * radius,
      y,
      Math.sin(nextAngle) * radius
    );
  }

  if(storkAction){
    storkAction.timeScale = 0.4 + world.storm * 0.8;
  }
}
