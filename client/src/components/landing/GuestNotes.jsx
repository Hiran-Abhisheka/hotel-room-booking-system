// Sample guest notes populated from siteContent.js. Every card carries a
// visible "Sample" tag so visitors never mistake placeholder text for reviews.
// TODO(Day 4-9): replace with real data from the Reviews entity (GET /reviews).
import { GUEST_NOTES } from '../../content/siteContent';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { IconStar } from '../ui/icons';

export default function GuestNotes() {
  return (
    <section className="section section--tinted" aria-labelledby="notes-title">
      <div className="container">
        <SectionHeader
          eyebrow="Guest notes"
          titleId="notes-title"
          title={
            <>
              Quiet notes from <em>sample stays</em>
            </>
          }
          subtitle="Illustrative placeholder cards until guest reviews are connected."
        />

        <div className="notes-grid">
          {GUEST_NOTES.map((note, index) => (
            <article
              className="note-card"
              key={`${note.name}-${index}`}
              data-reveal
              style={{ '--i': index }}
            >
              <div className="note-card__top">
                <span className="note-card__quote-mark" aria-hidden="true">
                  “
                </span>
                <Badge tone="sample">Sample</Badge>
              </div>

              <p className="note-card__text">{note.quote}</p>

              <footer className="note-card__footer">
                <div className="note-card__author">
                  <Avatar name={`${note.name} ${index + 1}`} initials={note.initials} size="sm" />
                  <strong>{note.name}</strong>
                </div>
                <div className="note-card__stars" aria-label={`${note.rating} out of 5 stars`}>
                  {Array.from({ length: note.rating }).map((_, starIndex) => (
                    <IconStar key={starIndex} />
                  ))}
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
