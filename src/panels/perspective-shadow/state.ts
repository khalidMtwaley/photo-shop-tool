export type PerspectiveShadowValues = {
  angle: number;
  distancePercent: number; // percent of layer bounds
  opacity: number;
  color: string;
  verticalBlur: number;
  angledBlur: number;
  gaussianBlur: number;
  fade: boolean;
};

export const defaults: PerspectiveShadowValues = {
  angle: -45,
  distancePercent: 30,
  opacity: 50,
  color: '#000000',
  verticalBlur: 0,
  angledBlur: 0,
  gaussianBlur: 6,
  fade: true
};
