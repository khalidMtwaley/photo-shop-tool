import { PresetDropShadowValues } from '../../../panels/dropshadow/state';

/**
 * Build batchPlay descriptor array for a dropshadow effect.
 * Replace the returned stub with recorded descriptors from Photoshop.
 */
export function buildDropShadowDescriptors(values: PresetDropShadowValues, targetRef?: any): any[] {
  // TODO: Replace this stub with real descriptors recorded via "Copy as JavaScript"
  return [
    {
      _obj: 'shadow8af_dropShadow_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
