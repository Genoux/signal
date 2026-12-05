// The WAI-ARIA APG select-only combobox, wired the way an app would: a .sg-select > button[role=combobox] opening the
// .sg-listbox its aria-controls names.
export const wireListboxes = (root) =>
  root.querySelectorAll('.sg-select > button[role="combobox"]').forEach((button) => wireListbox(button, root));

function wireListbox(button, root) {
  const list = root.querySelector(`#${CSS.escape(button.getAttribute('aria-controls'))}`);
  if (!list || !list.hidden) return;
  const options = [...list.querySelectorAll('[role="option"]:not([aria-disabled="true"])')];
  let active = -1;
  const chosen = () => options.findIndex((option) => option.getAttribute('aria-selected') === 'true');
  const activate = (index) => {
    active = Math.max(0, Math.min(options.length - 1, index));
    options.forEach((option, position) => option.classList.toggle('is-active', position === active));
    button.setAttribute('aria-activedescendant', options[active].id);
  };
  const open = () => {
    list.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    activate(Math.max(0, chosen()));
  };
  const close = () => {
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-activedescendant');
    options.forEach((option) => option.classList.remove('is-active'));
  };
  const choose = (index) => {
    options.forEach((option, position) => option.setAttribute('aria-selected', position === index ? 'true' : 'false'));
    button.textContent = options[index].textContent;
    close();
  };
  button.addEventListener('click', () => (list.hidden ? open() : close()));
  button.addEventListener('blur', () => { if (!list.hidden) close(); });
  button.addEventListener('keydown', (event) => {
    if (list.hidden) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) { event.preventDefault(); open(); }
      return;
    }
    const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: options.length - 1 };
    if (event.key in moves) activate(moves[event.key]);
    else if (event.key === 'Enter' || event.key === ' ') choose(active);
    else if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') event.preventDefault();
      close();
      return;
    } else if (event.key.length === 1) {
      const match = options.findIndex((option) => option.textContent.trim().toLowerCase().startsWith(event.key.toLowerCase()));
      if (match >= 0) activate(match);
      return;
    } else return;
    event.preventDefault();
  });
  // mousedown, not click: the button's blur would close the list before a click lands.
  options.forEach((option, index) => {
    option.addEventListener('mousedown', (event) => { event.preventDefault(); choose(index); });
    option.addEventListener('mousemove', () => activate(index));
  });
}
