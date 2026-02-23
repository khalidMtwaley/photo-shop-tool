export type CardShadowValues = {
  angle: number;
  distance: number;
  pathBlur: boolean;
  edgeBlur: number;
  warp: boolean;
  warpAmount: number;
  color: string;
};

export const defaults: CardShadowValues = {
  angle: -45,
  distance: 24,
  pathBlur: false,
  edgeBlur: 6,
  warp: false,
  warpAmount: 8,
  color: '#000000'
};
