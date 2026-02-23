import { runWithHistory, runBatchPlay } from '../../shared/photoshop';
import { SelectiveBlurValues } from './state';
import { buildSelectiveBlurDescriptors } from '../../shared/photoshop/descriptors/selectiveBlur';
import { getActiveLayerRef } from '../../shared/photoshop/domHelpers';

export async function applySelectiveBlur(values: SelectiveBlurValues) {
  return runWithHistory('Apply Selective Blur', async () => {
    const targetRef = await getActiveLayerRef();
    const descriptors = buildSelectiveBlurDescriptors(values, targetRef ?? undefined);
    const res = await runBatchPlay(descriptors as any, { synchronous: true } as any);
    return res;
  });
}
