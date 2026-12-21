import Crumbs from '../Crumbs';
import WorkList from '../WorkList';
import { work } from '../../data/work';

export default function Projects() {
  return (
    <div className="page haze">
      <Crumbs />
      <h1>Work</h1>
      <WorkList items={work} />
    </div>
  );
}
