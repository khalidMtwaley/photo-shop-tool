# Descriptor recording spike — how to replace stub descriptors with real batchPlay descriptors

This guide shows the recommended, low-risk workflow to record Photoshop actions, extract reliable `batchPlay` descriptors, and integrate them into the `shadow8af` descriptor builders.

Overview
- Use Photoshop's Actions panel and the DOM `Copy as JavaScript` feature to capture stable descriptors.
- Extract the descriptors array from the recorded JS, parameterize it, and place it in `src/shared/photoshop/descriptors/`.
- Replace the `build*DescriptorStub(...)` functions in each panel's `engine.ts` with the new parameterized builder.
- Keep descriptor builders pure and small; call them only from engine functions which run inside `runWithHistory(...)`.

Safety checklist before recording
- Work in a disposable test file or copy of your document.
- Record actions against a typical target layer (raster) so copied descriptors reflect the expected layer references.
- Avoid copying very large or destructive operations during the spike; aim for minimal steps that reproduce the effect.

Recording steps (Photoshop)
1. Open a representative test document and select a target layer.
2. Open the Actions panel and create a new action set (optional) and new action.
3. Start recording and perform the effect steps manually (e.g., create layer, duplicate, apply blur, transform, opacity changes, etc.).
4. Stop recording.
5. In the Actions panel, open the action's menu and choose `Copy as JavaScript`.
6. Paste the copied JS into a text editor. The generated code will include an `action.batchPlay([...], ...)` call.

Extracting descriptors
- Identify the `action.batchPlay([...], { ... })` call.
- The first argument is the array of descriptors you need. Copy that array and save it into a new file under `src/shared/photoshop/descriptors/` as a constant.

Parameterizing descriptors (pattern)
1. Create a new file, e.g. `src/shared/photoshop/descriptors/dropShadow.ts`.
2. Export a function that accepts a typed input (panel values and target layer ref) and returns the descriptors array.

Example (pattern only — do NOT paste recorded proprietary descriptors here):

```ts
// src/shared/photoshop/descriptors/dropShadow.ts
import type { DropShadowValues } from '../../panels/dropshadow/state';

export function buildDropShadowDescriptors(values: DropShadowValues, targetRef?: any) {
  // Replace the placeholder below with the recorded descriptor array.
  const descriptors: any[] = [
    /* pasted descriptors array here */
  ];

  // Post-process descriptors: replace fixed-layer references with `targetRef` where needed.
  // e.g. descriptors[0]._target = targetRef

  return descriptors;
}
```

Integration steps
1. Import the new builder in the panel engine, for example:

```ts
import { buildDropShadowDescriptors } from '../../shared/photoshop/descriptors/dropShadow';
```

2. Call the new builder inside the engine to produce descriptors, then run them via `runBatchPlay` from the modal/history wrappers. Example pattern:

```ts
// inside src/panels/dropshadow/engine.ts
const targetRef = /* build target reference using domHelpers or UXP DOM */;
const descriptors = buildDropShadowDescriptors(values, targetRef);
const res = await runBatchPlay(descriptors, { synchronous: true });
```

Notes on layer references
- Recorded descriptors often contain hard-coded references like `layer: { _ref: "layer", _id: 123 }` or document-specific indexes.
- Replace those references with neutral `targetRef` objects. See `src/shared/photoshop/domHelpers.ts` (TODO) for helpers to build proper layer/document refs using the UXP DOM API or batchPlay layer selectors.

Testing locally
1. Build the plugin: `npm run build`.
2. Open UXP Developer Tool and load the plugin folder (point to `manifest.json`).
3. Open the panel and run the action. Monitor the UXP console for batchPlay output or errors.
4. Validate undo behavior — the action should be grouped into a single history step.

Debugging tips
- If batchPlay returns an error, copy the error object and examine the action descriptor index it references. This often points to the offending descriptor or property.
- Add `console.debug('descriptors', JSON.stringify(descriptors))` before running `runBatchPlay(...)` while developing (hide behind debug flag in production).

Best practices
- Keep builders pure and deterministic: input -> descriptors array.
- Do not hard-code document/layer IDs — use placeholders and replace them programmatically.
- Parameterize colors, sizes, angles, opacity values only — keep generated descriptor structure unchanged unless you understand the meaning of each property.
- Hide verbose logging under a debug flag.

Where to put files
- New descriptor builders: `src/shared/photoshop/descriptors/*.ts`
- DOM helpers (for building target refs): `src/shared/photoshop/domHelpers.ts`
- Keep engine code in panels calling these builders as demonstrated in `src/panels/*/engine.ts`.

Acceptance checklist after integrating descriptors
- Panel `Apply` produces the visible effect as expected.
- Single undo step per apply.
- Reapplying the same settings doesn't produce duplicate accumulation (if update mode is implemented).
- Descriptors run without throwing batchPlay errors.

If you'd like, I can:
- provide a starter `domHelpers.ts` that shows how to resolve active document/layer refs for replacement in descriptors, and
- provide a concrete example of converting a small recorded descriptor array into a parameterized builder (if you paste the recorded `action.batchPlay([...])` snippet here I can transform it).
