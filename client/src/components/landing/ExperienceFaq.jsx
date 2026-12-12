// Landing sections below the rooms: the experience bento grid, how booking
// works and an accessible FAQ accordion.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconBed,
  IconCar,
  IconChevronDown,
  IconCoffee,
  IconShield,
  IconSpa,
  IconUsers,
  IconWifi,
} from '../ui/icons';

const EXPERIENCES = [
  {
    icon: IconWifi,
    title: 'Fast, free Wi-Fi',
    body: 'A reliable connection in every room and the lobby, with no login wall.',
    span: 'wide',
  },
  {
    icon: IconCoffee,
    title: 'Breakfast until eleven',
    body: 'Served in the dining room or brought to your door.',
  },
  {
    icon: IconCar,
    title: 'Parking nearby',
    body: 'A small car park behind the hotel, reserved when you book.',
  },
  {
    icon: IconSpa,
    title: 'A quiet bath',
    body: 'Deep tubs in the suites and strong rain showers everywhere else.',
  },
  {
    icon: IconBed,
    title: 'Proper beds',
    body: 'Cotton linen, blackout blinds and a mattress that is not tired.',
    span: 'wide',
  },
  {
    icon: IconShield,
    title: 'Staffed around the clock',
    body: 'Someone at the desk at every hour, not just a keypad.',
  },
];

const STEPS = [
  {
    icon: IconUsers,
    title: 'Choose your dates',
    body: 'Tell us when you are coming and how many guests are travelling.',
  },
  {
    icon: IconBed,
    title: 'Pick a room',
    body: 'Compare the rooms by size, price and the things that matter to you.',
  },
  {
    icon: IconShield,
    title: 'Confirm, no account',
    body: 'Online booking opens soon. You will only need a name and an email.',
  },
];

const FAQS = [
  {
    question: 'Do I need an account to book a room?',
    answer:
      'No. Guests will book with a name, an email address and their dates. Staff accounts are only for people who work at the hotel.',
  },
  {
    question: 'Can I book online today?',
    answer:
      'Not yet. This build lets you browse rooms and check the dates you are considering. The booking flow is planned for a later day of the project.',
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'Direct bookings can be cancelled free of charge up to 48 hours before arrival. Later cancellations may be charged for the first night.',
  },
  {
    question: 'Is breakfast included?',
    answer:
      'Yes. Breakfast is included in every rate and is served from 7:00 until 11:00, in the dining room or in your room.',
  },
  {
    question: 'Can I request an accessible room?',
    answer:
      'Please tell the front desk when you book. The team will confirm which rooms suit your needs before your stay.',
  },
];

export default function ExperienceFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="section" id="experience" aria-labelledby="experience-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">The experience</p>
              <h2 className="section__heading" id="experience-title">
                Everything here has a reason
              </h2>
            </div>
            <p className="section-head__note">
              No spa menu of things we cannot deliver. Just the parts of a hotel stay that actually
              matter.
            </p>
          </div>

          <ul className="experience-grid">
            {EXPERIENCES.map((item, index) => (
              <li
                className={`experience-tile${item.span ? ` experience-tile--${item.span}` : ''}`}
                key={item.title}
                data-reveal
                style={{ '--stagger': index }}
              >
                <span className="experience-tile__icon" aria-hidden="true">
                  <item.icon />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section steps" aria-labelledby="steps-title">
        <div className="container">
          <p className="eyebrow text-center">How booking works</p>
          <h2 className="section__heading text-center" id="steps-title">
            Three steps, no account
          </h2>

          <ol className="steps__list">
            {STEPS.map((step, index) => (
              <li className="step" key={step.title} data-reveal style={{ '--stagger': index }}>
                <span className="step__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="step__icon" aria-hidden="true">
                  <step.icon />
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>

          <p className="steps__note">
            Guest booking is not part of this build yet. <Link to="/rooms">Browse the rooms</Link>{' '}
            to see the planned experience.
          </p>
        </div>
      </section>

      <section className="section faq" id="faq" aria-labelledby="faq-title">
        <div className="container faq__inner">
          <div className="faq__intro" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="section__heading" id="faq-title">
              Good to know before you arrive
            </h2>
            <p className="lead">
              If your question is not here, the front desk answers the telephone around the clock.
            </p>
          </div>

          <div className="faq__list">
            {FAQS.map((item, index) => {
              const open = openFaq === index;
              const buttonId = `faq-question-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div className="faq__item" key={item.question}>
                  <h3 className="faq__heading">
                    <button
                      type="button"
                      id={buttonId}
                      className="faq__button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      <span>{item.question}</span>
                      <IconChevronDown className="faq__chevron" />
                    </button>
                  </h3>
                  <div
                    className={`faq__panel${open ? ' is-open' : ''}`}
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                  >
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
