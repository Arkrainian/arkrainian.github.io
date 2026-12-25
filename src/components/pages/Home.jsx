import { Link } from 'react-router-dom';
import FlightStage from '../FlightStage';
import Faq from '../Faq';
import Video from '../Video';
import WorkList from '../WorkList';
import { work } from '../../data/work';
import { resumeData } from '../../data/resumeData';
import rings from '../../img/saturn-rings.webp';
import f22 from '../../img/jets/f22-iridescent.webp';
import su57 from '../../img/jets/su57-iridescent.webp';

const pick = (ids) => ids.map((id) => work.find((p) => p.id === id));

const roles = [
  ['PULSE Astrophysics', 'Regional Director', '2026 to now', 'experience'],
  ...resumeData.leadership.map((r) => [r.name, r.role, r.period ?? r.place, `/leadership/${r.slug}`]),
  ['LA Metro', 'Graphic design intern', '2026', 'experience'],
  ['UC Irvine ICS Summer Academy', 'Two capstone awards', '2025', 'education'],
  ['CyberPatriot', 'Gold tier, semifinalist', '2026', 'awards'],
  ['Freelance', 'Game and physics developer', '2023 to now', 'experience'],
];

export default function Home() {
  return (
    <>
      <FlightStage />

      <section className="singularity">
        <Video id="m5SHL4VReW8" title="Singularity: Black Hole Simulator" />
        <div className="singularity-text">
          <p className="lead">
            Most black hole visuals are a warped picture. Singularity solves the equation of motion
            for light at every pixel, and the shadow, the ring and the bent disk come out of the maths.
          </p>
          <div>
            <p>
              It is written in C++ with a CUDA port for the GPU. It handles spinning and binary black holes,
              tears planets apart at the Roche limit, and has a star map of about 35 real stars, black holes
              and galaxies you can travel to. 201 automated checks compare it with known solutions and published data.
            </p>
            <p>The black hole you just fell into runs on the same light-bending equation, live in your browser.</p>
            <p className="buttons">
              <a className="button" href="https://github.com/Arkrainian/BlackHoleProject" target="_blank" rel="noreferrer">Source on GitHub</a>
              <Link className="button quiet" to="/projects/16">Read the case study</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="cosmic">
        <img className="cosmic-photo" src={rings} alt="Saturn seen from inside its rings in Cosmic Discovery, with thousands of separate pieces of ice drifting past" loading="lazy" />
        <div className="cosmic-body">
          <h2>Cosmic Discovery</h2>
          <div className="singularity-text">
            <p className="lead">A solar system you can fly through, land on and break. Every rock in this picture is a separate piece moved by gravity.</p>
            <div>
              <p>
                Walk on 36 worlds under a real star sky, work through 57 equations in the Lab, or send a black hole
                through the planets and see which ones keep the Sun. It runs on Windows in C++ and CUDA, and in your browser.
              </p>
              <p className="buttons">
                <a className="button" href="https://cosmic-discovery-pearl.vercel.app" target="_blank" rel="noreferrer">Try it in your browser</a>
                <Link className="button quiet" to="/projects/18">Read the case study</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sky haze">
        <img className="sky-photo" src={f22} alt="An F-22 Raptor banking hard, backlit, with rainbow-coloured vapour streaming off its wings" loading="lazy" />
        <div className="sky-body">
          <h2>More work</h2>
          <WorkList items={pick([3, 13, 2, 7, 8, 9])} />
          <p><Link className="button dark" to="/projects">See all {work.length} projects</Link></p>
        </div>
      </section>

      <section className="sky cobalt">
        <img className="sky-photo" src={su57} alt="A Su-57 seen from below against deep blue sky, trailing orange and violet vapour" loading="lazy" />
        <div className="sky-body">
          <h2>Experience and leadership</h2>
          <ul className="roles">
            {roles.map(([org, role, when, to]) => (
              <li key={org}>
                <Link to={to.startsWith('/') ? to : '/record'} state={to.startsWith('/') ? null : { section: to }}>
                  <strong>{org}</strong><span>{role}</span><span>{when}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p><Link className="button" to="/record">See the full record and {resumeData.awards.length} awards</Link></p>
        </div>
      </section>

      <Faq />
    </>
  );
}
