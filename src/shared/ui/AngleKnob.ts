import { pointToAngle, normalizeAngle } from './math';

type AngleOptions = {
  size?: number;
  angle?: number; // degrees
  snapStep?: number | null; // degrees
  onChange?: (angle: number) => void;
};

export class AngleKnob {
  el: HTMLElement;
  svg: SVGSVGElement;
  handle: SVGCircleElement;
  centerX: number;
  centerY: number;
  radius: number;
  angle: number;
  opts: AngleOptions;

  constructor(opts: AngleOptions = {}) {
    this.opts = opts;
    this.angle = opts.angle ?? 0;
    const size = opts.size ?? 96;
    this.radius = size / 2 - 8;

    this.el = document.createElement('div');
    this.el.className = 's8-angleknob';
    this.el.setAttribute('tabindex', '0');
    this.el.setAttribute('role', 'slider');
    this.el.setAttribute('aria-valuemin', '-180');
    this.el.setAttribute('aria-valuemax', '180');

    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg') as SVGSVGElement;
    this.svg.setAttribute('width', String(size));
    this.svg.setAttribute('height', String(size));
    this.svg.setAttribute('viewBox', `0 0 ${size} ${size}`);

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', String(size / 2));
    circle.setAttribute('cy', String(size / 2));
    circle.setAttribute('r', String(this.radius));
    circle.setAttribute('class', 's8-angleknob-circle');
    this.svg.appendChild(circle);

    this.handle = document.createElementNS('http://www.w3.org/2000/svg', 'circle') as SVGCircleElement;
    this.handle.setAttribute('r', '6');
    this.handle.setAttribute('class', 's8-angleknob-handle');
    this.svg.appendChild(this.handle);

    this.el.appendChild(this.svg);

    this.centerX = size / 2;
    this.centerY = size / 2;

    this.updateUI();

    this.svg.addEventListener('pointerdown', this.onPointerDown);
    this.el.addEventListener('keydown', this.onKeyDown);
  }

  onPointerDown = (e: PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const rect = this.svg.getBoundingClientRect();
      const px = ev.clientX - rect.left;
      const py = ev.clientY - rect.top;
      let a = pointToAngle(this.centerX, this.centerY, px, py);
      if (this.opts.snapStep) {
        const s = this.opts.snapStep;
        a = Math.round(a / s) * s;
      }
      a = normalizeAngle(a);
      this.setAngle(a, false);
    };
    const up = (ev: PointerEvent) => {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      if (this.opts.onChange) this.opts.onChange(this.angle);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 15 : 1;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      this.setAngle(this.angle - step);
      e.preventDefault();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      this.setAngle(this.angle + step);
      e.preventDefault();
    } else if (e.key === 'PageDown') {
      this.setAngle(this.angle - 10);
      e.preventDefault();
    } else if (e.key === 'PageUp') {
      this.setAngle(this.angle + 10);
      e.preventDefault();
    } else if (e.key === 'Home') {
      this.setAngle(-180);
      e.preventDefault();
    } else if (e.key === 'End') {
      this.setAngle(180);
      e.preventDefault();
    }
  };

  setAngle(a: number, emit = true) {
    this.angle = normalizeAngle(a);
    this.updateUI();
    if (emit && this.opts.onChange) this.opts.onChange(this.angle);
  }

  updateUI() {
    const aRad = (this.angle * Math.PI) / 180;
    const hx = this.centerX + Math.cos(aRad) * this.radius;
    const hy = this.centerY + Math.sin(aRad) * this.radius;
    this.handle.setAttribute('cx', String(hx));
    this.handle.setAttribute('cy', String(hy));
  }

  render(): HTMLElement {
    return this.el;
  }

  destroy() {
    this.svg.removeEventListener('pointerdown', this.onPointerDown);
    this.el.removeEventListener('keydown', this.onKeyDown as any);
    this.el.remove();
  }
}
