// Mohamed — Sky, sun, moon and the day cycle (guide step 2)
// Uses: Sky from 'three/addons/objects/Sky.js', PMREMGenerator, public/textures/moon.jpg. Writes world.sunDirection.
import * as THREE from "three";
import { world } from "../world.js";
import { Sky } from "three/addons/objects/Sky.js";

const { lerp, smoothstep } = THREE.MathUtils;

const dayLength = 60; // seconds for a full day + night

export const nightColor = new THREE.Color(0.003, 0.004, 0.01); // almost black, a tiny bit blue
export const lightDirection = new THREE.Vector3(); // the sun in the day, the moon at night

let scene, renderer, sky, skySettings, wheel, sun, moon, stars;
let generator, skyScene, photo;
let photoTimer = 0;

export function init(mainScene, camera, mainRenderer) {
  scene = mainScene;
  renderer = mainRenderer;
  scene.background = new THREE.Color("black");
  scene.environmentIntensity = 0.3; // the sky is very bright, use only some of its light

  // el sama. additive = gets added on top of the background, so at night we see the dark blue
  sky = new Sky();
  sky.scale.setScalar(10000);
  sky.material.transparent = true;
  sky.material.blending = THREE.AdditiveBlending;
  sky.renderOrder = -1; // draw it before other transparent stuff
  skySettings = sky.material.uniforms;
  skySettings.showSunDisc.value = 0; // just the glow, no hard circle
  skySettings.mieCoefficient.value = 0.002; // small glow around the sun
  skySettings.mieDirectionalG.value = 0.95;

  // a big invisible wheel around the island, the sun on one end and the moon on the other
  wheel = new THREE.Group();
  wheel.rotation.x = -Math.PI / 4; // tilt it, so they pass at 45 degrees and not right above us
  scene.add(wheel);

  sun = new THREE.Object3D(); // empty, the sky draws the sun glow for us
  sun.position.x = 3000;
  wheel.add(sun);

  // el amar, just a ball with a moon picture
  const picture = new THREE.TextureLoader().load("./textures/moon.jpg");
  picture.colorSpace = THREE.SRGBColorSpace;
  moon = new THREE.Mesh(
    new THREE.SphereGeometry(150),
    new THREE.MeshBasicMaterial({ map: picture, fog: false, toneMapped: false }),
  );
  moon.position.x = -3000;
  wheel.add(moon);

  // el nogoom, 1500 dots in random directions, all far away = a big sphere of stars around us
  const dots = [];
  for (let i = 0; i < 1500; i++) {
    dots.push(new THREE.Vector3().randomDirection().multiplyScalar(4000));
  }
  stars = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(dots),
    new THREE.PointsMaterial({
      size: 2, // in pixels
      sizeAttenuation: false, // same size even tho they r far
      transparent: true, // so we can fade them
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  );
  scene.add(stars); // not on the wheel, they have their own speed

  generator = new THREE.PMREMGenerator(renderer);
  skyScene = new THREE.Scene();
  spinWheel(0);
  takePhoto();
}

export function update(dt, time) {
  spinWheel(time);

  const sunY = world.sunDirection.y; // how high the sun is, less than 0 = night
  const day = smoothstep(sunY, 0, 0.5);
  const night = 1 - smoothstep(sunY, -0.3, 0);

  // brightness, lower = darker
  renderer.toneMappingExposure = lerp(0.5, 0.2, day) * lerp(1, 0.25, world.storm);
  scene.background.copy(nightColor).multiplyScalar(night);
  stars.material.opacity = night * (1 - world.storm); // only at night, and the storm clouds hide them
  stars.visible = stars.material.opacity > 0; // dont draw them at all in the day

  // el clouds move, and get thicker in the storm
  skySettings.time.value = time;
  skySettings.cloudCoverage.value = lerp(0.4, 1, world.storm);
  skySettings.cloudDensity.value = lerp(0.4, 0.9, world.storm);

  // new photo every second, not every frame cuz its slow
  photoTimer += dt;
  if (photoTimer > 1) {
    takePhoto();
    photoTimer = 0;
  }
}

// spin the wheel, the sun and moon move with it
function spinWheel(time) {
  wheel.rotation.z = (time / dayLength) * Math.PI * 2 + Math.PI / 4; // + pi/4 = start in the morning
  stars.rotation.z = wheel.rotation.z / 10; // el nogoom 10x slower
  moon.rotation.y = time * 0.1; // el amar spins slowly around itself, about 1 min for a full turn

  // where did they end up
  sun.getWorldPosition(world.sunDirection).normalize();
  skySettings.sunPosition.value.copy(world.sunDirection);

  // the light comes from the one that is up
  const up = world.sunDirection.y > 0 ? sun : moon;
  up.getWorldPosition(lightDirection).normalize();
}

// takes a 360 photo of the sky and uses it as lighting (pmrem)
function takePhoto() {
  if (photo) photo.dispose(); // throw away the old one
  skyScene.add(sky);
  photo = generator.fromScene(skyScene);
  scene.environment = photo.texture;
  scene.add(sky); // rag3 el sky lel world
}
