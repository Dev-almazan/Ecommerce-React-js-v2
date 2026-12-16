import { Link } from 'react-router-dom';
import './storeBanner.css';

const StoreBanner = () => (
  <div className="store-banner" role="region" aria-label="Catálogo de Rines Almazan">
    <div className="store-banner__message">
      <span className="store-banner__eyebrow">RINES ALMAZAN</span>
      <span>Equipa tu camino con el ajuste ideal.</span>
    </div>
    <Link className="store-banner__link" to="/">
      Ver catálogo
    </Link>
  </div>
);

export default StoreBanner;
