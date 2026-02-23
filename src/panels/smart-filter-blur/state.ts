export type SmartFilterBlurValues = {
  applyGaussian: boolean;
  applyMotion: boolean;
  applyAngled: boolean;
  gaussianAmount: number;
  motionAmount: number;
  angledAmount: number;
};

export const defaults: SmartFilterBlurValues = {
  applyGaussian: true,
  applyMotion: false,
  applyAngled: false,
  gaussianAmount: 8,
  motionAmount: 12,
  angledAmount: 10
};
