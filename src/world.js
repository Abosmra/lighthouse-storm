// Shared state between Mohamed and Zeyad.
// Change this file only after telling the other person.
import * as THREE from 'three';

export const world = {
  storm: 0,                                  // 0 = calm sunset, 1 = full storm. Set by ui.js (Zeyad).
  dayLength: 60,                             // seconds for a full day + night (30s to 24min). Set by ui.js.
  sunDirection: new THREE.Vector3(0, 1, 0),  // Set by sky.js (Mohamed).
  getWaveHeight: (x, z, t) => 0,             // Replaced by water.js (Mohamed). Used by boat.js (Zeyad).
  getIslandHeight: (x, z) => 0,              // Replaced by island.js (Mohamed). Used to place models (Zeyad).
  lampPosition: new THREE.Vector3(),         // Set by models.js (Zeyad). Used by beam.js (Mohamed).
  flashLight: null,                          // Set by lights.js (Mohamed). Flashed by lightning.js (Zeyad).
  firePosition: new THREE.Vector3(),         // Set by fire.js (Mohamed). Used for the fire sound in audio.js (Zeyad).
  colliders: [],                             // objects with collision
  walkables: [],                             // objects that are walkable
};
