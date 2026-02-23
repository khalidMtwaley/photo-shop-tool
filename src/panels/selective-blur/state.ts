export type SelectiveBlurValues = {
  origin: 'selection' | 'layer';
  angle: number;
  steps: number;
  gaussian: number;
  motion: number;
  distribution: number;
};

export const defaults: SelectiveBlurValues = {
  origin: 'layer',
  angle: 0,
  steps: 5,
  gaussian: 10,
  motion: 0,
  distribution: 50
};
