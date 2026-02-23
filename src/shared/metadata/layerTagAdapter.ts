/**
 * Stub adapter showing how layer-tag metadata could be stored on a layer via batchPlay.
 * This is a placeholder - implementation depends on stable descriptor for writing custom layer metadata.
 */
import { runBatchPlay } from '../photoshop/batchPlay';

export async function setLayerTag(docId: any, layerId: any, panelId: string, data: any) {
  // TODO: implement a batchPlay descriptor that writes custom metadata into the layer descriptor
  const descriptor = [{ _obj: 'shadow8af_setLayerTag_stub', docId, layerId, panelId, data }];
  try { await runBatchPlay(descriptor as any); } catch (err) { /* best-effort */ }
}

export async function getLayerTag(docId: any, layerId: any, panelId: string) {
  // TODO: implement descriptor to read layer tag
  return null;
}
