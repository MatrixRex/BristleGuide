const SHORTCUTS = [
  { keys: 'F', action: 'Adjust brush radius', scope: 'All Brushes', cat: 'Navigation' },
  { keys: 'Shift + F', action: 'Adjust brush strength', scope: 'All Brushes', cat: 'Navigation' },
  { keys: '[ / ]', action: 'Step radius down / up', scope: 'All Brushes', cat: 'Navigation' },
  { keys: 'Shift + [ / ]', action: 'Step strength down / up', scope: 'All Brushes', cat: 'Navigation' },
  { keys: 'Right-Click', action: 'Open Bristle Studio menu', scope: 'All Tools', cat: 'Navigation' },
  { keys: 'X', action: 'Swap primary & secondary color', scope: 'Paint & Fill', cat: 'Paint' },
  { keys: 'Shift + X', action: 'Sample color under cursor', scope: 'Paint & Fill', cat: 'Paint' },
  { keys: 'Ctrl + Click', action: 'Paint secondary color', scope: '3D Paint & Fill', cat: 'Paint' },
  { keys: 'Shift + Click', action: 'Straight line from last stroke', scope: '3D Paint', cat: 'Paint' },
  { keys: 'Ctrl + Click', action: 'Set Clone source point', scope: '3D Clone', cat: 'Clone' },
  { keys: 'Ctrl + F', action: 'Rotate Clone copy', scope: '3D Clone', cat: 'Clone' },
  { keys: 'Ctrl + Drag', action: 'Erase / unmask area', scope: '3D Mask', cat: 'Mask' },
  { keys: 'Alt + M', action: 'Clear entire mask', scope: '3D Mask', cat: 'Mask' },
  { keys: 'Ctrl + I', action: 'Invert mask', scope: '3D Mask', cat: 'Mask' },
  { keys: 'Alt + RMB Drag', action: 'Move stencil overlay', scope: 'Stencil', cat: 'Stencil' },
  { keys: 'Alt + Shift + RMB', action: 'Scale stencil overlay', scope: 'Stencil', cat: 'Stencil' },
  { keys: 'Alt + Ctrl + RMB', action: 'Rotate stencil (15° snap)', scope: 'Stencil', cat: 'Stencil' },
  { keys: 'Ctrl + Z / Shift+Z', action: 'Undo / Redo stroke or stencil', scope: 'Global', cat: 'Navigation' },
];

export function initShortcuts() {
  const filtersEl = document.getElementById('shortcut-filters');
  const gridEl = document.getElementById('shortcuts-grid');
  if (!filtersEl || !gridEl) return;

  const categories = ['All', 'Paint', 'Clone', 'Mask', 'Stencil', 'Navigation'];
  let active = 'All';

  function render() {
    filtersEl.innerHTML = categories
      .map(
        (cat) =>
          `<button class="chip-btn ${cat === active ? 'is-active' : ''}" type="button" data-cat="${cat}">${cat}</button>`
      )
      .join('');

    const items = active === 'All' ? SHORTCUTS : SHORTCUTS.filter((s) => s.cat === active);
    gridEl.innerHTML = items
      .map(
        (s) => `
      <div class="shortcut-row">
        <div>
          <span class="shortcut-row__action">${s.action}</span>
          <span class="shortcut-row__scope">${s.scope}</span>
        </div>
        <kbd>${s.keys}</kbd>
      </div>`
      )
      .join('');

    filtersEl.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat || 'All';
        render();
      });
    });
  }

  render();
}
