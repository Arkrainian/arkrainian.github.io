import { Link, useLocation } from 'react-router-dom';
import { metaFor } from '../data/meta';

export default function Crumbs() {
  const { pathname } = useLocation();
  const { crumbs } = metaFor(pathname);
  return (
    <nav className="crumbs no-print" aria-label="Breadcrumb">
      <ol>
        {crumbs.map(([name, path], i) => (
          <li key={path}>{i < crumbs.length - 1 ? <Link to={path}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
