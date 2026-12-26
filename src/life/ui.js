// Zeyad — Storm switch and panel (guide step 7)
// Uses: lil-gui. Moves world.storm smoothly toward a target.
import * as THREE from 'three';
import GUI from 'lil-gui';
import { world } from '../world.js';

const state = { storm: 0 };

/** Creates the top-left storm slider and a non-blocking camera controls HUD. */
export function init(scene, camera, renderer) {
  const gui = new GUI({ title: 'Weather', width: 210 });
  gui.domElement.style.position = 'fixed';
  gui.domElement.style.top = '12px';
  gui.domElement.style.left = '12px';
  gui.domElement.style.right = 'auto';

  gui.add(state, 'storm', 0, 1, 0.01).name('Storm');
  gui.add(world, 'dayLength', 30, 24 * 60, 1).name('Day (s)');

  const controlsBox = document.createElement('div');
  controlsBox.style.cssText = [
    'position: fixed',
    'bottom: 12px',
    'left: 12px',
    'padding: 8px 12px',
    'border-radius: 8px',
    'background: rgba(0, 0, 0, 0.5)',
    'color: rgba(255, 255, 255, 0.9)',
    'font: 12px/1.5 system-ui, sans-serif',
    'pointer-events: none',
    'user-select: none',
  ].join(';');

  controlsBox.innerHTML = [
    '<div style="font-weight: 600; margin-bottom: 4px;">Camera Controls</div>',
    '<div><b>Click</b>: Look around (<b>Esc</b> for sliders)</div>',
    '<div><b>W A S D</b>: Move</div>',
    '<div><b>Space / C</b>: Up / Down (fly), Jump (walk)</div>',
    '<div><b>2x Space</b>: Toggle Fly / Walk</div>',
    '<div><b>Shift</b>: Sprint</div>',
  ].join('');

  document.body.appendChild(controlsBox);
}

export function update(dt, time) {
  world.storm = THREE.MathUtils.lerp(world.storm, state.storm, 1 - Math.exp(-dt * 3));
}
