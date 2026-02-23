export type ISODateString = string;

export interface PresetEnvelope<T = Record<string, any>> {
  id: string;
  name: string;
  panelId: string;
  version: number;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  payload: T;
}

export type PresetStore = Record<string, PresetEnvelope[]>;
