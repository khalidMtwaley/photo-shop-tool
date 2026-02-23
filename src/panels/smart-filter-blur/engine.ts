import { runWithHistory, runBatchPlay, isSmartObjectLayer } from '../../shared/photoshop';
import { SmartFilterBlurValues } from './state';
import { buildSmartFilterBlurDescriptors } from '../../shared/photoshop/descriptors/smartFilterBlur';
import { getActiveLayerRef } from '../../shared/photoshop/domHelpers';

export async function applySmartFilterBlur(values: SmartFilterBlurValues) {
  return runWithHistory('Apply Smart Filter Blur', async () => {
    const smartOK = await isSmartObjectLayer();
    if (!smartOK) {
      // For v1, we append and inform user; UI should show message — here we throw to allow UI to catch
      throw new Error('Smart Filter Blur requires a Smart Object layer');
    }
    const targetRef = await getActiveLayerRef();
    const descriptors = buildSmartFilterBlurDescriptors(values, targetRef ?? undefined);
    const res = await runBatchPlay(descriptors as any, { synchronous: true } as any);
    return res;
  });
}
