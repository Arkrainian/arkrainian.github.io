import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Contact from './Contact';
import SiteName from './SiteName';
import { metaFor } from '../data/meta';
import { trackPage } from '../analytics';

export default function Layout({ children }) {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const el = state?.section && document.getElementById(state.section);
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, state]);

  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', m.url);
    trackPage(m.path, m.title);
  }, [pathname]);

  // The header turns black while a pale section is underneath it.
  const [onHaze, setOnHaze] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setOnHaze(e.isIntersecting), { rootMargin: '-32px 0px -95% 0px' });
    const el = document.querySelector('.haze .sky-body, .page.haze');
    if (el) seen.observe(el);
    return () => { seen.disconnect(); setOnHaze(false); };
  }, [pathname]);

  // It also steps aside while you scroll down through content, and returns on the way up.
  const [away, setAway] = useState(false);
  const [cta, setCta] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const flight = document.querySelector('.flight');
      const pinned = flight ? flight.offsetHeight - window.innerHeight : 80;
      if (y <= pinned) setAway(false);
      else if (Math.abs(y - last) > 6) setAway(y > last);
      setSolid(y > pinned);
      last = y;
      // On phones a contact button stays in reach, until the form itself is on screen.
      const form = document.getElementById('contact').getBoundingClientRect().top;
      setCta(y > pinned + 200 && form > window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>
        Skip to content
      </a>
      <header className={`bar no-print ${onHaze ? 'on-haze' : ''} ${away ? 'away' : ''} ${solid ? 'solid' : ''}`}>
        <SiteName />
        <nav aria-label="Main">
          <NavLink to="/projects">Work</NavLink>
          <NavLink to="/record">Record</NavLink>
          <NavLink to="/resume">Résumé</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <a className={`sticky-cta button no-print ${cta ? 'show' : ''}`} href="#contact">Get in touch</a>
      <Contact />
    </>
  );
}
