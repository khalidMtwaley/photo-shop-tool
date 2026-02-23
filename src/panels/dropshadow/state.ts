export type DropShadowValues = {
  angle: number; // degrees
  distance: number; // px
  steps: number;
  blur: number; // px
  opacityStart: number; // 0-100
  opacityEnd: number; // 0-100
  distribution: number; // 0-100
  color: string; // hex
};

export const defaults: DropShadowValues = {
  angle: -45,
  distance: 24,
  steps: 6,
  blur: 6,
  opacityStart: 60,
  opacityEnd: 10,
  distribution: 50,
  color: '#000000'
};
