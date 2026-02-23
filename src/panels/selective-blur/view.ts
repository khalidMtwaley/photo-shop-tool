import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { AngleKnob } from '../../shared/ui/AngleKnob';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, SelectiveBlurValues } from './state';
import { applySelectiveBlur } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'selective-blur', title: 'Selective Blur', footerActionLabel: 'Apply Blur' });
  const container = document.createElement('div');

  const angleKnob = new AngleKnob({ size: 72, angle: defaults.angle });
  container.appendChild(angleKnob.render());

  const originWrap = document.createElement('div');
  const selRadio = document.createElement('input'); selRadio.type = 'radio'; selRadio.name = 'origin'; selRadio.value = 'selection';
  const layerRadio = document.createElement('input'); layerRadio.type = 'radio'; layerRadio.name = 'origin'; layerRadio.value = 'layer'; layerRadio.checked = true;
  originWrap.appendChild(layerRadio); originWrap.appendChild(document.createTextNode('Layer')); originWrap.appendChild(selRadio); originWrap.appendChild(document.createTextNode('Selection'));
  container.appendChild(originWrap);

  const steps = new CustomSlider({ label: 'Steps', min: 1, max: 20, step: 1, value: defaults.steps });
  const gBlur = new CustomSlider({ label: 'Gaussian', min: 0, max: 200, step: 1, value: defaults.gaussian, unit: 'px' });
  const mBlur = new CustomSlider({ label: 'Motion', min: 0, max: 200, step: 1, value: defaults.motion, unit: 'px' });
  const distribution = new CustomSlider({ label: 'Distribution', min: 0, max: 100, step: 1, value: defaults.distribution });

  container.appendChild(steps.render());
  container.appendChild(gBlur.render());
  container.appendChild(mBlur.render());
  container.appendChild(distribution.render());

  shell.setContent(container);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Apply Blur' });
  if (footerBtn && footerBtn.parentElement) footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);

  const { PresetBar } = require('../../shared/ui');
  const presetBar = new PresetBar({ panelId: 'selective-blur' });
  container.insertBefore(presetBar.render(), container.firstChild);

  const store = createPanelStore<SelectiveBlurValues>('selective-blur', defaults);

  angleKnob.opts.onChange = (a) => store.setValues({ angle: Math.round(a) });
  steps.opts.onChange = (v) => store.setValues({ steps: v });
  gBlur.opts.onChange = (v) => store.setValues({ gaussian: v });
  mBlur.opts.onChange = (v) => store.setValues({ motion: v });
  distribution.opts.onChange = (v) => store.setValues({ distribution: v });
  selRadio.addEventListener('change', () => store.setValues({ origin: 'selection' }));
  layerRadio.addEventListener('change', () => store.setValues({ origin: 'layer' }));

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try { await applySelectiveBlur(store.values as SelectiveBlurValues); }
    catch (err) { console.error(err); }
    finally { footerAction.setLoading(false); }
  });

  store.subscribe(s => {
    angleKnob.setAngle(s.values.angle, false);
    steps.setValue(s.values.steps);
    gBlur.setValue(s.values.gaussian);
    mBlur.setValue(s.values.motion);
    distribution.setValue(s.values.distribution);
    layerRadio.checked = s.values.origin === 'layer';
    selRadio.checked = s.values.origin === 'selection';
  });

  (async () => { const list = await store.listPresets(); presetBar.setList(list); })();
  presetBar.opts.onSave = async (name: string) => { await store.savePreset(name, false); const list = await store.listPresets(); presetBar.setList(list); };
  presetBar.opts.onSelect = async (id) => { if (!id) return; await store.loadPreset(id); };
  presetBar.opts.onDelete = async (id) => { await require('../../shared/presets/presetService').PresetService.delete('selective-blur', id); const list = await store.listPresets(); presetBar.setList(list); presetBar.select(null); };

  return { shell, destroy() { shell.destroy(); } };
}
