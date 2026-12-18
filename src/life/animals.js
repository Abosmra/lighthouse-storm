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
let shark = null;
let sharkAction = null;

export async function init(scene, camera, renderer) {

  const {model: sharkModel, animations: sharkAnim, mixer: sharkMixer} = await loadAnimatedModel('./models/Shark.glb');
  shark = sharkModel;

  //shark.position.set(120,0,120);
  shark.scale.setScalar(1);

  const clip1 = THREE.AnimationClip.findByName(sharkAnim, 'Armature|Swim');

  if(clip1 && sharkMixer){
    sharkAction = sharkMixer.clipAction(clip1);
    sharkAction.timeScale = 0.8;
    sharkAction.play();
  }
  scene.add(shark);

  const {model: storkModel, animations: storkAnim, mixer: storkMixer} = await loadAnimatedModel('./models/Stork.glb');
  stork = storkModel;

  stork.position.set(50, 110, 4);
  stork.scale.setScalar(0.06);

  const clip = THREE.AnimationClip.findByName(storkAnim, 'storkFly_B');

  if (clip && storkMixer) {
    storkAction = storkMixer.clipAction(clip);
    storkAction.play();
  }
  scene.add(stork);

}

export function update(dt, time) {

  for (const mixer of mixers){
    mixer.update(dt);
  }

  if(shark){
    const radius = 180;
    const speed = 0.05;
    const angle = time * speed + Math.PI;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = 0

    shark.position.set(x,y,z);

    const nextAngle = angle +0.05;
    shark.lookAt(
      Math.cos(nextAngle) * radius,
      y,
      Math.sin(nextAngle) * radius
    );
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
