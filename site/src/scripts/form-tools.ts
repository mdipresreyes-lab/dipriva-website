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

export const turnstileTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
