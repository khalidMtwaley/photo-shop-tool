/* batchPlay wrapper for executing action descriptors */
type BatchPlayOptions = { synchronous?: boolean };

export async function runBatchPlay(descriptors: any[], options: BatchPlayOptions = {}) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const photoshop = require('photoshop');
    const action = photoshop.action;
    if (!action || !action.batchPlay) {
      throw new Error('batchPlay API not available');
    }
    const res = await action.batchPlay(descriptors, { synchronous: !!options.synchronous });
    return res;
  } catch (err) {
    // Re-throw with normalized message for UI consumption
    throw err;
  }
}
