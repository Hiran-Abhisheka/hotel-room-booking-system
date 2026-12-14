// Skeleton placeholders: shimmering blocks while data loads. The "page"
// variant is a full-page loading state announced to assistive tech.
import './Skeleton.css';

export default function Skeleton({ variant = 'text', label, lines = 3 }) {
  if (variant === 'page') {
    return (
      <div className="skeleton-page" aria-busy="true" aria-label={label || 'Loading page'}>
        <div className="skeleton skeleton--heading" />
        <div className="skeleton skeleton--text" />
        <div className="skeleton skeleton--text" />
        <div className="skeleton skeleton--block" />
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className="skeleton-table" aria-busy="true" aria-label={label || 'Loading rows'}>
        {Array.from({ length: lines }).map((_, index) => (
          <div className="skeleton skeleton--row" key={index} />
        ))}
      </div>
    );
  }

  return <div className={`skeleton skeleton--${variant}`} aria-hidden="true" />;
}
