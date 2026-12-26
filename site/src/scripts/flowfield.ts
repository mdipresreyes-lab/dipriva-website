/**
 * Hero visual: a field of fine lines that drifts in turbulence and pulls into
 * parallel order as the visitor scrolls, or wherever the pointer rests.
 * Chaos to clarity, drawn live.
 *
 * Budget rules: starts only after load and an idle slot, so it never competes
 * with first paint; pauses offscreen and in background tabs; caps pixel density;
 * draws one static frame for reduced motion or data saver.
 *
 * Motion that starts by itself has to stop within five seconds or come with a pause button
 * (WCAG 2.2.2, Level A). The field runs for four, slows down and rests. After that it moves only
 * while the visitor moves the pointer over it or scrolls, and rests again a moment later.
 *
 * Phones and touch screens (narrow viewport or coarse pointer) get a lighter field: fewer lines,
 * pixel density 1, one still frame drawn in small time slices (no long task), and the live
 * animation waits for the first touch, scroll or key press. Lighthouse mobile measured 470 ms of
 * blocking time from the always-on animation (performance 87); with this it is back to 100.
 */
type Conn = { saveData?: boolean };

export function mountFlowField(canvas: HTMLCanvasElement, scrollHost: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const saveData = (navigator as Navigator & { connection?: Conn }).connection?.saveData === true;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let count = 0;
  let particles = new Float32Array(0);
  let t = 0;
  let order = 0.15;
  let stroke = '';
  let running = false;
  let visible = true;
  const OPENING_MS = 4200;
  const NUDGE_MS = 1400;
  const SLOWDOWN_MS = 900;
  let restAt = 0;
  let pace = 1; // 1 is full speed; it falls to 0 over the last SLOWDOWN_MS
  let raf = 0;
  let pointerX = -1e6;
  let pointerY = -1e6;

  const readColor = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    stroke = dark ? 'rgba(245, 245, 220, 0.34)' : 'rgba(47, 64, 89, 0.42)';
  };

  const spawn = (i: number, anywhere: boolean) => {
    const o = i * 4;
    particles[o] = anywhere ? Math.random() * w : Math.random() * w * (1 - order * 0.85);
    particles[o + 1] = Math.random() * h;
    particles[o + 2] = 0;
    particles[o + 3] = 90 + Math.random() * 160;
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = lite ? 1 : Math.min(1.5, window.devicePixelRatio || 1);
    w = Math.max(1, Math.floor(rect.width * dpr));
    h = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = w;
    canvas.height = h;
    count = Math.round(Math.min(lite ? 240 : 950, Math.max(lite ? 160 : 260, (rect.width * rect.height) / 1050)));
    particles = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) spawn(i, true);
    ctx.clearRect(0, 0, w, h);
  };

  const angle = (x: number, y: number, localOrder: number) => {
    const s = 0.0021 / dpr;
    const chaos =
      (Math.sin(x * s + t * 0.6) + Math.cos(y * s * 1.3 - t * 0.45) + Math.sin((x + y) * s * 0.6 + t * 0.25)) * 1.3;
    const calm = Math.sin(y * s * 3 + t * 0.3) * 0.07;
    return chaos + (calm - chaos) * localOrder;
  };

  const scrollProgress = () => {
    const rect = scrollHost.getBoundingClientRect();
    return Math.min(1, Math.max(0, -rect.top / (rect.height * 0.75)));
  };

  const step = () => {
    const breathing = 0.12 + 0.22 * (0.5 + 0.5 * Math.sin(t * 0.18));
    const target = Math.max(breathing, 0.1 + 0.9 * scrollProgress());
    order += (target - order) * 0.05 * pace;
    t += 0.0045 * pace;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = `rgba(0, 0, 0, ${0.07 * pace})`;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.15 * dpr;
    ctx.beginPath();
    const speed = (1.05 + order * 0.95) * dpr * pace;
    const radius = 170 * dpr;
    const r2 = radius * radius;
    for (let i = 0; i < count; i++) {
      const o = i * 4;
      const x = particles[o];
      const y = particles[o + 1];
      const dx = x - pointerX;
      const dy = y - pointerY;
      const d2 = dx * dx + dy * dy;
      const local = d2 < r2 ? order + (1 - order) * (1 - Math.sqrt(d2) / radius) : order;
      const a = angle(x, y, local);
      const nx = x + Math.cos(a) * speed;
      const ny = y + Math.sin(a) * speed;
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      particles[o] = nx;
      particles[o + 1] = ny;
      particles[o + 2] += 1;
      if (nx < 0 || nx > w || ny < 0 || ny > h || particles[o + 2] > particles[o + 3]) spawn(i, false);
    }
    ctx.stroke();
  };

  const loop = () => {
    if (!running) return;
    const left = restAt - performance.now();
    if (left <= 0) {
      pause();
      return;
    }
    pace = Math.min(1, left / SLOWDOWN_MS);
    step();
    raf = requestAnimationFrame(loop);
  };

  const play = () => {
    if (running || !visible || document.hidden || performance.now() >= restAt) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };

  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  /** Moves the field for this long, then lets it rest. */
  const moveFor = (ms: number) => {
    restAt = Math.max(restAt, performance.now() + ms);
    play();
  };

  // The still frame is built from many steps. Drawing them in one go is a single long task, so they are
  // drawn a few at a time and the main thread stays free between slices.
  let staticRun = 0;
  let live = false;
  const drawStatic = (steps = lite ? 90 : 160) => {
    const run = ++staticRun;
    pace = 1;
    order = 0.92;
    let n = 0;
    const slice = () => {
      if (run !== staticRun) return;
      for (let i = 0; i < 4 && n < steps; i++, n++) step();
      if (n < steps) window.setTimeout(slice, 0);
    };
    slice();
  };

  const start = () => {
    readColor();
    resize();
    canvas.classList.add('is-live');
    if (reduce || saveData) {
      drawStatic();
      return;
    }

    const goLive = (ms: number) => {
      live = true;
      staticRun += 1; // stop a still frame that is still being drawn
      new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else pause();
      },
      { threshold: 0 },
      ).observe(canvas);

      document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));

      if (window.matchMedia('(pointer: fine)').matches) {
        scrollHost.addEventListener('pointermove', (event) => {
          const rect = canvas.getBoundingClientRect();
          pointerX = (event.clientX - rect.left) * dpr;
          pointerY = (event.clientY - rect.top) * dpr;
          moveFor(NUDGE_MS);
        });
        scrollHost.addEventListener('pointerleave', () => {
          pointerX = -1e6;
          pointerY = -1e6;
        });
      }
      window.addEventListener('scroll', () => visible && moveFor(NUDGE_MS), { passive: true });
      moveFor(ms);
    };

    if (!lite) {
      goLive(OPENING_MS);
      return;
    }
    // Phones: a still frame now, the live field after the first sign of use.
    drawStatic();
    const wake = () => {
      for (const type of ['pointerdown', 'touchstart', 'scroll', 'keydown']) window.removeEventListener(type, wake);
      goLive(NUDGE_MS);
    };
    for (const type of ['pointerdown', 'touchstart', 'scroll', 'keydown']) window.addEventListener(type, wake, { passive: true, once: true });
  };

  let resizeTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!canvas.classList.contains('is-live')) return;
      resize();
      // Resizing clears the canvas: redraw the still frame, or let the live field draw itself again.
      if (reduce || saveData || !live) drawStatic();
      else moveFor(NUDGE_MS);
    }, 160);
  }).observe(canvas);

  new MutationObserver(() => {
    readColor();
    ctx.clearRect(0, 0, w, h);
    if (reduce || saveData || (lite && !live && canvas.classList.contains('is-live'))) drawStatic();
    else if (live) moveFor(NUDGE_MS);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const idle = (cb: () => void) =>
    'requestIdleCallback' in window
      ? (window as Window & { requestIdleCallback: (cb: () => void, o?: object) => number }).requestIdleCallback(cb, {
          timeout: 2000,
        })
      : window.setTimeout(cb, 600);

  if (document.readyState === 'complete') idle(start);
  else window.addEventListener('load', () => idle(start), { once: true });
}
