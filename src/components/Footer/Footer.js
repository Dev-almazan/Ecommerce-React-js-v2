import { Link } from 'react-router-dom';
import './footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__main">
      <div className="site-footer__brand">
        <strong>RINES ALMAZAN</strong>
        <p>Rines y llantas para equipar tu camino.</p>
      </div>
      <nav className="site-footer__links" aria-label="Enlaces del pie de página">
        <Link to="/">Inicio</Link>
        <Link to="/category/rines">Rines</Link>
        <Link to="/category/llantas">Llantas</Link>
      </nav>
    </div>
    <div className="site-footer__bottom">
      <span>&copy; {new Date().getFullYear()} Rines Almazan</span>
      <span>Gracias por visitarnos.</span>
    </div>
  </footer>
);

export default Footer;
