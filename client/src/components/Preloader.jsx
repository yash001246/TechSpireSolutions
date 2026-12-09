import { useEffect, useMemo, useState } from 'react';

// Loading screen: the letters of the company name fly in from all directions and
// assemble, while a counter runs to 100. Then the screen slides up and the site appears.
//   ONCE_PER_SESSION = true  -> shown only on the first visit of a browser session
//   ONCE_PER_SESSION = false -> shown on every full page load (a route change never shows it)
const ONCE_PER_SESSION = false;
const MIN_TIME = 2200; // how long the letters take to assemble (ms)
const MAX_TIME = 4500; // never keep visitors waiting longer than this (ms)

const FIRST = 'Tech';
const SECOND = 'Spire';
const LETTERS = (FIRST + SECOND).split('');

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shouldShow() {
  if (!ONCE_PER_SESSION) return true;
  try {
    return !sessionStorage.getItem('ts-loaded');
  } catch {
    return true;
  }
}

export default function Preloader() {
  const [phase, setPhase] = useState(() => (shouldShow() ? 'build' : 'done'));
  const [count, setCount] = useState(0);

  // Each letter starts somewhere random and flies to its place
  const scatter = useMemo(
    () =>
      LETTERS.map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 260 + Math.random() * 360;
        return {
          '--x': `${Math.round(Math.cos(angle) * dist)}px`,
          '--y': `${Math.round(Math.sin(angle) * dist)}px`,
          '--r': `${Math.round((Math.random() - 0.5) * 540)}deg`,
          '--d': `${120 + i * 90}ms`
        };
      }),
    []
  );

  useEffect(() => {
    if (phase === 'done') return undefined;
    document.body.classList.add('is-loading');
    const reduce = reducedMotion();
    const min = reduce ? 500 : MIN_TIME;
    const start = performance.now();
    let raf = 0;
    let finished = false;
    let loaded = document.readyState === 'complete';

    const finish = () => {
      if (finished) return;
      finished = true;
      setCount(100);
      setPhase('out');
      setTimeout(() => {
        setPhase('done');
        try {
          sessionStorage.setItem('ts-loaded', '1');
        } catch {
          /* ignore */
        }
      }, reduce ? 200 : 950);
    };

    const tick = (now) => {
      const t = now - start;
      // counter follows time, and waits at 99 until the page has really loaded
      const pct = Math.min(100, Math.round((t / min) * 100));
      setCount(loaded || pct < 99 ? pct : 99);
      if (t >= min && (loaded || t >= MAX_TIME)) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener('load', onLoad);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      document.body.classList.remove('is-loading');
    };
  }, [phase === 'done']); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase === 'done') document.body.classList.remove('is-loading');
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div className={phase === 'out' ? 'preloader out' : 'preloader'} role="status" aria-live="polite" aria-label="Loading TechSpire Solutions">
      <span className="pl-glow" aria-hidden="true" />
      <div className="pl-center">
        <div className="pl-word" aria-hidden="true">
          {LETTERS.map((ch, i) => (
            <span key={i} className={i >= FIRST.length ? 'pl-letter spire' : 'pl-letter'} style={scatter[i]}>
              {ch}
            </span>
          ))}
        </div>
        <div className="pl-sub" aria-hidden="true">Solutions</div>
      </div>
      <div className="pl-foot" aria-hidden="true">
        <span className="pl-count">{String(count).padStart(3, '0')}</span>
        <span className="pl-bar"><i style={{ transform: `scaleX(${count / 100})` }} /></span>
        <span className="pl-tag">Building your experience</span>
      </div>
    </div>
  );
}