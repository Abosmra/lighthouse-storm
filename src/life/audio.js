// Zeyad — Sound (guide step 6)
// Uses: AudioListener on the camera, Audio, PositionalAudio, public/sounds/*. Start only after the #start click.
import * as THREE from 'three';
import { world } from '../world.js';
import { struck } from './lightning.js';

const audioLoader = new THREE.AudioLoader();

let listener = null;
let ocean = null;
let seagulls = null;
let rain = null;
let lightning = null;
let fire = null;

async function loadSound(path,positional = false){
  const buffer = await audioLoader.loadAsync(path);

  const sound = positional
  ? new THREE.PositionalAudio(listener)
  : new THREE.Audio(listener);

  sound.setBuffer(buffer);
  return sound;
}

export async function init(scene, camera, renderer) {
  listener = new THREE.AudioListener();
  camera.add(listener);

  ocean = await loadSound('./sounds/ocean.wav');
  ocean.setLoop(true);

  seagulls = await loadSound('./sounds/seagulls.wav');
  seagulls.setLoop(true);
  seagulls.setVolume(0.3);

  rain = await loadSound('./sounds/rain.mp3');
  rain.setLoop(true);
  rain.setVolume(0);

  lightning = await loadSound('./sounds/lightning.mp4');
  lightning.setLoop(false);
  lightning.setVolume(0);

  fire = await loadSound('./sounds/fire11.wav', true);
  fire.setLoop(true);
  fire.setVolume(0.8);
  fire.setRefDistance(15);

const fireAnchor = new THREE.Object3D();
fireAnchor.position.copy(world.firePosition);
fireAnchor.add(fire);
scene.add(fireAnchor);


  const startBtn = document.getElementById('start');
  const startAudio = async () => {
    await listener.context.resume();

    ocean.play();
    seagulls.play();
    rain.play();
    fire.play();

    if (startBtn)
      startBtn.remove();
  }

  if (startBtn){
    startBtn.addEventListener('click', startAudio, {once: true});
  }
  else{
    window.addEventListener('click', startAudio, {once: true});
  }
}

export function update(dt, time) {

  if(ocean && ocean.isPlaying){
    ocean.setVolume(0.25 + world.storm * 0.55);
  }
  if(seagulls && seagulls.isPlaying){
    seagulls.setVolume(0.3 * (1 - world.storm));
  }

  if(rain && rain.isPlaying){
    rain.setVolume(world.storm * 1.1);
  }

  if(struck && lightning){
    if(lightning.isPlaying) lightning.stop();
    lightning.setVolume(1);
    lightning.play();
  }

  if(fire && fire.isPlaying){
    fire.setVolume(1 - world.storm);
  }
}
