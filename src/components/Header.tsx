import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import BrandLogo from './BrandLogo';
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, whatsappUrl } from '../lib/config';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock page scroll, start the panel right under the header, close on Escape.
  useEffect(() => {
    if (!open) return;
    const bottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    document.documentElement.style.setProperty('--nav-top', `${Math.max(0, bottom)}px`);
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-left">Global Sourcing &amp; Industrial Supply</span>
          <span className="topbar-right">
            <span className="topbar-verticals">Industrial Minerals <i>|</i> Construction Chemicals <i>|</i> Welding Solutions</span>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="topbar-phone">
              <PhoneIcon size={13} /> {PHONE_DISPLAY}
            </a>
          </span>
        </div>
      </div>
      <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Elemark Impex LLP — Home">
            <BrandLogo />
          </Link>

          <nav id="main-nav" className={`main-nav${open ? ' is-open' : ''}`} aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact#enquiry" className="btn btn-gold nav-cta">
              Get a Quote
            </Link>
            <div className="nav-mobile-extra">
              <a href={`tel:+${WHATSAPP_NUMBER}`}><PhoneIcon size={18} /> {PHONE_DISPLAY}</a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp us</a>
              <a href={`mailto:${EMAIL}`}><MailIcon size={18} /> {EMAIL}</a>
            </div>
          </nav>

          <button
            type="button"
            className={`menu-toggle${open ? ' is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`nav-backdrop${open ? ' is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </>
  );
}
