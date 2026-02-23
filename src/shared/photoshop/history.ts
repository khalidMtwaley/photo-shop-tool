import { runAsModal } from './modal';

export async function runWithHistory<T>(commandName: string, fn: () => Promise<T>): Promise<T> {
  // For now this delegates to runAsModal and uses the commandName to create a single undo step.
  return runAsModal(commandName, fn);
}
