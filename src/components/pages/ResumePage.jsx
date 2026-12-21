import Crumbs from '../Crumbs';
import Resume from './Resume';
import vapor from '../../img/jets/f22-vapor.webp';

export default function ResumePage({ version }) {
  return (
    <div className="page haze cloud">
      <img className="backdrop no-print" src={vapor} alt="An F-22 Raptor in level flight wrapped in a vapour cone" />
      <Crumbs />
      <h1 className="no-print">Résumé</h1>
      <Resume defaultVersion={version} />
    </div>
  );
}
