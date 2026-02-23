import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { AngleKnob } from '../../shared/ui/AngleKnob';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, DropShadowValues } from './state';
import { applyDropShadow } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'dropshadow', title: 'Dropshadow', footerActionLabel: 'Create Shadow' });

  const container = document.createElement('div');
  container.className = 's8-dropshadow-container';

  // Angle knob + numeric
  const angleWrap = document.createElement('div');
  angleWrap.style.marginBottom = '12px';
  const angleKnob = new AngleKnob({ size: 96, angle: defaults.angle, snapStep: 15 });
  const angleLabel = document.createElement('div');
  angleLabel.textContent = `Angle: ${defaults.angle}°`;
  angleLabel.style.marginTop = '6px';
  angleWrap.appendChild(angleKnob.render());
  angleWrap.appendChild(angleLabel);
  container.appendChild(angleWrap);

  // Sliders
  const distanceSlider = new CustomSlider({ label: 'Distance', min: 0, max: 500, step: 1, value: defaults.distance, unit: 'px' });
  const stepsSlider = new CustomSlider({ label: 'Steps', min: 1, max: 64, step: 1, value: defaults.steps });
  const blurSlider = new CustomSlider({ label: 'Blur', min: 0, max: 200, step: 1, value: defaults.blur, unit: 'px' });
  const opacityStart = new CustomSlider({ label: 'Start Opacity', min: 0, max: 100, step: 1, value: defaults.opacityStart, unit: '%' });
  const opacityEnd = new CustomSlider({ label: 'End Opacity', min: 0, max: 100, step: 1, value: defaults.opacityEnd, unit: '%' });
  const distribution = new CustomSlider({ label: 'Distribution', min: 0, max: 100, step: 1, value: defaults.distribution });

  container.appendChild(distanceSlider.render());
  container.appendChild(stepsSlider.render());
  container.appendChild(blurSlider.render());
  container.appendChild(opacityStart.render());
  container.appendChild(opacityEnd.render());
  container.appendChild(distribution.render());

  // Color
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
  const presetBar = new PresetBar({ panelId: 'dropshadow' });
  container.appendChild(presetBar.render());

  shell.setContent(container);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Create Shadow' });
  if (footerBtn && footerBtn.parentElement) {
    footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);
  }

  // store
  const store = createPanelStore<DropShadowValues>('dropshadow', defaults);

  // hook controls to store
  angleKnob.opts.onChange = (a) => {
    angleLabel.textContent = `Angle: ${Math.round(a)}°`;
    store.setValues({ angle: Math.round(a) });
  };

  distanceSlider.opts.onChange = (v) => store.setValues({ distance: v });
  stepsSlider.opts.onChange = (v) => store.setValues({ steps: v });
  blurSlider.opts.onChange = (v) => store.setValues({ blur: v });
  opacityStart.opts.onChange = (v) => store.setValues({ opacityStart: v });
  opacityEnd.opts.onChange = (v) => store.setValues({ opacityEnd: v });
  distribution.opts.onChange = (v) => store.setValues({ distribution: v });
  colorInput.addEventListener('input', (e) => store.setValues({ color: (e.target as HTMLInputElement).value }));

  // wire presetBar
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
    await require('../../shared/presets/presetService').PresetService.delete('dropshadow', id);
    const list = await store.listPresets();
    presetBar.setList(list);
    presetBar.select(null);
  };

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try {
      await applyDropShadow(store.values as DropShadowValues);
    } catch (err: any) {
      console.error('Apply failed', err);
      // TODO: show UI toast
    } finally {
      footerAction.setLoading(false);
    }
  });

  // subscribe store to update UI if external changes occur
  store.subscribe(s => {
    // update inputs when state changes (basic)
    angleKnob.setAngle(s.values.angle, false);
    distanceSlider.setValue(s.values.distance);
    stepsSlider.setValue(s.values.steps);
    blurSlider.setValue(s.values.blur);
    opacityStart.setValue(s.values.opacityStart);
    opacityEnd.setValue(s.values.opacityEnd);
    distribution.setValue(s.values.distribution);
    colorInput.value = s.values.color;
  });

  return {
    shell,
    destroy() {
      shell.destroy();
    }
  };
}
