import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { AngleKnob } from '../../shared/ui/AngleKnob';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, CardShadowValues } from './state';
import { applyCardShadow } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'card-shadow', title: 'Card Shadow', footerActionLabel: 'Create Shadow' });
  const container = document.createElement('div');

  const angleKnob = new AngleKnob({ size: 80, angle: defaults.angle, snapStep: 15 });
  const angleLabel = document.createElement('div');
  angleLabel.textContent = `Angle: ${defaults.angle}°`;
  container.appendChild(angleKnob.render());
  container.appendChild(angleLabel);

  const distance = new CustomSlider({ label: 'Distance', min: 0, max: 500, step: 1, value: defaults.distance, unit: 'px' });
  const edgeBlur = new CustomSlider({ label: 'Edge Blur', min: 0, max: 200, step: 1, value: defaults.edgeBlur, unit: 'px' });
  const warpAmount = new CustomSlider({ label: 'Warp Amount', min: 0, max: 100, step: 1, value: defaults.warpAmount });

  container.appendChild(distance.render());
  container.appendChild(edgeBlur.render());
  container.appendChild(warpAmount.render());

  const toggles = document.createElement('div');
  toggles.style.marginTop = '12px';
  const pathLabel = document.createElement('label');
  const pathCheckbox = document.createElement('input'); pathCheckbox.type = 'checkbox';
  pathLabel.appendChild(pathCheckbox); pathLabel.appendChild(document.createTextNode(' Path Blur'));
  const warpLabel = document.createElement('label');
  const warpCheckbox = document.createElement('input'); warpCheckbox.type = 'checkbox';
  warpLabel.appendChild(warpCheckbox); warpLabel.appendChild(document.createTextNode(' Warp'));
  toggles.appendChild(pathLabel); toggles.appendChild(warpLabel);
  container.appendChild(toggles);

  const colorInput = document.createElement('input'); colorInput.type = 'color'; colorInput.value = defaults.color;
  container.appendChild(colorInput);

  shell.setContent(container);

  const { PresetBar } = require('../../shared/ui');
  const presetBar = new PresetBar({ panelId: 'card-shadow' });
  container.insertBefore(presetBar.render(), container.firstChild);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Create Shadow' });
  if (footerBtn && footerBtn.parentElement) footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);

  const store = createPanelStore<CardShadowValues>('card-shadow', defaults);

  angleKnob.opts.onChange = (a) => { angleLabel.textContent = `Angle: ${Math.round(a)}°`; store.setValues({ angle: Math.round(a) }); };
  distance.opts.onChange = v => store.setValues({ distance: v });
  edgeBlur.opts.onChange = v => store.setValues({ edgeBlur: v });
  warpAmount.opts.onChange = v => store.setValues({ warpAmount: v });
  pathCheckbox.addEventListener('change', e => store.setValues({ pathBlur: (e.target as HTMLInputElement).checked }));
  warpCheckbox.addEventListener('change', e => store.setValues({ warp: (e.target as HTMLInputElement).checked }));
  colorInput.addEventListener('input', e => store.setValues({ color: (e.target as HTMLInputElement).value }));

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try { await applyCardShadow(store.values as CardShadowValues); }
    catch (err) { console.error(err); }
    finally { footerAction.setLoading(false); }
  });

  store.subscribe(s => {
    angleKnob.setAngle(s.values.angle, false);
    distance.setValue(s.values.distance);
    edgeBlur.setValue(s.values.edgeBlur);
    warpAmount.setValue(s.values.warpAmount);
    pathCheckbox.checked = s.values.pathBlur;
    warpCheckbox.checked = s.values.warp;
    colorInput.value = s.values.color;
  });

  (async () => { const list = await store.listPresets(); presetBar.setList(list); })();
  presetBar.opts.onSave = async (name: string) => { await store.savePreset(name, false); const list = await store.listPresets(); presetBar.setList(list); };
  presetBar.opts.onSelect = async (id) => { if (!id) return; await store.loadPreset(id); };
  presetBar.opts.onDelete = async (id) => { await require('../../shared/presets/presetService').PresetService.delete('card-shadow', id); const list = await store.listPresets(); presetBar.setList(list); presetBar.select(null); };

  return { shell, destroy() { shell.destroy(); } };
}
