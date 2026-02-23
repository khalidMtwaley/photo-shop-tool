/**
 * Metadata service for tracking last-applied panel metadata per document/layer.
 * Stores data in plugin data folder as JSON, with in-memory fallback.
 */
const METADATA_FILE = 'shadow8af.metadata.json';

let inMemory: any = null;

async function readFile() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const uxp = require('uxp');
    const folder = await uxp.storage.localFileSystem.getDataFolder();
    const entries = await folder.getEntries();
    const fileEntry = entries.find((e: any) => e.name === METADATA_FILE);
    if (!fileEntry) return {};
    const file = await folder.getEntry(METADATA_FILE);
    const text = await file.read();
    return JSON.parse(text || '{}');
  } catch (err) {
    return null;
  }
}

async function writeFile(payload: any) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const uxp = require('uxp');
    const folder = await uxp.storage.localFileSystem.getDataFolder();
    const file = await folder.createFile(METADATA_FILE, { overwrite: true });
    await file.write(JSON.stringify(payload, null, 2));
    return true;
  } catch (err) {
    return false;
  }
}

function makeKey(panelId: string, docId?: any, layerId?: any) {
  if (docId && layerId) return `${panelId}:${docId}:${layerId}`;
  if (docId) return `${panelId}:${docId}`;
  return `${panelId}:global`;
}

export async function getMetadata(panelId: string, docId?: any, layerId?: any) {
  if (inMemory) {
    const key = makeKey(panelId, docId, layerId);
    return inMemory[key] || null;
  }
  const data = await readFile();
  if (data === null) return null;
  const key = makeKey(panelId, docId, layerId);
  return data[key] || null;
}

export async function setMetadata(panelId: string, docId: any, layerId: any, payload: any) {
  // keep in-memory first
  if (!inMemory) inMemory = (await readFile()) || {};
  const key = makeKey(panelId, docId, layerId);
  inMemory[key] = { payload, updatedAt: new Date().toISOString() };
  // best-effort write
  await writeFile(inMemory);
}

export async function removeMetadata(panelId: string, docId?: any, layerId?: any) {
  if (!inMemory) inMemory = (await readFile()) || {};
  const key = makeKey(panelId, docId, layerId);
  delete inMemory[key];
  await writeFile(inMemory);
}
