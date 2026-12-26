/**
 * The Owner Workshop list. One step: name, city, email, the tool and the language. The request
 * body matches validateWorkshop in the dipriva-leads Worker. The spam check loads when someone
 * starts to fill the form in, so visitors who only read the page never load it. With no endpoint
 * (a test build) the form validates and shows the thank-you line without sending.
 */
import { EMAIL, loadTurnstile, readSource, turnstileTheme } from './form-tools';

interface Messages {
  required: string;
  spam: string;
  failed: string;
  sending: string;
  submit: string;
}

function init(root: HTMLElement) {
  const form = root.querySelector('form')!;
  const done = root.querySelector<HTMLElement>('[data-done]')!;
  const errorEl = form.querySelector<HTMLElement>('[data-error]')!;
  const widgetEl = form.querySelector<HTMLElement>('[data-turnstile]')!;
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const endpoint = root.dataset.endpoint ?? '';
  const t = JSON.parse(root.dataset.messages!) as Messages;

  let token = '';
  let widgetId: string | null = null;
  let starting = false;

  const setError = (message: string) => (errorEl.textContent = message);

  const renderWidget = async () => {
    if (widgetId || starting) return;
    starting = true;
    try {
      await loadTurnstile();
      if (!window.turnstile) return;
      widgetId = window.turnstile.render(widgetEl, {
        sitekey: root.dataset.sitekey!,
        language: root.dataset.lang,
        theme: turnstileTheme(),
        callback: (value: string) => {
          token = value;
          setError('');
        },
        'expired-callback': () => (token = ''),
        'error-callback': () => (token = ''),
      });
    } catch {
      setError(t.spam);
    } finally {
      starting = false;
    }
  };

  const showDone = (dryRun: boolean) => {
    form.hidden = true;
    if (dryRun) done.querySelector<HTMLElement>('[data-dry-run]')?.removeAttribute('hidden');
    done.hidden = false;
    done.focus({ preventScroll: true });
    if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
  };

  form.addEventListener('focusin', () => void renderWidget());
  form.addEventListener('input', () => setError(''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();

    if (value('name').length < 2 || value('city').length < 2 || !EMAIL.test(value('email'))) {
      setError(t.required);
      return;
    }
    if (!token) {
      setError(t.spam);
      void renderWidget();
      return;
    }
    setError('');

    if (!endpoint) {
      showDone(true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = t.sending;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: value('language'),
          name: value('name'),
          email: value('email'),
          city: value('city'),
          tool: value('tool'),
          source: readSource(),
          website: String(data.get('website') ?? ''),
          turnstileToken: token,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (response.ok && result.ok) {
        window.gtag?.('event', 'generate_lead', { magnet: 'workshop', language: value('language') });
        showDone(false);
        return;
      }
      setError(result.error === 'spam_check_failed' ? t.spam : result.error === 'invalid' ? t.required : t.failed);
      if (widgetId) window.turnstile?.reset(widgetId);
      token = '';
    } catch {
      setError(t.failed);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t.submit;
    }
  });
}

export function initWorkshopForms() {
  document.querySelectorAll<HTMLElement>('[data-workshop-form]').forEach(init);
}
