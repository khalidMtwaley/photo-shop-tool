/* Modal execution wrapper for Photoshop state mutations */
type ModalFn<T> = (context?: any) => Promise<T> | T;

export async function runAsModal<T>(commandName: string, fn: ModalFn<T>): Promise<T> {
  try {
    // Lazy require to keep UXP bundling flexible
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const photoshop = require('photoshop');
    const core = photoshop.core;
    if (!core || !core.executeAsModal) {
      // Fallback: run directly (unsafe) but useful for unit tests
      return await fn();
    }

    let result: T;
    await core.executeAsModal({ commandName }, async () => {
      result = (await fn()) as T;
    });
    // @ts-ignore
    return result;
  } catch (err: any) {
    // Normalize cancellation codes and provide friendly message
    const code = err && err.error && err.error.number ? err.error.number : err?.code;
    if (code === 9) {
      throw new Error('Operation cancelled');
    }
    throw err;
  }
}
