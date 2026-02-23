import { runWithHistory, runBatchPlay } from '../../shared/photoshop';
import { CardShadowValues } from './state';
import { buildCardShadowDescriptors } from '../../shared/photoshop/descriptors/cardShadow';
import { getActiveLayerRef } from '../../shared/photoshop/domHelpers';

export async function applyCardShadow(values: CardShadowValues) {
  return runWithHistory('Create Card Shadow', async () => {
    const targetRef = await getActiveLayerRef();
    const descriptors = buildCardShadowDescriptors(values, targetRef ?? undefined);
    const res = await runBatchPlay(descriptors as any, { synchronous: true } as any);
    return res;
  });
}
