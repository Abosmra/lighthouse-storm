// Zeyad — Sound (guide step 6)
// Uses: AudioListener on the camera, Audio, PositionalAudio, public/sounds/*. Start only after the #start click.
import * as THREE from 'three';
import { world } from '../world.js';

const audioLoader = new THREE.AudioLoader();

let listener = null;
let ocean = null;
let seagulls = null;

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
  ocean.setVolume(0.3);

  seagulls = await loadSound('./sounds/seagulls.wav');
  seagulls.setLoop(true);
  seagulls.setVolume(0.5);


  const startBtn = document.getElementById('start');
  const startAudio = async () => {
    await listener.context.resume();

    ocean.play();
    seagulls.play();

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
    seagulls.setVolume(0.5 * (1 - world.storm));
  }
}
