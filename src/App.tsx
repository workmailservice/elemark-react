// WhatsApp number with country code, digits only.
const WHATSAPP_NUMBER = '917719078653';
const WHATSAPP_DISPLAY = '+91 77190 78653';
const EMAIL = 'elemarkimpexllp@gmail.com';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

// ─── Icons ───────────────────────────────────────────────────────────────────
function MailIcon({ strokeWidth = 1.8 }: { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function WhatsAppIcon({ strokeWidth = 1.8 }: { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.7A8.2 8.2 0 1 1 20 11.5Z" />
      <path d="M8.5 8.3c.3-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.4-.8-3.7-2-1.2-1.1-2-2.5-2.2-3.5-.2-.7.1-1.4.3-1.8Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header() {
  return (
    <header>
      <div className="brand">
        <div className="logo-wrap">
          <img src="/logo-mark.png" alt="Elemark Impex LLP logo" width="62" height="62" />
        </div>
        <div>
          <div className="brand-name">ELEMARK IMPEX LLP</div>
          <div className="brand-sub">CONNECTING INDUSTRIES. DELIVERING TRUST.</div>
        </div>
      </div>
      <div className="header-note">International Trading<br /> &amp; Sourcing</div>
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" aria-labelledby="main-heading">
      <div>
        <div className="eyebrow">Welcome to Elemark Impex LLP</div>
        <h1 id="main-heading">Global trade.<br /><span>Trusted connections.</span></h1>
        <p className="lead">
          We’re building our digital home. Elemark Impex LLP connects businesses with international sourcing
          opportunities across industrial materials, raw materials and commodities.
        </p>
        <p className="tagline">Connecting Industries. Delivering Trust.</p>
        <div className="actions">
          <a className="button button-primary" href={`mailto:${EMAIL}`}>
            <MailIcon />
            Email Our Team
          </a>
          <a className="button button-secondary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="visual" aria-hidden="true">
        <div className="orbit" />
        <div className="globe">
          <svg viewBox="0 0 120 120" fill="none" stroke="#D4AE5C" strokeWidth="1.2">
            <circle cx="60" cy="60" r="48" />
            <ellipse cx="60" cy="60" rx="22" ry="48" />
            <ellipse cx="60" cy="60" rx="42" ry="48" />
            <path d="M13 60h94M20 38h80M20 82h80M60 12v96" />
            <path d="M28 25c18 12 46 12 64 0M28 95c18-12 46-12 64 0" opacity=".7" />
          </svg>
        </div>
        <span className="dot one" /><span className="dot two" /><span className="dot three" />
        <div className="visual-label"><strong>Built on trust</strong><span>India · UAE · Global Markets</span></div>
      </div>
    </section>
  );
}

// ─── Contact panel ───────────────────────────────────────────────────────────
function ContactPanel() {
  return (
    <section className="contact-panel" aria-label="Contact details">
      <div>
        <h2 className="contact-heading">Let’s connect.</h2>
        <p className="contact-intro">Have a sourcing requirement or business enquiry? We’d be glad to hear from you.</p>
      </div>

      <div className="contact-item">
        <div className="contact-icon"><MailIcon strokeWidth={1.7} /></div>
        <div>
          <div className="contact-label">Email us</div>
          <a className="contact-value" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>

      <div className="contact-item">
        <div className="contact-icon"><WhatsAppIcon strokeWidth={1.7} /></div>
        <div>
          <div className="contact-label">WhatsApp</div>
          <a className="contact-value" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="contact-item">
        <div className="contact-icon"><PinIcon /></div>
        <div>
          <div className="contact-label">Office</div>
          <div className="contact-value">
            G1, Swapna Kamal, Resham Oli,<br />Itwari, Nagpur 440002,<br />Maharashtra, India
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div>© {new Date().getFullYear()} <strong>Elemark Impex LLP</strong>. All rights reserved.</div>
      <div className="footer-right">Connecting Industries. Delivering Trust.</div>
    </footer>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <ContactPanel />
      </main>
      <Footer />
    </div>
  );
}
