import { PresetEnvelope } from '../presets/presetSchemas';

export type PresetBarOptions = {
  panelId: string;
  onSelect?: (presetId: string | null) => void;
  onSave?: (name: string) => void;
  onDelete?: (presetId: string) => void;
};

export class PresetBar {
  el: HTMLElement;
  selectEl: HTMLSelectElement;
  saveBtn: HTMLButtonElement;
  deleteBtn: HTMLButtonElement;
  nameInput: HTMLInputElement;
  opts: PresetBarOptions;

  constructor(opts: PresetBarOptions) {
    this.opts = opts;
    this.el = document.createElement('div');
    this.el.className = 's8-preset-bar';

    this.selectEl = document.createElement('select');
    this.selectEl.className = 's8-preset-select';
    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = 'Select preset...';
    this.selectEl.appendChild(empty);

    this.nameInput = document.createElement('input');
    this.nameInput.placeholder = 'Preset name';

    this.saveBtn = document.createElement('button');
    this.saveBtn.textContent = 'Save';
    this.deleteBtn = document.createElement('button');
    this.deleteBtn.textContent = 'Delete';
    this.deleteBtn.disabled = true;

    this.el.appendChild(this.selectEl);
    this.el.appendChild(this.nameInput);
    this.el.appendChild(this.saveBtn);
    this.el.appendChild(this.deleteBtn);

    this.selectEl.addEventListener('change', () => {
      const id = this.selectEl.value || null;
      this.deleteBtn.disabled = !id;
      if (this.opts.onSelect) this.opts.onSelect(id);
    });

    this.saveBtn.addEventListener('click', () => {
      const name = this.nameInput.value.trim() || 'Preset';
      if (this.opts.onSave) this.opts.onSave(name);
    });

    this.deleteBtn.addEventListener('click', () => {
      const id = this.selectEl.value;
      if (!id) return;
      if (!confirm('Delete preset?')) return;
      if (this.opts.onDelete) this.opts.onDelete(id);
    });
  }

  setList(list: PresetEnvelope[]) {
    // remove all options except first
    while (this.selectEl.options.length > 1) this.selectEl.remove(1);
    list.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      this.selectEl.appendChild(opt);
    });
  }

  select(id: string | null) {
    this.selectEl.value = id || '';
    this.deleteBtn.disabled = !id;
  }

  render(): HTMLElement { return this.el; }
}
