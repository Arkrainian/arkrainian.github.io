import { Link, useParams } from 'react-router-dom';
import Crumbs from '../Crumbs';
import { NotFound } from './Simple';
import { resumeData } from '../../data/resumeData';
import climb from '../../img/jets/f22-climb.webp';

const { leadership } = resumeData;

export default function RoleDetail() {
  const { slug } = useParams();
  const i = leadership.findIndex((r) => r.slug === slug);
  if (i < 0) return <NotFound />;
  const r = leadership[i];
  const next = leadership[(i + 1) % leadership.length];

  return (
    <article className="page role" key={slug}>
      <img className="backdrop" src={climb} alt="An F-22 Raptor climbing through blue sky and white cloud with its afterburners lit" />
      <Crumbs />
      <h1>{r.name}</h1>
      <p className="lead">{r.line}</p>
      <div className="detail">
        <div className="detail-side">
          <ul>
            <li>{r.role}</li>
            {r.place !== r.name && <li>{r.place}</li>}
            {r.period && <li>{r.period}</li>}
          </ul>
        </div>
        <div className="prose">
          {r.about.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        </div>
      </div>
      <Link className="next" to={`/leadership/${next.slug}`}><span>Next role</span>{next.name}</Link>
    </article>
  );
}
