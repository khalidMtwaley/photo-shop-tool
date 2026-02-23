/* Validation helpers to check document and layer preconditions */
export async function hasActiveDocument(): Promise<boolean> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const photoshop = require('photoshop');
    const app = photoshop.app;
    // app.activeDocument may throw if none
    const doc = app.activeDocument;
    return !!doc;
  } catch (err) {
    return false;
  }
}

export async function hasActiveLayer(): Promise<boolean> {
  try {
    const photoshop = require('photoshop');
    const app = photoshop.app;
    const doc = app.activeDocument;
    if (!doc) return false;
    const layer = doc.activeLayers && doc.activeLayers.length ? doc.activeLayers[0] : null;
    return !!layer;
  } catch (err) {
    return false;
  }
}

export async function isSmartObjectLayer(): Promise<boolean> {
  try {
    const photoshop = require('photoshop');
    const app = photoshop.app;
    const doc = app.activeDocument;
    if (!doc) return false;
    const layer = doc.activeLayers && doc.activeLayers.length ? doc.activeLayers[0] : null;
    if (!layer) return false;
    // Some layer has kind or indicates smart object via layer.kind
    // Use best-effort check
    // @ts-ignore
    return layer && (layer.isSmartObject || layer.kind === 'smartObject' || layer.kind === 5);
  } catch (err) {
    return false;
  }
}
