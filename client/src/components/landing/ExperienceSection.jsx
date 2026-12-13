// Around the hotel (#experience): three rounded photo tiles with hover zoom
// and subtle Sri Lankan tea-hill contour lines behind the section.
import { AROUND_HOTEL } from '../../content/siteContent';
import { ContourLines } from '../ornaments/Ornaments';
import Photo from '../Photo';
import SectionHeader from '../ui/SectionHeader';

export default function ExperienceSection() {
  return (
    <section className="section section--tinted" id="experience" aria-labelledby="experience-title">
      <ContourLines />
      <div className="container experience-wrap">
        <SectionHeader
          eyebrow="Around the hotel"
          titleId="experience-title"
          title={
            <>
              Unhurried days on the <em>coast</em>
            </>
          }
          subtitle="Simple mornings by the water, Sri Lankan breakfasts, and easy trips inland (placeholder copy)."
        />

        <div className="experience-tiles">
          {AROUND_HOTEL.map((tile, index) => (
            <article
              className="experience-tile"
              key={tile.photo}
              data-reveal="fade-scale"
              style={{ '--i': index }}
            >
              <div className="experience-tile__media">
                <Photo
                  name={tile.photo}
                  alt={tile.photoAlt}
                  ratio="3/2"
                  variant={tile.variant}
                  className="experience-tile__photo"
                  imgClassName="experience-tile__img"
                />
              </div>
              <div className="experience-tile__body">
                <h3>{tile.title}</h3>
                <p>{tile.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
