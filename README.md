# Endless Star Garden

A calm, procedural space-exploration game built with Three.js and the Web Audio API. Every expedition seed produces a deterministic 3×3×3 streaming universe, distinct shader planets, surface biomes, alien species, ruins, anomalies, music, and a persistent visual Space Index.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

Useful visual smoke previews:

- `/?smoke=surface&biome=jungle`
- `/?smoke=surface&biome=ocean`
- `/?smoke=surface&biome=ice`
- `/?smoke=surface&biome=crystal`
- `/?smoke=surface-settlement` — representative humanoid settlement checkpoint

### Docker development

The development container bind-mounts the project and runs Vite with file
polling enabled, so edits hot-reload reliably on macOS, Windows, and Linux.

```bash
npm run docker:dev
```

Open <http://localhost:5173>. Stop it with `Ctrl+C`, then remove the container
and dependency volume when needed:

```bash
docker compose -f compose.dev.yaml down
docker compose -f compose.dev.yaml down --volumes
```

Set a different host port with `DEV_PORT=3000 npm run docker:dev`.

## Production and deployment

Build the static application locally:

```bash
npm run build
npm run preview
```

Build and run the same Nginx image intended for deployment:

```bash
npm run docker:prod
```

Open <http://localhost:8080>. Set another host port with:

```bash
APP_PORT=3000 npm run docker:prod
```

The production image is a multi-stage build:

1. Node 20 installs locked dependencies with `npm ci`.
2. Vite creates the optimized static bundle.
3. Nginx serves only the final bundle with compression, immutable asset
   caching, SPA fallback, security headers, and a `/healthz` endpoint.

For a registry deployment:

```bash
docker build --target production -t your-registry/endless-star-garden:latest .
docker push your-registry/endless-star-garden:latest
```

The container runs as the unprivileged `nginx` user, listens internally on
port `8080`, and includes its own health check. No
runtime secrets or persistent server volume are required; indexed discoveries
continue to live in each player's browser `localStorage`.

## Controls

### Space

- `W/S` or arrow keys — thrust / reverse
- `A/D` or left/right arrows — turn
- Mouse drag — steer and look
- `Space/Ctrl` — rise / descend
- `Shift` — boost
- `E` — scan a nearby planet or anomaly
- `L` — land when close to a non-gas planet
- `J` or `Tab` — visual Space Index
- `H` — help
- `M` — mute
- `` ` `` — chunk/FPS debug telemetry

### Surface

- `WASD` — hover
- Mouse drag or arrows — look
- `Shift` — quick glide
- `E` — scan nearby species or flora
- `R` — return to space

### Phones and tablets

- Left virtual joystick — steer/thrust in space or hover on a surface
- Drag the right side — steer the camera/look direction
- Edge buttons — scan, land/return, boost, rise/descend, Space Index, help, and mute
- Touch controls use responsive safe-area spacing and do not replace desktop input

## Procedural systems

- Exactly the nearest 27 chunks—a 3×3×3 cube—are retained around the ship.
- Chunk content comes from the global seed and integer X/Y/Z chunk coordinates.
- Planet names, palettes, shaders, rings, moons, terrain, flora, species, and rare settlements are deterministic.
- Creatures are assembled from 24 procedural body archetypes with extensive independent trait pools and animated at runtime.
- Rare peaceful humanoid settlements generate small low-poly structures, inhabitants, and pronounceable seeded languages.
- Landed environments use deterministic biome wind, wind-reactive flora and grass, animated water, optional rain, ice storms, crystal-shard drift, larger terrain profiles, and nearby celestial bodies.
- Space nebulae use soft layered shader particles rather than hard-edged sprite blocks.
- Scanned worlds, species, and settlements—including procedural portraits and full survey characteristics—are stored in the Space Index using `localStorage` per expedition seed.
- Space and surface modes include collision responses for planets, asteroids, ruins, flora, and creatures.
- Music and sound are synthesized in real time; there are no external image, music, model, or texture assets.

The experience is intentionally exploration-first. There is no combat, quest, or hard ending.
