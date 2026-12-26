// Zeyad — Moving boat (guide step 2)
// Uses: CatmullRomCurve3. Reads world.getWaveHeight, world.storm.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

let boat1 = null;

export async function init(scene, camera, renderer) {
  boat1 = await loadModel('Rowboat', { scene, x: 30, y: 1, z: 120, scale: 0.01 });
  boat1.updateMatrixWorld(true);
  world.walkables.push(boat1);
}

export function update(dt, time) {
  
  if(boat1){
    boat1.position.set(30,world.getWaveHeight(30,120,time) + 1,120)
  }
}
