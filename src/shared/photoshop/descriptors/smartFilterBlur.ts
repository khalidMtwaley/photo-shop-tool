import { PresetSmartFilterBlurValues } from '../../../panels/smart-filter-blur/state';

export function buildSmartFilterBlurDescriptors(values: PresetSmartFilterBlurValues, targetRef?: any): any[] {
  return [
    {
      _obj: 'shadow8af_smart_filter_blur_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
