import { PresetSelectiveBlurValues } from '../../../panels/selective-blur/state';

export function buildSelectiveBlurDescriptors(values: PresetSelectiveBlurValues, targetRef?: any): any[] {
  return [
    {
      _obj: 'shadow8af_selective_blur_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
