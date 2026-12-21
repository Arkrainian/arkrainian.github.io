import { Helmet } from 'react-helmet-async';
import WorkList from '../WorkList';
import { work } from '../../data/work';

export default function Projects() {
  return (
    <div className="page haze">
      <Helmet><title>Work, Krish’s Domain</title></Helmet>
      <h1>Work</h1>
      <WorkList items={work} />
    </div>
  );
}
