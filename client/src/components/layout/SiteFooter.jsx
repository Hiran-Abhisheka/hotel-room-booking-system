// Forest-green footer with curved wave top edge, swaying leaf motifs,
// Moonstone ornament, currency/tax notes and discreet staff login link.
import { Link } from 'react-router-dom';
import { HOTEL_NAME, PHONE, WHATSAPP_NUMBER } from '../../config.js';
import { CHECK_TIMES, CONTACT, PRICE_NOTE, TAX_NOTE, THANKS } from '../../content/siteContent';
import { BotanicalLeaf, BrandMark, FooterWave, Moonstone } from '../ornaments/Ornaments';
import { IconLock, IconMail, IconMapPin, IconPhone } from '../ui/icons';
import './SiteFooter.css';

export default function SiteFooter() {
  const whatsappDigits = WHATSAPP_NUMBER.replace(/[^\d]/g, '');

  return (
    <div className="site-footer-wrap">
      <FooterWave />
      <footer className="site-footer">
        <div className="site-footer__leaf site-footer__leaf--left" aria-hidden="true">
          <BotanicalLeaf side="left" />
        </div>
        <div className="site-footer__leaf site-footer__leaf--right" aria-hidden="true">
          <BotanicalLeaf side="right" />
        </div>

        <div className="container site-footer__inner">
          <div>
            <div className="site-footer__brand-row">
              <BrandMark size={28} />
              <p className="site-footer__brand">{HOTEL_NAME}</p>
            </div>
            <p className="site-footer__note">
              A small coastal hotel on the Sri Lankan coast with quiet rooms and warm hospitality.
              Room details and guest notes are placeholders until live hotel data is connected.
            </p>
            <p className="site-footer__thanks">
              <span lang="si">{THANKS.sinhala}</span> · <span lang="ta">{THANKS.tamil}</span>
            </p>
          </div>

          <nav className="site-footer__column" aria-label="Explore">
            <h2 className="site-footer__heading">Explore</h2>
            <Link to="/">Home</Link>
            <Link to="/rooms">Rooms</Link>
            <Link to="/#experience">Experiences</Link>
            <Link to="/#faq">FAQ</Link>
            <Link to="/status">Service status</Link>
          </nav>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Guests</h2>
            <p>{CHECK_TIMES.checkIn}</p>
            <p>{CHECK_TIMES.checkOut}</p>
            <p>{CHECK_TIMES.note}</p>
            <p>{PRICE_NOTE}</p>
            <p>{TAX_NOTE}</p>
          </div>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Contact (placeholder)</h2>
            <p>
              <IconMapPin /> {CONTACT.address}
            </p>
            <a href={`mailto:${CONTACT.email}`}>
              <IconMail /> {CONTACT.email}
            </a>
            {PHONE ? (
              <a href={`tel:${PHONE}`}>
                <IconPhone /> {PHONE}
              </a>
            ) : null}
            {whatsappDigits ? (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {WHATSAPP_NUMBER}
              </a>
            ) : null}
          </div>
        </div>

        <div className="container site-footer__moonstone">
          <Moonstone size={76} />
          <p className="site-footer__price-note">
            {PRICE_NOTE} · {TAX_NOTE}
          </p>
        </div>

        <div className="container site-footer__legal">
          <p>
            © {new Date().getFullYear()} {HOTEL_NAME}. All rights reserved.
          </p>
          <Link className="site-footer__staff-link" to="/staff/login">
            <IconLock /> Staff login
          </Link>
        </div>
      </footer>
    </div>
  );
}
