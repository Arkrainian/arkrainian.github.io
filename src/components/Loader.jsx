import { useEffect, useRef, useState } from 'react';
import blackbird from '../img/jets/sr71.webp';

// The bar is an SR-71 crossing the screen. It follows real download progress,
// but never faster than MIN_TIME for the whole crossing, so it can be seen.
const MIN_TIME = 1.8;
const GIVE_UP = 15;

export default function Loader({ progress, onDone }) {
  const root = useRef(null);
  const label = useRef(null);
  const target = useRef(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => { target.current = progress; }, [progress]);

  useEffect(() => {
    const html = document.documentElement;
    const began = performance.now();
    let raf, last = began, shown = 0;
    html.style.overflow = 'hidden';
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const goal = now - began > GIVE_UP * 1000 ? 1 : target.current;
      shown = Math.min(goal, shown + dt / MIN_TIME);
      const pct = Math.round(shown * 100);
      root.current.style.setProperty('--p', shown);
      root.current.setAttribute('aria-valuenow', pct);
      label.current.textContent = `${pct}%`;
      if (shown >= 1) setLeaving(true);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); html.style.overflow = ''; };
  }, []);

  useEffect(() => {
    if (!leaving) return undefined;
    const id = setTimeout(onDone, 900);
    return () => clearTimeout(id);
  }, [leaving, onDone]);

  return (
    <div
      ref={root} className={`loader ${leaving ? 'leaving' : ''}`}
      role="progressbar" aria-label="Loading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
    >
      <div className="gauge"><div className="gauge-fill" /><span ref={label}>0%</span></div>
      <div className="runway">
        <div className="contrail" />
        <img className="blackbird" src={blackbird} alt="" width="900" height="340" />
      </div>
    </div>
  );
}
