import { Helmet } from 'react-helmet-async';
import Resume from './Resume';
import vapor from '../../img/jets/f22-vapor.webp';

export default function ResumePage({ version }) {
  return (
    <div className="page haze cloud">
      <Helmet><title>Résumé, Krish’s Domain</title></Helmet>
      <img className="backdrop no-print" src={vapor} alt="" />
      <h1 className="no-print">Résumé</h1>
      <Resume defaultVersion={version} />
    </div>
  );
}
