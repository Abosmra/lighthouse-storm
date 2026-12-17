// Mohamed — Island terrain (guide step 5)
// Uses: PlaneGeometry, SimplexNoise from three/addons, vertex colours. Writes world.getIslandHeight.
import * as THREE from "three";
import { world } from "../world.js";
import { SimplexNoise } from "three/addons/math/SimplexNoise.js";

const noise = new SimplexNoise();

const islandSize = 400; // el plane kolo
const islandRadius = 120; // how far the land goes before it sinks into the sea
const maxHeight = 25;

// the height at any x, z. zeyad uses this too to put stuff on the ground
function getIslandHeight(x, z) {
  // 0 in the middle, 1 at the edge of the island
  let distance = Math.sqrt(x * x + z * z) / islandRadius;

  // high in the middle, goes down to the sea at the edge
  let height = maxHeight * (1 - distance * distance);

  // bumps so it doesnt look like a perfect hill
  height += noise.noise(x * 0.02, z * 0.02) * 8; // big bumps
  height += noise.noise(x * 0.08, z * 0.08) * 2; // small bumps

  // cliff on the sunset side (-z) for el lighthouse
  let cliff = THREE.MathUtils.smoothstep(-z, 30, 70);
  if (height > 0) {
    height = height * (1 + cliff * 1.2);
  }

  // flat sea floor under the water
  if (height < -10) height = -10;

  return height;
}

export function init(scene, camera, renderer) {
  let geometry = new THREE.PlaneGeometry(islandSize, islandSize, 256, 256);
  geometry.rotateX(-Math.PI / 2); // lay it flat so the points are x, z

  let positions = geometry.attributes.position;
  let colors = [];

  let sand = new THREE.Color("tan");
  let grass = new THREE.Color("darkolivegreen");
  let rock = new THREE.Color("gray");

  // move every point up to its height and pick its colour
  for (let i = 0; i < positions.count; i++) {
    let x = positions.getX(i);
    let z = positions.getZ(i);
    let y = getIslandHeight(x, z);
    positions.setY(i, y);

    let color;
    if (y < 1.5) {
      color = sand; // near the water
    } else if (y < 18 && z > -40) {
      color = grass; // higher up
    } else {
      color = rock; // top + the cliff
    }
    colors.push(color.r, color.g, color.b);
  }

  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals(); // so the light knows which way each part faces

  let material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
  });

  let island = new THREE.Mesh(geometry, material);
  island.receiveShadow = true;
  island.castShadow = true;
  scene.add(island);

  world.getIslandHeight = getIslandHeight;
}

export function update(dt, time) {
  // el island doesnt move
}
