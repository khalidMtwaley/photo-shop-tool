import { PresetService } from '../presets/presetService';
import { PresetEnvelope } from '../presets/presetSchemas';

type Listener<T> = (state: T) => void;

export type PanelStore<TValues> = {
  panelId: string;
  values: TValues;
  ui: {
    isBusy: boolean;
    selectedPresetId?: string | null;
    dirty: boolean;
    validationErrors: string[];
  };
  runtime: Record<string, any>;
  setValues: (patch: Partial<TValues>) => void;
  reset: () => void;
  subscribe: (fn: Listener<PanelStore<TValues>>) => () => void;
  savePreset: (name: string, overwrite?: boolean) => Promise<PresetEnvelope>;
  listPresets: () => Promise<PresetEnvelope[]>;
  loadPreset: (id: string) => Promise<void>;
};

export function createPanelStore<TValues>(panelId: string, defaults: TValues): PanelStore<TValues> {
  const state: PanelStore<TValues> = {
    panelId,
    values: deepClone(defaults),
    ui: { isBusy: false, selectedPresetId: null, dirty: false, validationErrors: [] },
    runtime: {},
    setValues(patch: Partial<TValues>) {
      Object.assign(state.values as any, patch);
      state.ui.dirty = true;
      notify();
    },
    reset() {
      state.values = deepClone(defaults);
      state.ui.dirty = false;
      state.ui.selectedPresetId = null;
      notify();
    },
    subscribe(fn: Listener<PanelStore<TValues>>) {
      listeners.add(fn as any);
      return () => listeners.delete(fn as any);
    },
    async savePreset(name: string, overwrite?: boolean) {
      state.ui.isBusy = true;
      notify();
      try {
        const idToOverwrite = overwrite ? state.ui.selectedPresetId || undefined : undefined;
        const envelope = await PresetService.save(panelId, name, deepClone(state.values), idToOverwrite);
        state.ui.selectedPresetId = envelope.id;
        state.ui.dirty = false;
        return envelope;
      } finally {
        state.ui.isBusy = false;
        notify();
      }
    },
    async listPresets() {
      return PresetService.list(panelId);
    },
    async loadPreset(id: string) {
      const p = await PresetService.get(panelId, id);
      if (!p) throw new Error('Preset not found');
      state.values = deepClone(p.payload) as TValues;
      state.ui.selectedPresetId = p.id;
      state.ui.dirty = false;
      notify();
    }
  } as any;

  const listeners = new Set<Listener<PanelStore<TValues>>>();

  function notify() {
    listeners.forEach(fn => fn(state as any));
  }

  return state;
}

function deepClone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}
