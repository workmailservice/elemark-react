import { Link } from 'react-router-dom';
import { ADDRESS_LINES, EMAIL, PHONE_DISPLAY, TAGLINE, whatsappUrl } from '../lib/config';
import { SEED_PRODUCTS } from '../data/seedProducts';
import { useProducts } from '../lib/products';
import { MailIcon, PinIcon, WhatsAppIcon } from './Icons';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const { products } = useProducts();
  const list = products ?? SEED_PRODUCTS;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="Elemark Impex LLP — Home">
            <BrandLogo tone="light" />
          </Link>
          <p className="footer-tagline">{TAGLINE}</p>
          <p className="footer-about">
            Global sourcing and industrial supply partner for industrial minerals, construction chemicals and welding solutions.
          </p>
        </div>

        <div>
          <h3 className="footer-title">Company</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Products</h3>
          <ul className="footer-links">
            {list.map((p) => (
              <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Get in Touch</h3>
          <ul className="footer-contact">
            <li><MailIcon size={16} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><WhatsAppIcon size={16} /><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a></li>
            <li><PinIcon size={16} /><span>{ADDRESS_LINES.join(' ')}</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Elemark Impex LLP. All rights reserved.</span>
          <span>Industrial Minerals · Construction Chemicals · Welding Solutions</span>
        </div>
      </div>
    </footer>
  );
}
