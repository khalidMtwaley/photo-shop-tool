export type AccordionOptions = {
  id: string;
  title: string;
  defaultOpen?: boolean;
};

export class AccordionSection {
  el: HTMLElement;
  headerEl: HTMLElement;
  bodyEl: HTMLElement;
  contentEl: HTMLElement;
  isOpen: boolean;

  constructor(opts: AccordionOptions) {
    this.el = document.createElement('div');
    this.el.className = 's8-accordion';

    this.headerEl = document.createElement('button');
    this.headerEl.className = 's8-accordion-header';
    this.headerEl.setAttribute('aria-expanded', String(!!opts.defaultOpen));
    this.headerEl.textContent = opts.title;
    this.el.appendChild(this.headerEl);

    this.bodyEl = document.createElement('div');
    this.bodyEl.className = 's8-accordion-body';
    this.contentEl = document.createElement('div');
    this.contentEl.className = 's8-accordion-content';
    this.bodyEl.appendChild(this.contentEl);
    this.el.appendChild(this.bodyEl);

    this.isOpen = !!opts.defaultOpen;
    this.update();

    this.headerEl.addEventListener('click', () => {
      this.isOpen = !this.isOpen;
      this.headerEl.setAttribute('aria-expanded', String(this.isOpen));
      this.update();
    });
  }

  setContent(node: HTMLElement) {
    this.contentEl.innerHTML = '';
    this.contentEl.appendChild(node);
  }

  update() {
    if (this.isOpen) {
      this.bodyEl.style.height = this.contentEl.scrollHeight + 'px';
      this.el.classList.add('is-open');
    } else {
      this.bodyEl.style.height = '0px';
      this.el.classList.remove('is-open');
    }
  }

  mount(parent: HTMLElement) {
    parent.appendChild(this.el);
  }

  destroy() {
    if (this.el.parentElement) this.el.remove();
  }
}
