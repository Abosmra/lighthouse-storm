// Shared model loader for Mohamed and Zeyad.
// Loads a .glb from public/models/, turns on shadows, and optionally places it in the scene.
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { world } from "./world.js";

const loader = new GLTFLoader();

export async function loadModel(name, options = {}) {
  const {
    scene,
    x,
    y,
    z,
    yOffset = 0,
    scale = 1,
    rotX = 0,
    rotY = 0,
    rotZ = 0,
    metalness = 0,
  } = options;

  const gltf = await loader.loadAsync(`./models/${name}.glb`);
  const model = gltf.scene;
  model.animations = gltf.animations;

  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (metalness !== null && child.material && "metalness" in child.material) {
        child.material.metalness = metalness;
      }
    }
  });

  model.scale.setScalar(scale);
  model.rotation.set(rotX, rotY, rotZ);

  if (x !== undefined && z !== undefined) {
    const posY = y !== undefined ? y : world.getIslandHeight(x, z) + yOffset;
    model.position.set(x, posY, z);
  }

  if (scene) scene.add(model);
  return model;
}
