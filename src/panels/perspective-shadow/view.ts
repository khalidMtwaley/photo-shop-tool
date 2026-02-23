import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { AngleKnob } from '../../shared/ui/AngleKnob';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, PerspectiveShadowValues } from './state';
import { applyPerspectiveShadow } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'perspective-shadow', title: 'Perspective Shadow', footerActionLabel: 'Create Shadow' });
  const container = document.createElement('div');

  const angleKnob = new AngleKnob({ size: 80, angle: defaults.angle, snapStep: 15 });
  const angleLabel = document.createElement('div');
  angleLabel.textContent = `Angle: ${defaults.angle}°`;
  container.appendChild(angleKnob.render());
  container.appendChild(angleLabel);

  const distance = new CustomSlider({ label: 'Distance (%)', min: 0, max: 100, step: 1, value: defaults.distancePercent, unit: '%' });
  const opacity = new CustomSlider({ label: 'Opacity', min: 0, max: 100, step: 1, value: defaults.opacity, unit: '%' });
  const vBlur = new CustomSlider({ label: 'Vertical Blur', min: 0, max: 200, step: 1, value: defaults.verticalBlur, unit: 'px' });
  const aBlur = new CustomSlider({ label: 'Angled Blur', min: 0, max: 200, step: 1, value: defaults.angledBlur, unit: 'px' });
  const gBlur = new CustomSlider({ label: 'Gaussian Blur', min: 0, max: 200, step: 1, value: defaults.gaussianBlur, unit: 'px' });

  container.appendChild(distance.render());
  container.appendChild(opacity.render());
  container.appendChild(vBlur.render());
  container.appendChild(aBlur.render());
  container.appendChild(gBlur.render());

  const colorWrap = document.createElement('div');
  colorWrap.style.marginTop = '12px';
  const colorInput = document.createElement('input');
  colorInput.type = 'color';
  colorInput.value = defaults.color;
  colorWrap.appendChild(colorInput);
  container.appendChild(colorWrap);

  const { PresetBar } = require('../../shared/ui');
  const presetBar = new PresetBar({ panelId: 'perspective-shadow' });
  container.insertBefore(presetBar.render(), container.firstChild);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Create Shadow' });
  if (footerBtn && footerBtn.parentElement) footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);

  shell.setContent(container);

  (async () => { const list = await store.listPresets(); presetBar.setList(list); })();
  presetBar.opts.onSave = async (name: string) => { await store.savePreset(name, false); const list = await store.listPresets(); presetBar.setList(list); };
  presetBar.opts.onSelect = async (id) => { if (!id) return; await store.loadPreset(id); };
  presetBar.opts.onDelete = async (id) => { await require('../../shared/presets/presetService').PresetService.delete('perspective-shadow', id); const list = await store.listPresets(); presetBar.setList(list); presetBar.select(null); };

  const store = createPanelStore<PerspectiveShadowValues>('perspective-shadow', defaults);

  angleKnob.opts.onChange = (a) => { angleLabel.textContent = `Angle: ${Math.round(a)}°`; store.setValues({ angle: Math.round(a) }); };
  distance.opts.onChange = (v) => store.setValues({ distancePercent: v });
  opacity.opts.onChange = (v) => store.setValues({ opacity: v });
  vBlur.opts.onChange = (v) => store.setValues({ verticalBlur: v });
  aBlur.opts.onChange = (v) => store.setValues({ angledBlur: v });
  gBlur.opts.onChange = (v) => store.setValues({ gaussianBlur: v });
  colorInput.addEventListener('input', e => store.setValues({ color: (e.target as HTMLInputElement).value }));

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try { await applyPerspectiveShadow(store.values as PerspectiveShadowValues); }
    catch (err) { console.error(err); }
    finally { footerAction.setLoading(false); }
  });

  store.subscribe(s => {
    angleKnob.setAngle(s.values.angle, false);
    distance.setValue(s.values.distancePercent);
    opacity.setValue(s.values.opacity);
    vBlur.setValue(s.values.verticalBlur);
    aBlur.setValue(s.values.angledBlur);
    gBlur.setValue(s.values.gaussianBlur);
    colorInput.value = s.values.color;
  });

  return { shell, destroy() { shell.destroy(); } };
}
