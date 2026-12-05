// A story that needs script renders its markup into a host element, wires it, and returns the host.
export const hostOf = (html, wire) => {
  const host = document.createElement('div');
  host.innerHTML = html;
  wire(host);
  return host;
};

export const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

// Listeners on the document outlive a story; each story that adds them aborts the previous story's set first.
const documentListeners = new Map();
export const listenOnDocument = (owner) => {
  documentListeners.get(owner)?.abort();
  const controller = new AbortController();
  documentListeners.set(owner, controller);
  return controller.signal;
};

export const classNames = (...names) => names.filter(Boolean).join(' ');
