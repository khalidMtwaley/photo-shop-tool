/*
  File-backed preset storage adapter for UXP.
  - Stores all panel presets in a single JSON file in the plugin data folder.
  - Falls back to in-memory storage if filesystem APIs are unavailable.
*/

const STORAGE_FILENAME = 'shadow8af.presets.json';

let inMemoryStore: any = null;

async function readFromFileSystem(): Promise<any> {
  try {
    // UXP storage API
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const uxp = require('uxp');
    const folder = await uxp.storage.localFileSystem.getDataFolder();
    const entries = await folder.getEntries();
    const fileEntry = entries.find((e: any) => e.name === STORAGE_FILENAME);
    if (!fileEntry) return {};
    const file = await folder.getEntry(STORAGE_FILENAME);
    const text = await file.read();
    return JSON.parse(text || '{}');
  } catch (err) {
    return null;
  }
}

async function writeToFileSystem(data: any): Promise<boolean> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const uxp = require('uxp');
    const folder = await uxp.storage.localFileSystem.getDataFolder();
    // create or overwrite file
    const file = await folder.createFile(STORAGE_FILENAME, { overwrite: true });
    await file.write(JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    return false;
  }
}

export class PresetStorage {
  static async loadAll(): Promise<any> {
    if (inMemoryStore) return inMemoryStore;
    const fs = await readFromFileSystem();
    if (fs === null) {
      inMemoryStore = {};
      return inMemoryStore;
    }
    inMemoryStore = fs || {};
    return inMemoryStore;
  }

  static async saveAll(payload: any): Promise<void> {
    inMemoryStore = payload;
    const ok = await writeToFileSystem(payload);
    if (!ok) {
      // if write failed, keep in memory only
      return;
    }
  }
}
