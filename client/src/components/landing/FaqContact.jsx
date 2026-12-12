// FAQ accordion (animated height via grid-template-rows 0fr -> 1fr) paired
// with the Good-to-know & Contact card. Phone and WhatsApp buttons appear only
// when VITE_PHONE / VITE_WHATSAPP_NUMBER are configured.
import { useState } from 'react';
import { PHONE, WHATSAPP_NUMBER } from '../../config.js';
import { CHECK_TIMES, CONTACT, FAQS, TIMEZONE_NOTE } from '../../content/siteContent';
import Card from '../ui/Card';
import Eyebrow from '../ui/Eyebrow';
import { IconChevronDown, IconMail, IconMapPin, IconPhone } from '../ui/icons';

export default function FaqContact() {
  const [openIndex, setOpenIndex] = useState(0);
  const whatsappDigits = WHATSAPP_NUMBER.replace(/[^\d]/g, '');

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-side" data-reveal>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="section__heading" id="faq-title">
            Good to know before you <em>arrive</em>
          </h2>
          <p className="lead">
            Clear answers for international visitors planning a coastal stay.
          </p>

          <Card className="contact-card">
            <h3 className="contact-card__title">Good to know &amp; contact</h3>
            <ul className="contact-card__list">
              <li>
                <strong>{CHECK_TIMES.checkIn}</strong>, {CHECK_TIMES.checkOut.toLowerCase()} (
                {CHECK_TIMES.note}).
              </li>
              <li>{TIMEZONE_NOTE}</li>
              <li>
                <IconMapPin /> <span>{CONTACT.address}</span>
              </li>
              <li>
                <IconMail />{' '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
            </ul>

            {whatsappDigits || PHONE ? (
              <div className="contact-card__actions">
                {whatsappDigits ? (
                  <a
                    className="btn btn--primary btn--sm"
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp front desk
                  </a>
                ) : null}
                {PHONE ? (
                  <a className="btn btn--secondary btn--sm" href={`tel:${PHONE}`}>
                    <IconPhone /> Call {PHONE}
                  </a>
                ) : null}
              </div>
            ) : null}
          </Card>
        </div>

        <div className="faq-list" data-reveal style={{ '--i': 1 }}>
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div className="faq-item" key={item.question}>
                <h3 className="faq-item__heading">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-item__button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <IconChevronDown className="faq-item__chevron" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`faq-item__panel${isOpen ? ' is-open' : ''}`}
                >
                  <div className="faq-item__inner">
                    <p>
                      {item.languages ? (
                        <>
                          English, <span lang="si">{item.languages.si}</span>,{' '}
                          <span lang="ta">{item.languages.ta}</span>.
                        </>
                      ) : (
                        item.answer
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
