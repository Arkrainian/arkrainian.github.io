import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from './Loader';

// Where each chapter starts and ends along the scroll.
const CHAPTERS = [
  [-1, 0.1],
  [0.2, 0.36],
  [0.47, 0.63],
  [0.74, 0.93],
];

// The loading screen shows once per visit; after that the files are cached.
let hasLoaded = false;

export default function FlightStage() {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const readout = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(!hasLoaded);
  const finish = useCallback(() => { hasLoaded = true; setLoading(false); }, []);

  useEffect(() => {
    let flight;
    let gone = false;
    const onScroll = () => {
      const box = wrap.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setChapter(CHAPTERS.findIndex(([a, b]) => p >= a && p <= b));
      flight?.setProgress(p);
      if (flight) readout.current.textContent = flight.distanceAt(p).toFixed(1);
    };
    const seen = new IntersectionObserver(([e]) => flight?.setVisible(e.isIntersecting));

    import('../scene/flight')
      .then(({ createFlight }) => {
        if (gone) return;
        flight = createFlight(canvas.current, {
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onProgress: (v) => setProgress(0.05 + v * 0.94),
          onReady: () => { setProgress(1); setReady(true); },
        });
        seen.observe(wrap.current);
        onScroll();
      })
      // No WebGL or a failed download: the still Milky Way behind the canvas carries the page.
      .catch((err) => { console.warn('3D scene unavailable', err); setProgress(1); });
    window.addEventListener('scroll', onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      seen.disconnect();
      flight?.dispose();
    };
  }, []);

  const cls = (i, name) => `chapter ${name} ${chapter === i ? 'on' : ''}`;

  return (
    <>
    {loading && <Loader progress={progress} onDone={finish} />}
    <section className="flight" ref={wrap} aria-label="Introduction">
      <div className="stage">
        <canvas ref={canvas} className={ready ? 'ready' : ''} aria-hidden="true" />

        <div className={cls(0, 'low-left')}>
          <h1>I build things that have to obey physics.</h1>
          <p>I’m Krish, a high school student in Los Angeles working on black holes, flight models and machine learning.</p>
          <p className="buttons">
            <Link className="button" to="/projects/16">See the black hole simulator</Link>
            <a className="button quiet" href="#contact">Get in touch</a>
          </p>
        </div>

        <div className={cls(1, 'mid-left')}>
          <h2>It started with one question: how do things move?</h2>
          <p>I began in Scratch at seven, moved to Python, then C++. Now I write physics engines, flight models and gravity solvers.</p>
        </div>

        <div className={cls(2, 'mid-right')}>
          <h2>A Su-57 that pays for every hard turn.</h2>
          <p>In my flight model, drag climbs with speed and angle of attack, so pulling too hard costs you energy. Thrust vectoring takes over past the stall.</p>
          <Link className="button" to="/projects/17">See the flight model</Link>
        </div>

        <div className={cls(3, 'centre')}>
          <h2 className="huge">Singularity</h2>
          <p>My black hole simulator works out where light really goes, one ray at a time.</p>
        </div>

        <p className="readout" aria-hidden="true">
          <span ref={readout}>21.0</span> Schwarzschild radii from the centre
        </p>
      </div>
    </section>
    </>
  );
}
