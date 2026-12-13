// Public landing page composing hero, booking pill, about, featured rooms,
// around-the-hotel experiences, booking steps, sample guest notes, FAQ and CTA.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { GREETING, HERO_COPY } from '../../content/siteContent';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import Photo from '../../components/Photo';
import AboutSection from '../../components/landing/AboutSection';
import BookingPill from '../../components/landing/BookingPill';
import ExperienceSection from '../../components/landing/ExperienceSection';
import FaqContact from '../../components/landing/FaqContact';
import FeaturedRooms from '../../components/landing/FeaturedRooms';
import GuestNotes from '../../components/landing/GuestNotes';
import HowItWorks from '../../components/landing/HowItWorks';
import { ArrowAction } from '../../components/ui/Button';
import Eyebrow from '../../components/ui/Eyebrow';
import { IconSearch } from '../../components/ui/icons';
import './LandingPage.css';

export default function LandingPage() {
  useDocumentTitle(
    `${HOTEL_NAME} · Coastal hotel in Sri Lanka`,
    'A small boutique hotel on the Sri Lankan coast with quiet rooms, warm service, and direct booking.',
  );
  useReveal();

  const heroSentinelRef = useRef(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const sentinel = heroSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowMobileBar(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="landing-hero" aria-label="Introduction">
        <div className="hero-card">
          <div className="hero-card__media hero-animate-photo">
            <Photo
              name="hero"
              alt="Teak verandah and infinity pool facing the Indian Ocean at golden hour"
              ratio="16/9"
              priority
              variant="sunset-coast"
              sizes="100vw"
              className="hero-card__photo"
              imgClassName="hero-animate-zoom parallax-photo"
            />
          </div>
          <div className="hero-card__scrim" aria-hidden="true" />

          <div className="hero-card__content">
            <p className="eyebrow hero-card__eyebrow hero-animate-eyebrow">
              {GREETING.label} · <span lang="si">{GREETING.sinhala}</span>
            </p>
            <h1 className="hero-card__title">
              <span className="hero-animate-line" style={{ '--i': 0 }}>
                {HERO_COPY.lineOne}
              </span>
              <span className="hero-animate-line" style={{ '--i': 1 }}>
                {HERO_COPY.lineTwoPrefix}
                <em>{HERO_COPY.lineTwoAccent}</em>
              </span>
            </h1>
            <p className="lead hero-card__lead">{HERO_COPY.subtitle}</p>
            <div className="hero-card__actions">
              <ArrowAction as={Link} to="/rooms" variant="sand" size="md">
                Explore rooms
              </ArrowAction>
              <a className="ghost-link" href="#how-booking-works">
                How booking works
              </a>
            </div>
          </div>
        </div>

        <BookingPill />
        <div ref={heroSentinelRef} className="hero-sentinel" aria-hidden="true" />
      </section>

      <AboutSection />
      <FeaturedRooms />
      <ExperienceSection />
      <HowItWorks />
      <GuestNotes />
      <FaqContact />

      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card" data-reveal="fade-scale">
            <div className="cta-card__media" aria-hidden="true">
              <Photo
                name="cta"
                alt=""
                ratio="16/9"
                variant="sunset-coast"
                className="cta-card__photo"
              />
            </div>
            <div className="cta-card__scrim" aria-hidden="true" />

            <div className="cta-card__body">
              <div>
                <Eyebrow>Plan your stay</Eyebrow>
                <h2 id="cta-title">
                  Ready for calm coastal <em>mornings</em>?
                </h2>
                <p>
                  Compare our six room types in USD and check your preferred Sri Lanka dates.
                </p>
              </div>
              <ArrowAction as={Link} to="/rooms" variant="sand" size="lg">
                Browse rooms
              </ArrowAction>
            </div>
          </div>
        </div>
      </section>

      <div
        className={`mobile-book-bar${showMobileBar ? ' is-visible' : ''}`}
        aria-hidden={!showMobileBar}
      >
        <span className="mobile-book-bar__text">Plan your stay</span>
        <a
          className="btn btn--primary btn--sm"
          href="#booking-search"
          tabIndex={showMobileBar ? 0 : -1}
        >
          <IconSearch /> Check availability
        </a>
      </div>
    </>
  );
}
