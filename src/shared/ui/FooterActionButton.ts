export type FooterActionOptions = {
  label?: string;
  loading?: boolean;
  disabled?: boolean;
};

export class FooterActionButton {
  el: HTMLButtonElement;

  constructor(opts?: FooterActionOptions) {
    this.el = document.createElement('button');
    this.el.className = 's8-footer-action s8-footer-action--component';
    this.setLabel(opts?.label || 'Apply');
    this.setLoading(!!opts?.loading);
    this.setDisabled(!!opts?.disabled);
  }

  setLabel(text: string) {
    this.el.textContent = text;
  }

  setLoading(loading: boolean) {
    if (loading) {
      this.el.classList.add('is-loading');
      this.el.setAttribute('aria-busy', 'true');
      this.el.disabled = true;
    } else {
      this.el.classList.remove('is-loading');
      this.el.removeAttribute('aria-busy');
      this.el.disabled = false;
    }
  }

  setDisabled(disabled: boolean) {
    this.el.disabled = disabled;
    if (disabled) this.el.classList.add('is-disabled');
    else this.el.classList.remove('is-disabled');
  }

  onClick(fn: (e: MouseEvent) => void) {
    this.el.addEventListener('click', fn as any);
  }

  render(): HTMLButtonElement {
    return this.el;
  }
}
