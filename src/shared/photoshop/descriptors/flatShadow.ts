import { PresetFlatShadowValues } from '../../../panels/flat-shadow/state';

export function buildFlatShadowDescriptors(values: PresetFlatShadowValues, targetRef?: any): any[] {
  return [
    {
      _obj: 'shadow8af_flatShadow_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
