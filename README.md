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
| `src/environment/` (sky, water, lights, island, beam, camera) | Mohamed (@Abosmra) |
| `src/life/` (models, boat, animals, rain, lightning, audio, ui), plus `fire.js` and `grass.js` in `src/environment/` | Zeyad (@Abdelmageeed) |
| `src/main.js`, `src/world.js` | Shared: tell the other person before changing |

Every module exports `init(scene, camera, renderer)` and `update(dt, time)`. `main.js` calls them all.
`world.js` holds the shared state (`world.storm` goes from 0 = calm to 1 = storm).

Assets go in `public/models`, `public/textures` and `public/sounds`. Load them as `./models/boat.glb`.

## Workflow

Work on your own branch, merge into `main` every few days, and pull before you start.

## Free asset sources

Always check each asset's licence. CC0 needs no credit; CC BY needs credit in the table below; avoid NC (non-commercial) only if you plan to sell this. Prefer `.glb` for models.

**3D models and animation**
- [Poly Pizza](https://poly.pizza/): low-poly models, mostly CC0
- [Quaternius](https://quaternius.com/): CC0 model packs, including animated animals and characters
- [Kenney](https://kenney.nl/): CC0 packs (boats, nature, buildings)
- [Sketchfab](https://sketchfab.com/): filter by "Downloadable"; check each licence
- [Mixamo](https://www.mixamo.com/): rigged characters and animations (walk, idle)
- [Fab](https://www.fab.com/): has free models; check the licence
- [FreePoly](https://www.freepoly.org/)
- [OpenGameArt](https://opengameart.org/) and [itch.io free assets](https://itch.io/game-assets/free)

**Textures and skies (HDRIs)**
- [Poly Haven](https://polyhaven.com/): CC0 textures, HDRI skies and models
- [ambientCG](https://ambientcg.com/): CC0 textures (rock, sand, grass)
- [FreeStylized](https://freestylized.com/): stylized textures and skyboxes
- [Share Textures](https://www.sharetextures.com/)
- [Textures.com](https://www.textures.com/): free tier, needs an account

**Sound effects**
- [Freesound](https://freesound.org/): filter by CC0 (waves, rain, thunder, fire, seagulls)
- [Mixkit](https://mixkit.co/)
- [SoundBible](https://soundbible.com/free-sound-effects-1.html)
- [Free SFX](https://freesfx.co.uk/)
- [SoundJay](https://www.soundjay.com/)

**Music**
- [FreePD](https://freepd.com/): public domain
- [Free Music Archive](https://freemusicarchive.org/)
- [Incompetech](https://incompetech.com/): CC BY, credit Kevin MacLeod

## Credits

List every model, texture and sound here with its author and licence.

| Asset | Author | Licence | Link |
| --- | --- | --- | --- |
| Tab icon (lighthouse) | Icons8 | Free with link credit | [Lighthouse icon by Icons8](https://icons8.com/icon/69214/lighthouse) |
| Water normal map (`waternormals.jpg`) | three.js authors | MIT | [three.js examples/textures](https://github.com/mrdoob/three.js/tree/dev/examples/textures) |
| Moon (`moon.jpg`) | three.js authors | MIT | [three.js examples/textures/planets](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets) |
| Island (`Island.glb`) | Poly by Google | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Island on Poly Pizza](https://poly.pizza/m/fG9iP5afr7U) |
| Campfire (`Campfire.glb`) | Quaternius | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Bonfire on Poly Pizza](https://poly.pizza/m/Azj9hJwwwG) |
| Tent (`Tent.glb`, only the tent taken from the collection) | Alex Safayan | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Camping Asset Collection on Poly Pizza](https://poly.pizza/m/3nj59_uuCbM) |
| Torch (`Torch.glb`) | CircuitZ | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Torch 1 on Poly Pizza](https://poly.pizza/m/n3s9dem6kZ) |
