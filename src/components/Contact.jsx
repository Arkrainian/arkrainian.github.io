import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { REPLY_TIME } from '../data/meta';
import { resumeData } from '../data/resumeData';

const { email } = resumeData.personalInfo;

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const justSent = pathname.startsWith('/thanks');

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus('idle');
      navigate('/thanks');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <footer className="contact no-print" id="contact">
      {!justSent && <div className="contact-grid">
        <div>
          <h2>Get in touch</h2>
          <p>Working on a simulation, a game or something that flies? I&rsquo;d like to hear about it. I reply within {REPLY_TIME}.</p>
          <p className="contact-links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href="https://github.com/Arkrainian" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.youtube.com/@Acrowbatics100" target="_blank" rel="noreferrer">YouTube</a>
          </p>
        </div>
        <form onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="wide">Message<textarea name="message" rows={4} required /></label>
          <input type="hidden" name="_subject" value="New message from your portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <div className="wide form-end">
            <button className="button" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending' : 'Send message'}
            </button>
            <p role="status">
              {status === 'failed' && 'That didn’t send. Email me directly instead.'}
            </p>
          </div>
        </form>
      </div>}
      <nav className="foot-links" aria-label="Footer">
        <Link to="/projects">Work</Link>
        <Link to="/projects/16">Singularity</Link>
        <Link to="/record">Record</Link>
        <Link to="/resume">Résumé</Link>
        <Link to="/privacy">Privacy</Link>
      </nav>
      <p className="credits">
        F-22 model by <a href="https://sketchfab.com/3d-models/03a2651804344ebc930e01cc945bf07d">Njan</a> and
        PAK FA model by <a href="https://sketchfab.com/3d-models/245cebbc76e34a9d8b77e81a54d9cdf1">jratanatharathorn</a>,
        both <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, compressed, the Su-57 repainted. SR-71 rendered from a model by <a href="https://sketchfab.com/3d-models/68038c36f48a40b9a769331abcd822c1">pablogcg05</a>, CC BY 4.0.
        Milky Way by <a href="https://www.eso.org/public/images/eso0932a/">ESO/S. Brunier</a>, CC BY 4.0.
        F-22 photos by the <a href="https://commons.wikimedia.org/wiki/File:A_U.S._Air_Force_F-22_Raptor_banks_left_causing_vapor_contrails_(32517126414).jpg">US Air Force</a> (<a href="https://commons.wikimedia.org/wiki/File:F-22_Raptor_Ignites_the_Sky_at_NAS_Oceana_(9373690).jpg">2</a>, <a href="https://commons.wikimedia.org/wiki/File:F-22_Raptor_Captivates_Crowds_at_Cold_Lake_Airshow_(9876675).jpg">3</a>) and <a href="https://commons.wikimedia.org/wiki/File:F-22A_Raptor_9_vapor_cone_(37013206305).jpg">Tyler Brenot</a>, public domain.
        Su-57 photo by <a href="https://commons.wikimedia.org/wiki/File:PAK_FA_Prandtl_Glauert_singularity.jpg">Rulexip</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
      </p>
    </footer>
  );
}
