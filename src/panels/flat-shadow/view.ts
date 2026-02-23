import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { AngleKnob } from '../../shared/ui/AngleKnob';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, FlatShadowValues } from './state';
import { applyFlatShadow } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'flat-shadow', title: 'Flat Shadow', footerActionLabel: 'Create Shadow' });

  const container = document.createElement('div');
  container.className = 's8-flatshadow-container';

  const angleWrap = document.createElement('div');
  angleWrap.style.marginBottom = '12px';
  const angleKnob = new AngleKnob({ size: 88, angle: defaults.angle, snapStep: 15 });
  const angleLabel = document.createElement('div');
  angleLabel.textContent = `Angle: ${defaults.angle}°`;
  angleLabel.style.marginTop = '6px';
  angleWrap.appendChild(angleKnob.render());
  angleWrap.appendChild(angleLabel);
  container.appendChild(angleWrap);

  const distanceSlider = new CustomSlider({ label: 'Distance', min: 0, max: 800, step: 1, value: defaults.distance, unit: 'px' });
  const stepsSlider = new CustomSlider({ label: 'Steps', min: 1, max: 128, step: 1, value: defaults.steps });
  const blurSlider = new CustomSlider({ label: 'Blur', min: 0, max: 50, step: 1, value: defaults.blur, unit: 'px' });
  const opacitySlider = new CustomSlider({ label: 'Opacity', min: 0, max: 100, step: 1, value: defaults.opacity, unit: '%' });

  container.appendChild(distanceSlider.render());
  container.appendChild(stepsSlider.render());
  container.appendChild(blurSlider.render());
  container.appendChild(opacitySlider.render());

  const fadeWrap = document.createElement('div');
  fadeWrap.style.marginTop = '12px';
  const fadeLabel = document.createElement('label');
  const fadeCheckbox = document.createElement('input');
  fadeCheckbox.type = 'checkbox';
  fadeCheckbox.checked = defaults.fade;
  fadeLabel.appendChild(fadeCheckbox);
  fadeLabel.appendChild(document.createTextNode(' Fade (soften end)'));
  fadeWrap.appendChild(fadeLabel);
  container.appendChild(fadeWrap);

  const colorWrap = document.createElement('div');
  colorWrap.style.marginTop = '12px';
  const colorLabel = document.createElement('label');
  colorLabel.textContent = 'Color: ';
  const colorInput = document.createElement('input');
  colorInput.type = 'color';
  colorInput.value = defaults.color;
  colorWrap.appendChild(colorLabel);
  colorWrap.appendChild(colorInput);
  container.appendChild(colorWrap);

  // PresetBar (load/save/delete)
  const { PresetBar } = require('../../shared/ui');
  const presetBar = new PresetBar({ panelId: 'flat-shadow' });
  container.appendChild(presetBar.render());

  shell.setContent(container);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Create Shadow' });
  if (footerBtn && footerBtn.parentElement) {
    footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);
  }

  const store = createPanelStore<FlatShadowValues>('flat-shadow', defaults);

  angleKnob.opts.onChange = (a) => {
    angleLabel.textContent = `Angle: ${Math.round(a)}°`;
    store.setValues({ angle: Math.round(a) });
  };
  distanceSlider.opts.onChange = (v) => store.setValues({ distance: v });
  stepsSlider.opts.onChange = (v) => store.setValues({ steps: v });
  blurSlider.opts.onChange = (v) => store.setValues({ blur: v });
  opacitySlider.opts.onChange = (v) => store.setValues({ opacity: v });
  fadeCheckbox.addEventListener('change', (e) => store.setValues({ fade: (e.target as HTMLInputElement).checked }));
  colorInput.addEventListener('input', (e) => store.setValues({ color: (e.target as HTMLInputElement).value }));

  (async () => {
    const list = await store.listPresets();
    presetBar.setList(list);
  })();
  presetBar.opts.onSave = async (name: string) => {
    await store.savePreset(name, false);
    const list = await store.listPresets();
    presetBar.setList(list);
  };
  presetBar.opts.onSelect = async (id) => {
    if (!id) return;
    await store.loadPreset(id);
  };
  presetBar.opts.onDelete = async (id) => {
    await require('../../shared/presets/presetService').PresetService.delete('flat-shadow', id);
    const list = await store.listPresets();
    presetBar.setList(list);
    presetBar.select(null);
  };

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try {
      await applyFlatShadow(store.values as FlatShadowValues);
    } catch (err: any) {
      console.error('Flat shadow apply failed', err);
    } finally {
      footerAction.setLoading(false);
    }
  });

  store.subscribe(s => {
    angleKnob.setAngle(s.values.angle, false);
    distanceSlider.setValue(s.values.distance);
    stepsSlider.setValue(s.values.steps);
    blurSlider.setValue(s.values.blur);
    opacitySlider.setValue(s.values.opacity);
    fadeCheckbox.checked = s.values.fade;
    colorInput.value = s.values.color;
  });

  return { shell, destroy() { shell.destroy(); } };
}
