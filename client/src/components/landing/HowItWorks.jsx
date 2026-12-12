// How booking works (#how-booking-works): three numbered steps joined by a
// dashed SVG connector line that draws as the section enters the viewport.
import { Link } from 'react-router-dom';
import { BOOKING_STEPS } from '../../content/siteContent';
import SectionHeader from '../ui/SectionHeader';

export default function HowItWorks() {
  return (
    <section className="section" id="how-booking-works" aria-labelledby="steps-title">
      <div className="container">
        <SectionHeader
          eyebrow="How booking works"
          titleId="steps-title"
          title={
            <>
              Three simple steps, <em>no account needed</em>
            </>
          }
          subtitle="Just your name and email address when online reservations open."
        />

        <div className="steps-board">
          <svg
            className="steps-connector"
            viewBox="0 0 900 40"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="steps-connector-path"
              data-reveal
              d="M70 20 C 210 2, 270 38, 450 20 C 630 2, 690 38, 830 20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <ol className="steps-grid">
            {BOOKING_STEPS.map((step, index) => (
              <li className="step-card" key={step.number} data-reveal style={{ '--i': index }}>
                <span className="step-card__num" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="section__note">
          Live online reservations are planned for a later project milestone.{' '}
          <Link to="/rooms">Browse the rooms</Link> to preview the flow.
        </p>
      </div>
    </section>
  );
}
