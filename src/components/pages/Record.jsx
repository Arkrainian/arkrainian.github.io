import Crumbs from '../Crumbs';
import { Link } from 'react-router-dom';
import { resumeData } from '../../data/resumeData';
import storm from '../../img/jets/f22-storm.webp';

const { experience, leadership, education, awards, skills, otherSkills, secondResumeData } = resumeData;
const { computerCompetencies } = secondResumeData.skillsAndCertifications;

const skillGroups = [
  ['Fully learned', skills.filter((s) => s.status === 'learned')],
  ['Currently learning', skills.filter((s) => s.status === 'learning')],
  ['Away from the keyboard', otherSkills],
];

export default function Record() {
  return (
    <div className="page climb">
      <img className="backdrop" src={storm} alt="An F-22 Raptor climbing steeply through grey sky, trailing vapour" />
      <div className="climb-title"><Crumbs /><h1>Record</h1></div>

      <section id="experience" className="record">
        <h2>Experience</h2>
        <div>
          {experience.map((job) => (
            <article key={job.id}>
              <h3>{job.role}</h3>
              <p className="meta">{job.company}, {job.period}</p>
              <ul>{job.description.map((d) => <li key={d}>{d}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="leadership" className="record">
        <h2>Leadership</h2>
        <ul className="role-links">
          {leadership.map((r) => (
            <li key={r.slug}>
              <Link to={`/leadership/${r.slug}`}>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
                <span className="meta">{r.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="education" className="record">
        <h2>Education</h2>
        <div>
          {education.map((s) => (
            <article key={s.id}>
              <h3>{s.school}</h3>
              <p className="meta">{s.degree}, {s.year}</p>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="awards" className="record">
        <h2>Awards</h2>
        <div>
          {awards.map((a) => {
            const images = a.details?.media?.filter((m) => m.type === 'image') ?? [];
            return (
              <details key={a.id}>
                <summary><span>{a.title}</span><span className="meta">{a.year}</span></summary>
                <p>{a.details?.text ?? a.description}</p>
                {images.map((m) => <img key={m.url} src={m.url} alt={`Certificate or photo for ${a.title}`} loading="lazy" />)}
              </details>
            );
          })}
        </div>
      </section>

      <section id="tools" className="record">
        <h2>Tools</h2>
        <div>
          {computerCompetencies.map((c) => (
            <article key={c.category}>
              <h3>{c.category}</h3>
              <p>{c.items}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="record">
        <h2>Technical skills</h2>
        <div>
          {skillGroups.map(([group, items]) => (
            <article key={group}>
              <h3>{group}</h3>
              <div className="skills">
                {items.map((s) => (
                  <details key={s.name} style={{ '--level': s.level / 100 }}>
                    <summary><span>{s.name}</span><span className="meta">{s.level}%</span></summary>
                    <p>{s.description}</p>
                  </details>
                ))}
              </div>
            </article>
          ))}
          <p><Link className="button" to="/resume">Open the printable résumé</Link></p>
        </div>
      </section>
    </div>
  );
}
