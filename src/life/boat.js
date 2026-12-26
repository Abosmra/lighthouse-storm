// Zeyad — Moving boat (guide step 2)
// Uses: CatmullRomCurve3. Reads world.getWaveHeight, world.storm.
import * as THREE from 'three';
import { world } from '../world.js';
import { loadModel } from '../loadModel.js';

let boat1 = null;

export async function init(scene, camera, renderer) {
  boat1 = await loadModel('Rowboat', { scene, x: 30, y: 1, z: 120, scale: 0.01, walkable: true });
}

export function update(dt, time) {

  if(boat1){
    boat1.position.set(30,world.getWaveHeight(30,120,time) + 1,120)
    boat1.rotation.z = Math.sin(time * 1.8) * (0.04 + world.storm * 0.14);
    boat1.rotation.x = Math.cos(time * 1.3) * (0.03 + world.storm * 0.1);
  }
}
