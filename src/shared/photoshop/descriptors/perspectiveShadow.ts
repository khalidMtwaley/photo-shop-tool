import { PresetPerspectiveValues } from '../../../panels/perspective/state';

export function buildPerspectiveShadowDescriptors(values: PresetPerspectiveValues, targetRef?: any): any[] {
  return [
    {
      _obj: 'shadow8af_perspective_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
