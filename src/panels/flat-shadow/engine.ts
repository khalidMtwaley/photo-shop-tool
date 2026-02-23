import { runWithHistory, runBatchPlay } from '../../shared/photoshop';
import { FlatShadowValues } from './state';
import { setMetadata, getMetadata } from '../../shared/metadata/metadataService';
import { buildFlatShadowDescriptors } from '../../shared/photoshop/descriptors/flatShadow';
import { getActiveLayerRef, getActiveDocumentId } from '../../shared/photoshop/domHelpers';

export async function applyFlatShadow(values: FlatShadowValues) {
  return runWithHistory('Create Flat Shadow', async () => {
    const targetRef = await getActiveLayerRef();
    const descriptors = buildFlatShadowDescriptors(values, targetRef ?? undefined);
    const res = await runBatchPlay(descriptors, { synchronous: true } as any);
    // write metadata about last apply (and check for prior metadata to support replace)
    try {
      const docId = await getActiveDocumentId();
      const layerId = targetRef?._id ?? null;
      const prior = await getMetadata('flat-shadow', docId, layerId);
      if (prior) {
        // TODO: implement replace descriptor path
      }
      await setMetadata('flat-shadow', docId, layerId, { values, timestamp: new Date().toISOString() });
    } catch (err) {
      // ignore
    }
    return res;
  });
}
