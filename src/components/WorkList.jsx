import { Link } from 'react-router-dom';
import Thumb from './Thumb';

export default function WorkList({ items }) {
  return (
    <ul className="work-list">
      {items.map((p) => (
        <li key={p.id}>
          <Link to={`/projects/${p.id}`}>
            <span className="work-name">{p.name}</span>
            <span className="work-line">{p.line}</span>
            <span className="work-thumb">{p.video && <Thumb id={p.video} alt={`Still from the ${p.name} video`} />}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
