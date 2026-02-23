type SliderOptions = {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  unit?: string;
  precision?: number;
  onChange?: (v: number) => void;
  onChangeEnd?: (v: number) => void;
};

export class CustomSlider {
  el: HTMLElement;
  track: HTMLElement;
  fill: HTMLElement;
  thumb: HTMLElement;
  labelEl: HTMLElement;
  valueEl: HTMLElement;
  opts: SliderOptions;
  value: number;

  constructor(opts: SliderOptions = {}) {
    this.opts = opts;
    this.value = opts.value ?? (opts.min ?? 0);

    this.el = document.createElement('div');
    this.el.className = 's8-slider';

    const header = document.createElement('div');
    header.className = 's8-slider-header';
    this.labelEl = document.createElement('div');
    this.labelEl.className = 's8-slider-label';
    this.labelEl.textContent = opts.label || '';
    this.valueEl = document.createElement('div');
    this.valueEl.className = 's8-slider-value';
    header.appendChild(this.labelEl);
    header.appendChild(this.valueEl);
    this.el.appendChild(header);

    this.track = document.createElement('div');
    this.track.className = 's8-slider-track';
    this.fill = document.createElement('div');
    this.fill.className = 's8-slider-fill';
    this.thumb = document.createElement('button');
    this.thumb.className = 's8-slider-thumb';
    this.thumb.tabIndex = 0;
    this.thumb.setAttribute('aria-valuemin', String(opts.min ?? 0));
    this.thumb.setAttribute('aria-valuemax', String(opts.max ?? 100));
    this.thumb.setAttribute('role', 'slider');
    this.track.appendChild(this.fill);
    this.track.appendChild(this.thumb);
    this.el.appendChild(this.track);

    this.updateUI();

    this.thumb.addEventListener('pointerdown', this.onPointerDown);
    this.track.addEventListener('click', this.onTrackClick);
    this.thumb.addEventListener('keydown', this.onKeyDown);
  }

  onTrackClick = (e: MouseEvent) => {
    const rect = this.track.getBoundingClientRect();
    const x = e.clientX - rect.left;
    this.setFromPosition(x, rect.width, true);
  };

  onPointerDown = (e: PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const rect = this.track.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      this.setFromPosition(x, rect.width, false);
    };
    const up = (ev: PointerEvent) => {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (this.opts.onChangeEnd) this.opts.onChangeEnd(this.value);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  onKeyDown = (e: KeyboardEvent) => {
    const base = this.opts.step ?? 1;
    const large = base * 10;
    let delta = 0;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -base;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = base;
    if (e.key === 'PageDown') delta = -large;
    if (e.key === 'PageUp') delta = large;
    if (e.key === 'Home') { this.setValue(this.opts.min ?? 0, true); e.preventDefault(); return; }
    if (e.key === 'End') { this.setValue(this.opts.max ?? 100, true); e.preventDefault(); return; }
    if (delta !== 0) {
      const mult = e.shiftKey ? 5 : 1;
      this.setValue(this.value + delta * mult, true);
      e.preventDefault();
    }
  };

  setFromPosition(x: number, width: number, end: boolean) {
    const ratio = Math.max(0, Math.min(1, x / width));
    const min = this.opts.min ?? 0;
    const max = this.opts.max ?? 100;
    const raw = min + ratio * (max - min);
    const stepped = this.applyStep(raw);
    this.setValue(stepped, end);
  }

  applyStep(v: number) {
    const step = this.opts.step ?? 1;
    const p = this.opts.precision ?? 0;
    const inv = 1 / step;
    const stepped = Math.round(v * inv) / inv;
    return Number(stepped.toFixed(p));
  }

  setValue(v: number, triggerEnd = false) {
    const min = this.opts.min ?? 0;
    const max = this.opts.max ?? 100;
    const clamped = Math.max(min, Math.min(max, v));
    this.value = this.applyStep(clamped);
    this.updateUI();
    if (this.opts.onChange) this.opts.onChange(this.value);
    if (triggerEnd && this.opts.onChangeEnd) this.opts.onChangeEnd(this.value);
  }

  updateUI() {
    const min = this.opts.min ?? 0;
    const max = this.opts.max ?? 100;
    const pct = ((this.value - min) / (max - min)) * 100;
    this.fill.style.width = pct + '%';
    this.thumb.style.left = pct + '%';
    this.valueEl.textContent = this.formatValue(this.value);
    this.thumb.setAttribute('aria-valuenow', String(this.value));
  }

  formatValue(v: number) {
    const unit = this.opts.unit ? ` ${this.opts.unit}` : '';
    return String(v) + unit;
  }

  render(): HTMLElement {
    return this.el;
  }

  destroy() {
    this.thumb.removeEventListener('pointerdown', this.onPointerDown);
    this.track.removeEventListener('click', this.onTrackClick);
    this.thumb.removeEventListener('keydown', this.onKeyDown);
    this.el.remove();
  }
}
