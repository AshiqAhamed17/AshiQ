/**
 * Tiny window-event bus so far-apart client islands (top bar, palette, Merkle
 * explorer, toaster) can talk without a shared React context.
 */
export const EVENTS = {
  toast: "site:toast",
  palette: "site:palette",
  /** detail: leaf index, or -1 for the most recent day */
  merklePin: "site:merkle-pin",
} as const;

export function emit<T>(name: string, detail?: T) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function on<T>(name: string, handler: (detail: T) => void) {
  const fn = (e: Event) => handler((e as CustomEvent<T>).detail);
  window.addEventListener(name, fn);
  return () => window.removeEventListener(name, fn);
}

export const toast = (message: string) => emit(EVENTS.toast, message);

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast(`copied ${text}`);
  } catch {
    toast(text);
  }
}
