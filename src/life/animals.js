// Zeyad — Seagulls and keeper (guide step 3)
// Uses: GLTFLoader, AnimationMixer (call mixer.update(dt) every frame!).

import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { world } from '../world.js';

const loader = new GLTFLoader();
const mixers = [];

async function loadAnimatedModel(path, createMixer = true) {
  const gltf = await loader.loadAsync(path);
  const model = gltf.scene;

  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  })

  console.log(path, gltf.animations.map((clip) => clip.name))

  let mixer = null;
  if (createMixer && gltf.animations.length > 0) {
    mixer = new THREE.AnimationMixer(model);
    mixers.push(mixer);
  }
  return { model, animations: gltf.animations, mixer };
}

const storks = [];
const sharks = [];

//MAIN FUNCTION
///////////////////////////////////
export async function init(scene, camera, renderer) {

  const { model: sharkModel, animations: sharkAnim } = await loadAnimatedModel('./models/Shark.glb', false);

  const swimClip = THREE.AnimationClip.findByName(sharkAnim, 'Armature|Swim');

  for (let i = 0; i < 6; i++) {
    const model = SkeletonUtils.clone(sharkModel);
    model.scale.setScalar(1);

    let action = null;
    if (swimClip) {
      const mixer = new THREE.AnimationMixer(model);
      action = mixer.clipAction(swimClip);
      action.time = Math.random() * swimClip.duration;
      action.play();
      mixers.push(mixer);
    }

    const dir = i % 2 === 0 ? 1 : -1;

    sharks.push({
      model,
      action,
      radius: 180 + i * 10,
      speed: (0.05 + Math.random() * 0.07) * dir,
      baseY: -1.5,
      offset: (i / 6) * Math.PI * 2
    })
    scene.add(model);
  }


  const { model: storkModel, animations: storkAnim } = await loadAnimatedModel('./models/Stork.glb', false);
  const flyClip = THREE.AnimationClip.findByName(storkAnim, 'storkFly_B');

  for (let i = 0; i < 10; i++) {
    const model = SkeletonUtils.clone(storkModel);
    model.scale.setScalar(0.06);

    let action = null;
    if (flyClip) {
      const mixer = new THREE.AnimationMixer(model);
      action = mixer.clipAction(flyClip);
      action.time = Math.random() * flyClip.duration;
      action.play();
      mixers.push(mixer);
    }

    const dir = i % 2 === 0 ? 1 : -1;

    storks.push({
      model,
      action,
      radius: 45 + i * 10,
      speed: (0.35 + Math.random() * 0.5) * dir,
      baseY: 110 + Math.random() * 50,
      offset: (i / 10) * Math.PI * 2
    })
    scene.add(model);
  }
}

export function update(dt, time) {

  for (const mixer of mixers) {
    mixer.update(dt);
  }


  for (const s of sharks) {

    const angle = time * s.speed + s.offset;
    const x = Math.cos(angle) * s.radius;
    const z = Math.sin(angle) * s.radius;
    const y = s.baseY;

    s.model.position.set(x, y, z);

    const nextAngle = angle + Math.sign(s.speed) * 0.05;
    s.model.lookAt(
      Math.cos(nextAngle) * s.radius,
      y,
      Math.sin(nextAngle) * s.radius
    );

    if (s.action) {
      s.action.timeScale = 0.4 + world.storm * 0.8;
    }
  }

  for (const s of storks) {

    const angle = time * s.speed + s.offset;
    const x = Math.cos(angle) * s.radius;
    const z = Math.sin(angle) * s.radius;
    const y = s.baseY + Math.sin(time * 1.5 + s.offset) * 2;

    s.model.position.set(x, y, z);

    const nextAngle = angle + Math.sign(s.speed) * 0.05;
    s.model.lookAt(
      Math.cos(nextAngle) * s.radius,
      y,
      Math.sin(nextAngle) * s.radius
    );

    if (s.action) {
      s.action.timeScale = 0.4 + world.storm * 0.8;
    }
  }
}
