/* Entry point: register panels with entrypoints.setup(...) */
const { entrypoints } = require('uxp');

import * as dropshadow from './panels/dropshadow/panel';
import * as flatShadow from './panels/flat-shadow/panel';
import * as perspectiveShadow from './panels/perspective-shadow/panel';
import * as cardShadow from './panels/card-shadow/panel';
import * as selectiveBlur from './panels/selective-blur/panel';
import * as smartFilterBlur from './panels/smart-filter-blur/panel';

entrypoints.setup({
  panels: {
    'dropshadow': {
      show(event: any) { dropshadow.mount(event); },
      hide(event: any) { dropshadow.unmount(); }
    },
    'flat-shadow': {
      show(event: any) { flatShadow.mount(event); },
      hide(event: any) { flatShadow.unmount(); }
    },
    'perspective-shadow': {
      show(event: any) { perspectiveShadow.mount(event); },
      hide(event: any) { perspectiveShadow.unmount(); }
    },
    'card-shadow': {
      show(event: any) { cardShadow.mount(event); },
      hide(event: any) { cardShadow.unmount(); }
    },
    'selective-blur': {
      show(event: any) { selectiveBlur.mount(event); },
      hide(event: any) { selectiveBlur.unmount(); }
    },
    'smart-filter-blur': {
      show(event: any) { smartFilterBlur.mount(event); },
      hide(event: any) { smartFilterBlur.unmount(); }
    }
  }
});

// Export for testability
export {};
