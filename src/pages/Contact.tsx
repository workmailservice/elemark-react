import { usePageMeta } from '../components/Layout';
import { PageBanner, SectionHeading } from '../components/Blocks';
import EnquiryForm from '../components/EnquiryForm';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons';
import { ADDRESS_LINES, BUSINESS_HOURS, EMAIL, MAP_EMBED_URL, PHONE_DISPLAY, WHATSAPP_NUMBER, whatsappUrl } from '../lib/config';

export default function Contact() {
  usePageMeta('Contact Us', 'Contact Elemark Impex LLP for industrial minerals, construction chemicals and welding solutions — email, WhatsApp, office address and enquiry form.');

  return (
    <>
      <PageBanner
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Contact Us' }]}
        eyebrow="Get in Touch"
        title="Contact Us"
        tagline="Have a sourcing requirement or business enquiry? We'd be glad to hear from you."
      />

      <section className="section">
        <div className="container">
          <div className="contact-cards">
            <a className="contact-card" href={`mailto:${EMAIL}`}>
              <span className="contact-card-icon"><MailIcon size={24} /></span>
              <span className="contact-card-label">Email Us</span>
              <span className="contact-card-value">{EMAIL}</span>
            </a>
            <a className="contact-card" href={`tel:+${WHATSAPP_NUMBER}`}>
              <span className="contact-card-icon"><PhoneIcon size={24} /></span>
              <span className="contact-card-label">Call Us</span>
              <span className="contact-card-value">{PHONE_DISPLAY}</span>
            </a>
            <a className="contact-card" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <span className="contact-card-icon"><WhatsAppIcon size={24} /></span>
              <span className="contact-card-label">WhatsApp</span>
              <span className="contact-card-value">{PHONE_DISPLAY}</span>
            </a>
            <div className="contact-card">
              <span className="contact-card-icon"><PinIcon size={24} /></span>
              <span className="contact-card-label">Office</span>
              <span className="contact-card-value">{ADDRESS_LINES.map((l) => <span key={l} className="d-block">{l}</span>)}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section section-soft anchor-section">
        <div className="container enquiry-layout">
          <div className="enquiry-aside">
            <SectionHeading
              align="left"
              eyebrow="Enquiry Form"
              title="Send Us Your Requirement"
              intro="Fill in the form with your product, grade and quantity details. Our team will respond with specifications, pricing and delivery timelines."
            />
            <div className="hours">
              <ClockIcon size={20} />
              <div>
                <strong>Business Hours</strong>
                <span>{BUSINESS_HOURS}</span>
              </div>
            </div>
            <ul className="check-list">
              <li>Response within one business day</li>
              <li>Technical documents shared on request</li>
              <li>Domestic and international supply</li>
            </ul>
          </div>
          <div className="form-card">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="map-section" aria-label="Office location map">
        <iframe
          title="Elemark Impex LLP office location — Itwari, Nagpur"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
