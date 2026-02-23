export type FlatShadowValues = {
  angle: number; // degrees
  distance: number; // px
  steps: number;
  blur: number; // px (usually 0 for hard edges)
  opacity: number; // 0-100
  fade: boolean;
  color: string; // hex
};

export const defaults: FlatShadowValues = {
  angle: -45,
  distance: 96,
  steps: 8,
  blur: 0,
  opacity: 70,
  fade: true,
  color: '#000000'
};
