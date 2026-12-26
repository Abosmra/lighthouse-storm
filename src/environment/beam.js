// Mohamed — Lighthouse beam (guide step 7)
// Uses: two long ConeGeometry that spin together, vertex colours for the fade. Reads world.lampPosition.
import * as THREE from "three";
import { world } from "../world.js";

const beamLength = 8000; // so long u never see the end
const beamRadius = 700; // how wide it is at the far end
// lampPosition is at the roof tip and a bit off the middle of the tower, this moves it to the center of the glass
const lampOffset = new THREE.Vector3(-12.35, -17.2, -1.75);
const fadeDistance = 150; // opacity is half after this much, bigger = fades slower
const spinSpeed = 0.5; // radians per second, about 12 sec for a full turn

let beam;

export function init(scene, camera, renderer) {
  // the cone starts standing with its tip up, so move the tip to 0,0,0 then lay it on its side
  const geometry = new THREE.ConeGeometry(beamRadius, beamLength, 64, 100, true); // 100 slices so the fade is smooth, true = no cap at the end
  geometry.translate(0, -beamLength / 2, 0);
  geometry.rotateZ(Math.PI / 2);

  // every point gets a colour: r, g, b, opacity. the further from the lamp the weaker, bas 3omro ma byewsal zero
  const points = geometry.attributes.position;
  const colors = [];
  for (let i = 0; i < points.count; i++) {
    const distance = points.getX(i); // the cone goes along x
    colors.push(1, 1, 1, 0.35 / (1 + distance / fadeDistance)); // 0.35 = opacity right at the lamp
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4));

  const material = new THREE.MeshBasicMaterial({
    color: "cornsilk",
    vertexColors: true, // use the colours above
    transparent: true,
    depthWrite: false, // so it doesnt hide stuff behind it
    side: THREE.DoubleSide, // still see it from inside
    fog: false,
    toneMapped: false,
  });

  beam = new THREE.Mesh(geometry, material);
  beam.position.copy(world.lampPosition).add(lampOffset);
  scene.add(beam);

  // el tanya faces the other way. its inside the first one, so it spins with it
  const beam2 = new THREE.Mesh(geometry, material);
  beam2.rotation.y = Math.PI;
  beam.add(beam2);
}

export function update(dt, time) {
  beam.rotation.y = time * spinSpeed;
  beam.material.opacity = THREE.MathUtils.lerp(1, 2.5, world.storm); // stronger in the storm
}
