/** What both public forms share: the Turnstile loader, the email check and the visit source. */

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
    gtag?: (...args: unknown[]) => void;
  }
}

const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

/** Where the visit came from, from the link's own tag. Letters, digits, dash, dot and underscore only. */
export function readSource(): string {
  const params = new URLSearchParams(window.location.search);
  return (params.get('utm_source') ?? params.get('src') ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9_\-.]/g, '')
    .slice(0, 60);
}

export function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', () => resolve());
    script.addEventListener('error', () => reject(new Error('turnstile')));
  });
}

/**
 * Writes one message under each box that needs fixing, ties the message to the box for screen
 * readers and puts the cursor in the first one. Returns false when nothing is wrong.
 */
export function showWrongFields(form: HTMLFormElement, wrong: Record<string, string | false>): boolean {
  let first: HTMLElement | null = null;
  for (const note of form.querySelectorAll<HTMLElement>('[data-error-for]')) {
    const input = form.querySelector<HTMLElement>(`[name="${note.dataset.errorFor}"]`);
    const message = wrong[note.dataset.errorFor ?? ''] || '';
    note.textContent = message;
    if (!input) continue;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', note.id);
      first ??= input;
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }
  first?.focus();
  return first !== null;
}

/** Takes the message away as soon as someone starts to fix that box. */
export function clearWrongOnInput(form: HTMLFormElement) {
  form.addEventListener('input', (event) => {
    const input = event.target as HTMLInputElement;
    const note = form.querySelector<HTMLElement>(`[data-error-for="${CSS.escape(input.name)}"]`);
    if (!note?.textContent) return;
    note.textContent = '';
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
}

export const turnstileTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
