/* Created by 11Hopem */
const links = document.querySelector('.links[popover]');
links?.addEventListener('click', () => { if (links.matches(':popover-open')) links.hidePopover(); });

// Tool pages show one [data-panel] at a time; the address says which.
const panels = [...document.querySelectorAll('[data-panel]')];
const named = () => panels.find((panel) => `#${panel.id}` === location.hash);
const open = (target) => {
  for (const panel of panels) panel.hidden = panel !== target;
  for (const link of document.querySelectorAll('.tabs a')) {
    if (link.hash !== `#${target.id}`) { link.removeAttribute('aria-current'); continue; }
    link.setAttribute('aria-current', 'page');
    link.parentElement.scrollLeft = link.offsetLeft - 80;
  }
};
if (panels.length) {
  open(named() ?? panels[0]);
  addEventListener('hashchange', () => {
    const target = named();
    if (!target) return;
    open(target);
    target.scrollIntoView();
  });
}

const toast = Object.assign(document.createElement('p'), { className: 'toast', role: 'status', popover: 'manual' });
document.body.append(toast);
let timer;
export function say(message) {
  toast.hidePopover();
  toast.textContent = message;
  toast.showPopover();
  clearTimeout(timer);
  timer = setTimeout(() => toast.hidePopover(), 5000);
}

export const esc = (text) => String(text ?? '').replace(/[&<>"']/g, (sign) => `&#${sign.charCodeAt(0)};`);
