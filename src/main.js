// Shared: renderer, scene, camera and the main loop (Mohamed, guide step 1).
// Change this file only after telling the other person.
import * as THREE from "three";
import "./style.css";

// Mohamed
import * as sky from "./environment/sky.js";
import * as water from "./environment/water.js";
import * as lights from "./environment/lights.js";
import * as island from "./environment/island.js";
import * as grass from "./environment/grass.js";
import * as beam from "./environment/beam.js";
import * as fire from "./environment/fire.js";
import * as cameraControls from "./environment/camera.js";

// Zeyarrr
import * as models from "./life/models.js";
import * as boat from "./life/boat.js";
import * as animals from "./life/animals.js";
import * as rain from "./life/rain.js";
import * as lightning from "./life/lightning.js";
import * as audio from "./life/audio.js";
import * as ui from "./life/ui.js";

// Order matters: the world first, then what lives in it.
const modules = [
  sky,
  water,
  lights,
  island,
  grass,
  fire,
  models,
  beam,
  boat,
  animals,
  rain,
  lightning,
  audio,
  ui,
  cameraControls,
];

// TODO (Mohamed, step 1): create the renderer, scene and camera here.
let renderer, scene, camera;

renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("app").appendChild(renderer.domElement); // inside #app so the mouse reaches the canvas

scene = new THREE.Scene();
//scene.background = new THREE.Color("orange"); was used for testing, but now we have a skybox
camera = new THREE.PerspectiveCamera(
  90,
  window.innerWidth / window.innerHeight,
  0.1,
  20000,
);

for (const m of modules) await m.init(scene, camera, renderer);
const timer = new THREE.Timer();
function loop() {
  timer.update();
  const dt = timer.getDelta(); //different fps without this will result in a faster game
  const time = timer.getElapsed();
  for (const m of modules) m.update(dt, time);
  // TODO (Mohamed, step 1): render the scene, and switch to renderer.setAnimationLoop.
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(loop);
// TODO (Mohamed, step 1): handle window resize.
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
