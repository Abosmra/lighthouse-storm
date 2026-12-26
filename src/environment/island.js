// Mohamed — Island (guide step 5)
// Uses: GLTFLoader, Raycaster, public/models/Island.glb + Rock1-3.glb. Writes world.getIslandHeight.
import * as THREE from "three";
import { world } from "../world.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const islandScale = 5; // el model so8ayar, make it bigger
const islandY = 14; // lift it so the grass is above the water and the edges are under it
const seaFloor = -10; // the height when there is no island under u

let island;
const raycaster = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);

// the height at any x, z. zeyad uses this too to put stuff on the ground
function getIslandHeight(x, z) {
  // shoot a ray down and see where it hits the island.
  // start just above the grass, so it starts under the palm leaves and doesnt hit them
  raycaster.set(new THREE.Vector3(x, islandY, z), down);
  let hits = raycaster.intersectObject(island);

  if (hits.length === 0) return seaFloor; // missed, so its the sea
  return hits[0].point.y; // the first hit is the ground
}

export async function init(scene, camera, renderer) {
  let gltf = await new GLTFLoader().loadAsync("./models/Island.glb");
  island = gltf.scene;

  island.scale.setScalar(islandScale);
  island.position.set(24, islandY, 18); // the model isnt centered, so move it to the middle

  island.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      child.material.side = THREE.DoubleSide; // the leaves are flat, so draw them from below too
    }
  });
  scene.add(island);
  island.updateMatrixWorld(true); // the ray needs the new position now, not next frame

  world.getIslandHeight = getIslandHeight;

  // shwayet rocks on the right side of the island
  await addRock(scene, "Rock1", 88, 38, 5);
  await addRock(scene, "Rock2", 76, 50, 3);
  await addRock(scene, "Rock3", 91, 54, 2);
  await addRock(scene, "Rock1", 80, 62, 1.5);

  // w kaman 2 on the left side
  await addRock(scene, "Rock3", -52, 12, 4);
  await addRock(scene, "Rock2", -44, 24, 2);
}

// loads one rock and puts it on the ground at x, z
async function addRock(scene, name, x, z, size) {
  let gltf = await new GLTFLoader().loadAsync("./models/" + name + ".glb");
  let rock = gltf.scene;

  rock.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      child.material.metalness = 0; // rocks arent metal, it made them black
      child.material.color.setScalar(2.5); // brighter
    }
  });

  rock.scale.setScalar(size);
  rock.position.set(x, getIslandHeight(x, z) - size * 0.3, z); // sink it a bit so it doesnt float

  const box = new THREE.Box3().setFromObject(rock);
  world.colliders.push(box);

  scene.add(rock);
}

export function update(dt, time) {
  // el island doesnt move
}
