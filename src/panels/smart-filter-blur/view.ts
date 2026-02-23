import { PanelShell } from '../../shared/ui/PanelShell';
import { CustomSlider } from '../../shared/ui/CustomSlider';
import { FooterActionButton } from '../../shared/ui/FooterActionButton';
import { createPanelStore } from '../../shared/state/createPanelStore';
import { defaults, SmartFilterBlurValues } from './state';
import { applySmartFilterBlur } from './engine';

export function createView() {
  const shell = new PanelShell({ panelId: 'smart-filter-blur', title: 'Smart Filter Blur', footerActionLabel: 'Apply Blur' });
  const container = document.createElement('div');

  const gaussian = new CustomSlider({ label: 'Gaussian', min: 0, max: 200, step: 1, value: defaults.gaussianAmount, unit: 'px' });
  const motion = new CustomSlider({ label: 'Motion', min: 0, max: 200, step: 1, value: defaults.motionAmount, unit: 'px' });
  const angled = new CustomSlider({ label: 'Angled', min: 0, max: 200, step: 1, value: defaults.angledAmount, unit: 'px' });

  const gToggle = document.createElement('input'); gToggle.type = 'checkbox'; gToggle.checked = defaults.applyGaussian;
  const mToggle = document.createElement('input'); mToggle.type = 'checkbox'; mToggle.checked = defaults.applyMotion;
  const aToggle = document.createElement('input'); aToggle.type = 'checkbox'; aToggle.checked = defaults.applyAngled;

  const gLabel = document.createElement('label'); gLabel.appendChild(gToggle); gLabel.appendChild(document.createTextNode(' Gaussian'));
  const mLabel = document.createElement('label'); mLabel.appendChild(mToggle); mLabel.appendChild(document.createTextNode(' Motion'));
  const aLabel = document.createElement('label'); aLabel.appendChild(aToggle); aLabel.appendChild(document.createTextNode(' Angled'));

  container.appendChild(gLabel); container.appendChild(gaussian.render());
  container.appendChild(mLabel); container.appendChild(motion.render());
  container.appendChild(aLabel); container.appendChild(angled.render());

  shell.setContent(container);

  const footerBtn = shell.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
  const footerAction = new FooterActionButton({ label: 'Apply Blur' });
  if (footerBtn && footerBtn.parentElement) footerBtn.parentElement.replaceChild(footerAction.render(), footerBtn);

  const { PresetBar } = require('../../shared/ui');
  const presetBar = new PresetBar({ panelId: 'smart-filter-blur' });
  container.insertBefore(presetBar.render(), container.firstChild);

  const store = createPanelStore<SmartFilterBlurValues>('smart-filter-blur', defaults);

  gaussian.opts.onChange = v => store.setValues({ gaussianAmount: v });
  motion.opts.onChange = v => store.setValues({ motionAmount: v });
  angled.opts.onChange = v => store.setValues({ angledAmount: v });
  gToggle.addEventListener('change', e => store.setValues({ applyGaussian: (e.target as HTMLInputElement).checked }));
  mToggle.addEventListener('change', e => store.setValues({ applyMotion: (e.target as HTMLInputElement).checked }));
  aToggle.addEventListener('change', e => store.setValues({ applyAngled: (e.target as HTMLInputElement).checked }));

  footerAction.onClick(async () => {
    footerAction.setLoading(true);
    try { await applySmartFilterBlur(store.values as SmartFilterBlurValues); }
    catch (err: any) { console.error(err); alert(err.message || err); }
    finally { footerAction.setLoading(false); }
  });

  store.subscribe(s => {
    gaussian.setValue(s.values.gaussianAmount);
    motion.setValue(s.values.motionAmount);
    angled.setValue(s.values.angledAmount);
    gToggle.checked = s.values.applyGaussian;
    mToggle.checked = s.values.applyMotion;
    aToggle.checked = s.values.applyAngled;
  });

  (async () => { const list = await store.listPresets(); presetBar.setList(list); })();
  presetBar.opts.onSave = async (name: string) => { await store.savePreset(name, false); const list = await store.listPresets(); presetBar.setList(list); };
  presetBar.opts.onSelect = async (id) => { if (!id) return; await store.loadPreset(id); };
  presetBar.opts.onDelete = async (id) => { await require('../../shared/presets/presetService').PresetService.delete('smart-filter-blur', id); const list = await store.listPresets(); presetBar.setList(list); presetBar.select(null); };

  return { shell, destroy() { shell.destroy(); } };
}
