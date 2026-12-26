// Zeyad — Fire (guide step 9)
// Uses: GLTFLoader, public/models/Campfire.glb + Tent.glb, glowing Sprites for the flame, flickering PointLight. Writes world.firePosition.
import * as THREE from "three";
import { world } from "../world.js";
import { loadModel } from "../loadModel.js";

const { lerp } = THREE.MathUtils;

const puffs = []; // the flame is just a lot of small glowing circles
let flame, material, light;

export async function init(scene, camera, renderer) {
  // rotX: 0.1 leans a bit with the sand slope; the tents look at the fire
  const campfire = await loadModel("Campfire", { scene, x: 30, z: 65, scale: 20, rotX: 0.1 });
  const tent1 = await loadModel("Tent", { scene, x: 16, z: 69, scale: 5, rotX: 0.1, rotY: 1.8 });
  const tent2 = await loadModel("Tent", { scene, x: 46, z: 61, scale: 5, rotX: 0.1, rotY: -1.3 });
  for (const model of [campfire, tent1, tent2]) {
    world.colliders.push(new THREE.Box3().setFromObject(model));
  }

  // the middle of the wood, the fire starts here
  world.firePosition.set(30, world.getIslandHeight(30, 65) + 0.5, 65);

  // el nar. sprites always face the camera
  material = new THREE.SpriteMaterial({
    map: makeGlow(),
    color: new THREE.Color(1, 0.2, 0.02), // orange, looks yellow where a lot of puffs overlap
    opacity: 0.4,
    blending: THREE.AdditiveBlending, // where they overlap it gets brighter, like real fire
    depthWrite: false,
    toneMapped: false,
  });
  flame = new THREE.Group(); // all the puffs together, so the wind can push them all at once
  flame.position.copy(world.firePosition);
  scene.add(flame);
  for (let i = 0; i < 60; i++) {
    const puff = new THREE.Sprite(material);
    puff.position.x = Math.random() - 0.5; // a random spot in the wood
    puff.position.z = Math.random() - 0.5;
    puffs.push(puff);
    flame.add(puff);
  }

  // the light it gives to the camp
  light = new THREE.PointLight("orange", 300, 60);
  light.position.copy(world.firePosition);
  light.position.y += 2; // just above the wood, lower = longer shadows
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024); // bigger = sharper shadows
  light.shadow.normalBias = 0.1; // removes the weird stripes
  scene.add(light);
}

export function update(dt, time) {
  puffs.forEach((puff, i) => {
    const age = (time + i / 60) % 1; // 0 = just born, 1 = dead, then it starts again
    puff.position.y = age * 5; // goes up
    puff.scale.setScalar(2.5 * (1 - age)); // gets smaller until its gone
  });

  // el hawa in the storm: 2 fast waves together so it shakes randomly
  const shake = Math.sin(time * 9) + Math.sin(time * 23);
  flame.rotation.z = -world.storm * (0.7 + shake * 0.15); // the wind pushes it to the side

  // dimmer in the storm, and the light flickers more
  material.opacity = lerp(0.4, 0.2, world.storm);
  light.intensity = lerp(300, 120, world.storm) + shake * lerp(30, 45, world.storm);
}

// draws a white circle with soft edges
function makeGlow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const pen = canvas.getContext("2d");
  pen.fillStyle = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  pen.fillStyle.addColorStop(0, "white");
  pen.fillStyle.addColorStop(1, "transparent");
  pen.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
