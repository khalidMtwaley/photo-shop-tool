/**
 * DOM helpers to resolve target references for batchPlay descriptors.
 * These are best-effort utilities — descriptor payloads may need adjustment
 * depending on the exact descriptor structure you record from Photoshop.
 */
export async function getActiveDocumentId(): Promise<number | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const photoshop = require('photoshop');
    const app = photoshop.app;
    const doc = app.activeDocument;
    return doc?.id ?? null;
  } catch (err) {
    return null;
  }
}

export async function getActiveLayerRef(): Promise<any | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const photoshop = require('photoshop');
    const app = photoshop.app;
    const doc = app.activeDocument;
    if (!doc) return null;
    const layer = doc.activeLayers && doc.activeLayers.length ? doc.activeLayers[0] : null;
    if (!layer) return null;
    // Return a batchPlay-friendly layer reference placeholder.
    // Many recorded descriptors use { _ref: 'layer', _id: <number> }
    return { _ref: 'layer', _id: layer.id };
  } catch (err) {
    return null;
  }
}
