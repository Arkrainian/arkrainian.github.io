import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const NAMES = ['Krish’s Domain', 'Acrowbatics100’s playground', 'Arkrainian’s repo'];

export default function SiteName() {
  const [i, setI] = useState(0);
  const held = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!held.current && !document.hidden) setI((n) => (n + 1) % NAMES.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const hold = (v) => () => { held.current = v; };

  return (
    <Link
      to="/" className="bar-name" aria-label="Krish’s Domain, home"
      onMouseEnter={hold(true)} onMouseLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}
    >
      {NAMES.map((name, n) => (
        <span key={name} aria-hidden="true" className={n === i ? 'now' : n === (i + NAMES.length - 1) % NAMES.length ? 'past' : ''}>
          {name}
        </span>
      ))}
    </Link>
  );
}
