export type PanelShellOptions = {
  panelId: string;
  title: string;
  menuItems?: Array<{ id: string; label: string }>;
  footerActionLabel?: string;
};

export class PanelShell {
  el: HTMLElement;
  contentEl: HTMLElement;
  footerEl: HTMLElement;
  headerEl: HTMLElement;

  constructor(opts: PanelShellOptions) {
    this.el = document.createElement('div');
    this.el.className = 's8-panel-shell';
    this.el.setAttribute('role', 'region');
    this.el.setAttribute('aria-label', opts.title || opts.panelId);

    this.headerEl = document.createElement('header');
    this.headerEl.className = 's8-panel-header';

    const titleEl = document.createElement('h1');
    titleEl.className = 's8-panel-title';
    titleEl.textContent = opts.title;
    this.headerEl.appendChild(titleEl);

    if (opts.menuItems && opts.menuItems.length) {
      const menu = document.createElement('nav');
      menu.className = 's8-panel-menu';
      opts.menuItems.forEach(mi => {
        const btn = document.createElement('button');
        btn.className = 's8-panel-menu-item';
        btn.textContent = mi.label;
        btn.dataset.menuId = mi.id;
        menu.appendChild(btn);
      });
      this.headerEl.appendChild(menu);
    }

    this.el.appendChild(this.headerEl);

    this.contentEl = document.createElement('div');
    this.contentEl.className = 's8-panel-content';
    this.contentEl.setAttribute('tabindex', '0');
    this.el.appendChild(this.contentEl);

    this.footerEl = document.createElement('footer');
    this.footerEl.className = 's8-panel-footer';
    const actionBtn = document.createElement('button');
    actionBtn.textContent = opts.footerActionLabel || 'Apply';
    actionBtn.className = 's8-footer-action';
    actionBtn.setAttribute('aria-label', actionBtn.textContent);
    this.footerEl.appendChild(actionBtn);

    this.el.appendChild(this.footerEl);

    // Prevent footer overlapping content
    this.el.style.position = 'relative';
    this.contentEl.style.paddingBottom = '56px';
  }

  render(): HTMLElement {
    return this.el;
  }

  setContent(node: HTMLElement) {
    this.contentEl.innerHTML = '';
    this.contentEl.appendChild(node);
  }

  onFooterAction(fn: (e: MouseEvent) => void) {
    const btn = this.footerEl.querySelector('.s8-footer-action') as HTMLButtonElement | null;
    if (btn) btn.addEventListener('click', fn as any);
  }

  destroy() {
    if (this.el.parentElement) this.el.remove();
  }
}
