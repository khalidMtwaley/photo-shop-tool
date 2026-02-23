import { PresetCardValues } from '../../../panels/card-shadow/state';

export function buildCardShadowDescriptors(values: PresetCardValues, targetRef?: any): any[] {
  return [
    {
      _obj: 'shadow8af_card_stub',
      values,
      target: targetRef ?? { _ref: 'layer', _id: 'UNKNOWN' },
    },
  ];
}
