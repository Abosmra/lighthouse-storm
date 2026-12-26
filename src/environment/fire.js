// Zeyad — Fire (guide step 9)
// Uses: GLTFLoader, public/models/Campfire.glb + Tent.glb, glowing Sprites for the flame, flickering PointLight. Writes world.firePosition.
import * as THREE from "three";
import { world } from "../world.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const { lerp } = THREE.MathUtils;

const puffs = []; // the flame is just a lot of small glowing circles
let flame, material, light;

export async function init(scene, camera, renderer) {
  // name, x, z, size, turn (the tents look at the fire)
  await addModel(scene, "Campfire", 30, 65, 20, 0);
  await addModel(scene, "Tent", 16, 69, 5, 1.8);
  await addModel(scene, "Tent", 46, 61, 5, -1.3);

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

// loads a model and puts it on the sand
async function addModel(scene, name, x, z, size, turn) {
  const gltf = await new GLTFLoader().loadAsync("./models/" + name + ".glb");
  const model = gltf.scene;
  model.scale.setScalar(size);
  model.position.set(x, world.getIslandHeight(x, z), z);
  model.rotation.set(0.1, turn, 0); // 0.1 = lean a bit, cuz the sand goes down to the sea
  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      child.material.metalness = 0; // same as the rocks, nothing here is metal
    }
  });
//add collision
  const box = new THREE.Box3().setFromObject(model);
  world.colliders.push(box);
  scene.add(model);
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
