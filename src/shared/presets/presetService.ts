import { PresetEnvelope, PresetStore } from './presetSchemas';
import { PresetStorage } from './presetStorage';
import { v4 as uuidv4 } from 'uuid';
// polyfill: if uuid import fails at runtime in UXP build, fallback to a simple id
function createId() {
  try { return uuidv4(); } catch (err) { return 'id-' + Date.now() + '-' + Math.floor(Math.random()*10000); }
}

// Lightweight preset service that stores presets per-panel in a single JSON file.

export class PresetService {
  static async list(panelId: string): Promise<PresetEnvelope[]> {
    const all = (await PresetStorage.loadAll()) as PresetStore;
    return (all && all[panelId]) ? all[panelId] : [];
  }

  static async save(panelId: string, name: string, payload: any, overwriteId?: string): Promise<PresetEnvelope> {
    const all = (await PresetStorage.loadAll()) as PresetStore;
    const now = new Date().toISOString();
    const list = all[panelId] || [];
    if (overwriteId) {
      const idx = list.findIndex(p => p.id === overwriteId);
      if (idx >= 0) {
        list[idx] = {
          ...list[idx],
          name,
          payload,
          version: (list[idx].version || 1) + 1,
          updatedAt: now
        };
        all[panelId] = list;
        await PresetStorage.saveAll(all);
        return list[idx];
      }
    }
    const envelope: PresetEnvelope = {
      id: createId(),
      name,
      panelId,
      version: 1,
      createdAt: now,
      updatedAt: now,
      payload
    };
    all[panelId] = [...list, envelope];
    await PresetStorage.saveAll(all);
    return envelope;
  }

  static async delete(panelId: string, presetId: string): Promise<boolean> {
    const all = (await PresetStorage.loadAll()) as PresetStore;
    const list = all[panelId] || [];
    const newList = list.filter(p => p.id !== presetId);
    all[panelId] = newList;
    await PresetStorage.saveAll(all);
    return true;
  }

  static async get(panelId: string, presetId: string): Promise<PresetEnvelope | null> {
    const list = await PresetService.list(panelId);
    return list.find(p => p.id === presetId) || null;
  }
}
