import { escapeHtml, listenOnDocument } from './dom.js';

// The command palette wired the way an app would (a combobox over a listbox, WAI-ARIA APG): Ctrl+K or "/" opens it,
// typing filters, arrows move, Enter runs, Escape closes and gives focus back.
const icons = {
  component: '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.5" width="9" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>',
  action: '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6.5 1 2.5 7h3l-1 4 4-6h-3Z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
};

const marked = (title, query) => {
  const at = query ? title.toLowerCase().indexOf(query) : -1;
  if (at < 0) return escapeHtml(title);
  return `${escapeHtml(title.slice(0, at))}<mark>${escapeHtml(title.slice(at, at + query.length))}</mark>${escapeHtml(title.slice(at + query.length))}`;
};

export function wirePalette(root, entries) {
  const [palette, backdrop, input, list, empty, opener] = ['#palette', '#palette-backdrop', '#palette-input', '#palette-list', '#palette-empty', '#palette-open'].map((selector) => root.querySelector(selector));
  let shown = [];
  let activeIndex = -1;
  let returnFocus = null;

  const setActive = (index) => {
    activeIndex = shown.length ? (index + shown.length) % shown.length : -1;
    list.querySelectorAll('[role="option"]').forEach((option, position) => {
      option.classList.toggle('is-active', position === activeIndex);
      option.setAttribute('aria-selected', position === activeIndex ? 'true' : 'false');
      if (position === activeIndex) option.scrollIntoView({ block: 'nearest' });
    });
    if (activeIndex >= 0) input.setAttribute('aria-activedescendant', `pi-${activeIndex}`);
    else input.removeAttribute('aria-activedescendant');
  };
  const render = () => {
    const query = input.value.trim().toLowerCase();
    shown = entries.filter((entry) => !query || entry.title.toLowerCase().includes(query));
    list.innerHTML = shown
      .map((entry, index) => {
        const head = entry.group !== shown[index - 1]?.group ? `<li class="sg-palette__group" role="presentation">${entry.group}</li>` : '';
        return `${head}<li class="sg-palette__item" id="pi-${index}" role="option" aria-selected="false" data-index="${index}">${icons[entry.kind]}<span class="sg-palette__title">${marked(entry.title, query)}</span>${entry.meta ? `<span class="sg-palette__meta">${escapeHtml(entry.meta)}</span>` : ''}${entry.key ? `<kbd>${entry.key}</kbd>` : ''}</li>`;
      })
      .join('');
    list.hidden = !shown.length;
    empty.hidden = !!shown.length;
    empty.textContent = shown.length ? '' : `Nothing matches “${input.value.trim()}”. Try a component or an action.`;
    input.setAttribute('aria-expanded', shown.length ? 'true' : 'false');
    setActive(0);
  };
  const open = () => {
    if (!palette.hidden) return;
    returnFocus = document.activeElement;
    input.value = '';
    render();
    backdrop.hidden = false;
    palette.hidden = false;
    input.focus();
  };
  const close = () => {
    palette.hidden = true;
    backdrop.hidden = true;
    returnFocus?.focus?.();
  };
  const choose = (index) => {
    const entry = shown[index];
    if (!entry) return;
    close();
    entry.run();
  };

  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    const keys = {
      ArrowDown: () => setActive(activeIndex + 1),
      ArrowUp: () => setActive(activeIndex - 1),
      Enter: () => choose(activeIndex),
      Escape: close,
      Tab: () => {},
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    keys[event.key]();
  });
  const optionOf = (event) => event.target.closest('[role="option"]');
  list.addEventListener('mousedown', (event) => {
    if (!optionOf(event)) return;
    event.preventDefault();
    choose(Number(optionOf(event).dataset.index));
  });
  list.addEventListener('mousemove', (event) => {
    const index = Number(optionOf(event)?.dataset.index ?? activeIndex);
    if (index !== activeIndex) setActive(index);
  });
  backdrop.addEventListener('mousedown', close);
  opener.addEventListener('click', open);

  const signal = listenOnDocument('palette');
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (palette.hidden) open();
      else close();
      return;
    }
    const typing = /input|textarea|select/i.test(event.target.tagName) || event.target.getAttribute('role') === 'combobox';
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      open();
    }
  }, { signal });
}
