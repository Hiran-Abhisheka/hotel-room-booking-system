// Card: a surface container with an optional title and footer.
import './Card.css';

export default function Card({ title, eyebrow, footer, className = '', children }) {
  return (
    <section className={`card ${className}`.trim()}>
      {eyebrow || title ? (
        <header className="card__header">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h2 className="card__title">{title}</h2> : null}
        </header>
      ) : null}
      <div className="card__body">{children}</div>
      {footer ? <footer className="card__footer">{footer}</footer> : null}
    </section>
  );
}
