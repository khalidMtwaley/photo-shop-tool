# shadow8af — Photoshop UXP plugin (scaffold)

This repository is a TypeScript-first scaffold for the `shadow8af` Photoshop UXP plugin.

Quick tasks:

1. Install dependencies:

```bash
npm install
```

2. Build TypeScript to `dist/`:

```bash
npm run build
```

3. Run type-checking (quick QA):

```bash
npm test
```

4. Package release zip (includes `manifest.json`, `dist/`, `styles/`, `docs/`):

```bash
npm run pack
```

5. Load the plugin with the UXP Developer Tool pointing at this folder and open `manifest.json`.

Notes:
- This repository now includes Phase 1..v1.1 scaffolding: shared UI, custom controls, preset engine, Photoshop wrappers, all 6 panel UIs (with descriptor stubs), metadata tracking, and QA/packaging scripts.
- Descriptor builders are currently stubs and must be replaced with recorded descriptors (`Copy as JavaScript`) for full Photoshop parity.
