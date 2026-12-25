// Zeyad — Rain (guide step 4)
// Uses: LineSegments + BufferGeometry, setDrawRange. Reads world.storm.
import * as THREE from 'three';
import { world } from '../world.js';

const max_drops = 4000;
const area = 400;
const height = 180;

let rain = null;
let positions = null;
let posAttr = null;
let savedCamera = null;

export function init(scene, camera, renderer) {
  savedCamera = camera;
  positions = new Float32Array(max_drops * 6);

  for(let i = 0; i< max_drops; i++){
    const x = THREE.MathUtils.randFloatSpread(area);
    const y = Math.random() * height;
    const z = THREE.MathUtils.randFloatSpread(area);
    const idx = i * 6;

    // Top of streak
    positions[idx] = x;
    positions[idx + 1] = y;
    positions[idx + 2] = z;

    // Bottom of streak (slightly slanted + 3 units lower)
    positions[idx + 3] = x - 0.4;
    positions[idx + 4] = y - 5;
    positions[idx + 5] = z;
  }

  const geometry = new THREE.BufferGeometry();
  posAttr = new THREE.BufferAttribute(positions,3);
  geometry.setAttribute('position', posAttr);
  geometry.setDrawRange(0,0);

  const material = new THREE.LineBasicMaterial({
    color: 'lightsteelblue',
    transparent: true,
    opacity: 0.45,
  });

  rain = new THREE.LineSegments(geometry, material);
  rain.frustumCulled = false;

  scene.add(rain);
}

export function update(dt, time) {
  if(!rain) return;

  const activeDrops = Math.floor(max_drops * world.storm);
  rain.geometry.setDrawRange(0, activeDrops * 2);
  if(activeDrops === 0) return;

  const fallSpeed = 120;
  const windX = -15;

  for (let i = 0; i < activeDrops; i++){
    //iterator
    const idx = i * 6;

    // moving top vertex (x,y)
    positions[idx] += windX * dt;
    positions[idx + 1] -= fallSpeed * dt;

    // moving bottom vertex(x,y)
    positions[idx + 3] += windX * dt;
    positions[idx + 4] -= fallSpeed * dt;

    // teleports drop back up to top
    if(positions[idx + 4] < savedCamera.position.y - height / 2){
      const x = savedCamera.position.x + THREE.MathUtils.randFloatSpread(area);
      const z = savedCamera.position.z + THREE.MathUtils.randFloatSpread(area);
      positions[idx] = x;
      positions[idx + 1] = savedCamera.position.y + height / 2;
      positions[idx + 2] = z;
      positions[idx + 3] = x - 0.4;
      positions[idx + 4] = savedCamera.position.y + (height / 2) - 5;
      positions[idx + 5] = z;
    }
  }

  posAttr.needsUpdate = true;

}
