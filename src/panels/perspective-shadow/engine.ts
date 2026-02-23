import { runWithHistory, runBatchPlay } from '../../shared/photoshop';
import { PerspectiveShadowValues } from './state';
import { buildPerspectiveShadowDescriptors } from '../../shared/photoshop/descriptors/perspectiveShadow';
import { getActiveLayerRef } from '../../shared/photoshop/domHelpers';

export async function applyPerspectiveShadow(values: PerspectiveShadowValues) {
  return runWithHistory('Create Perspective Shadow', async () => {
    const targetRef = await getActiveLayerRef();
    const descriptors = buildPerspectiveShadowDescriptors(values, targetRef ?? undefined);
    const res = await runBatchPlay(descriptors as any, { synchronous: true } as any);
    return res;
  });
}
