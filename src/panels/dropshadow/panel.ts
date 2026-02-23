import { createView } from './view';

let instance: ReturnType<typeof createView> | null = null;

export function mount(event: any) {
  const host = event.node as HTMLElement;
  const view = createView();
  instance = view;
  host.appendChild(view.shell.render());
}

export function unmount() {
  if (instance) {
    instance.destroy();
    instance = null;
  }
}
