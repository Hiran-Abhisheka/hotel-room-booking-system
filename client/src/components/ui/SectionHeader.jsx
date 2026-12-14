// Shared section title pattern: eyebrow pill, two-tone serif headline,
// one muted sentence, and optional right-aligned actions or carousel arrows.
import Eyebrow from './Eyebrow';
import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  titleId,
  actions,
  className = '',
}) {
  return (
    <div className={`section-header ${className}`.trim()} data-reveal>
      <div className="section-header__copy">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="section__heading" id={titleId}>
          {title}
        </h2>
        {subtitle ? <p className="section-header__subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="section-header__actions">{actions}</div> : null}
    </div>
  );
}
