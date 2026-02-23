import { runWithHistory, runBatchPlay } from '../../shared/photoshop';
import { DropShadowValues } from './state';
import { setMetadata, getMetadata } from '../../shared/metadata/metadataService';
import { buildDropShadowDescriptors } from '../../shared/photoshop/descriptors/dropShadow';
import { getActiveLayerRef, getActiveDocumentId } from '../../shared/photoshop/domHelpers';

/**
 * Build descriptor stub for dropshadow. Replace with real descriptors after descriptor spike.
 * Returns an array of action descriptors suitable for `action.batchPlay`.
 */
export async function applyDropShadow(values: DropShadowValues) {
  return runWithHistory('Create Dropshadow', async () => {
    const targetRef = await getActiveLayerRef();
    // Build descriptors
    const descriptors = buildDropShadowDescriptors(values, targetRef ?? undefined);
    // Execute via batchPlay
    const res = await runBatchPlay(descriptors, { synchronous: true } as any);
    // write metadata about last apply (best-effort)
    try {
      const docId = await getActiveDocumentId();
      const layerId = targetRef?._id ?? null;
      const prior = await getMetadata('dropshadow', docId, layerId);
      if (prior) {
        // TODO: build and run a replace descriptor to update existing plugin-created effect
      }
      await setMetadata('dropshadow', docId, layerId, { values, timestamp: new Date().toISOString() });
    } catch (err) {
      // ignore metadata failures
    }
    return res;
  });
}
