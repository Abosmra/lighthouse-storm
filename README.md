# Lighthouse Storm

A Three.js scene: a lighthouse on a rocky island at sunset, with a switch that turns it into a storm with rain, lightning and thunder.

## Run it

```
npm install
npm run dev
```

## Who owns what

| Folder / file | Owner |
| --- | --- |
| `src/environment/` (sky, water, lights, island, grass, beam, camera) | Person A |
| `src/life/` (models, boat, animals, rain, lightning, fire, audio, ui) | Person B |
| `src/main.js`, `src/world.js` | Shared: tell the other person before changing |

Every module exports `init(scene, camera, renderer)` and `update(dt, time)`. `main.js` calls them all.
`world.js` holds the shared state (`world.storm` goes from 0 = calm to 1 = storm).

Assets go in `public/models`, `public/textures` and `public/sounds`. Load them as `./models/boat.glb`.

## Workflow

Work on your own branch, merge into `main` every few days, and pull before you start.

## Credits

List every model, texture and sound here with its author and licence.

| Asset | Author | Licence | Link |
| --- | --- | --- | --- |
