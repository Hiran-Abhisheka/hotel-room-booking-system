// About section ("More than just a stay"): organic asymmetric photo on the left,
// story + Learn more action, vertical divider, and three feature rows.
import { ABOUT_COPY } from '../../content/siteContent';
import Photo from '../Photo';
import { ArrowAction } from '../ui/Button';
import Eyebrow from '../ui/Eyebrow';
import { IconCheck, IconSpa, IconUsers } from '../ui/icons';

const FEATURE_ICONS = [IconCheck, IconUsers, IconSpa];

export default function AboutSection() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-media" data-reveal="mask-wipe">
          <Photo
            name="about"
            alt="Hotel lounge with arched windows, teak beams and rattan seating"
            ratio="4/3"
            variant="tea-hills"
            className="about-photo"
            imgClassName="parallax-photo"
          />
        </div>

        <div className="about-content" data-reveal style={{ '--i': 1 }}>
          <Eyebrow>{ABOUT_COPY.eyebrow}</Eyebrow>
          <h2 className="section__heading" id="about-title">
            {ABOUT_COPY.titlePrefix}
            <em>{ABOUT_COPY.titleAccent}</em>
          </h2>
          <p className="lead">{ABOUT_COPY.body}</p>
          <div className="about-content__cta">
            <ArrowAction as="a" href="#experience">
              Learn more
            </ArrowAction>
          </div>
        </div>

        <div className="about-divider" aria-hidden="true" />

        <ul className="about-features">
          {ABOUT_COPY.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] || IconCheck;
            return (
              <li
                className="about-feature"
                key={feature.title}
                data-reveal
                style={{ '--i': index + 1 }}
              >
                <span className="about-feature__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
