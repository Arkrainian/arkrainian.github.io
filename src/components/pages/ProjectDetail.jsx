import { Link, Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Video from '../Video';
import { paragraphs, work } from '../../data/work';

const LINKS = [
  ['code', 'Source code'],
  ['video', 'Watch on YouTube'],
  ['presentation', 'Slides'],
  ['demo', 'Open the site'],
];

export default function ProjectDetail() {
  const { id } = useParams();
  const i = work.findIndex((p) => String(p.id) === id);
  if (i < 0) return <Navigate to="/projects" replace />;
  const p = work[i];
  const next = work[(i + 1) % work.length];

  return (
    <article className="page" key={p.id}>
      <Helmet><title>{`${p.name}, Krish’s Domain`}</title></Helmet>
      <h1>{p.name}</h1>
      <p className="lead">{p.description}</p>
      {p.video && <Video id={p.video} title={p.title} />}
      <div className="detail">
        <div className="detail-side">
          <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="buttons">
            {LINKS.filter(([k]) => p.links?.[k]).map(([k, label]) => (
              <a key={k} className="button quiet" href={p.links[k]} target="_blank" rel="noreferrer">
                {p.links[k].includes('scratch.mit') ? 'Play on Scratch' : label}
              </a>
            ))}
          </p>
        </div>
        <div className="prose">{paragraphs(p.details).map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
      </div>
      <Link className="next" to={`/projects/${next.id}`}><span>Next project</span>{next.name}</Link>
    </article>
  );
}
