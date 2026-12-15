// Shared state between Person A and Person B.
// Change this file only after telling the other person.
import * as THREE from 'three';

export const world = {
  storm: 0,                                  // 0 = calm sunset, 1 = full storm. Set by ui.js (B).
  sunDirection: new THREE.Vector3(0, 1, 0),  // Set by sky.js (A).
  getWaveHeight: (x, z, t) => 0,             // Replaced by water.js (A). Used by boat.js (B).
  getIslandHeight: (x, z) => 0,              // Replaced by island.js (A). Used to place models (B).
  lampPosition: new THREE.Vector3(),         // Set by models.js (B). Used by beam.js (A).
  flashLight: null,                          // Set by lights.js (A). Flashed by lightning.js (B).
  firePosition: new THREE.Vector3(),         // Set by fire.js (A). Used for the fire sound in audio.js (B).
};
