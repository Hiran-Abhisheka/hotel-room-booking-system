// Local-only responsive <picture> component with aspect-ratio reservation and
// automatic SVG fallback when local .webp images have not been added yet.
import { useState } from 'react';
import ArtFallback from './ArtFallback';
import './Photo.css';

export default function Photo({
  name,
  alt,
  ratio = '4/3',
  priority = false,
  variant = 'room',
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`photo ${className}`.trim()} style={{ '--photo-ratio': ratio }}>
      {failed || !name ? (
        <ArtFallback variant={variant} className={imgClassName} />
      ) : (
        <picture>
          <source
            type="image/webp"
            srcSet={`/images/${name}-800.webp 800w, /images/${name}.webp 1200w`}
            sizes={sizes}
          />
          <img
            className={`photo__img ${imgClassName}`.trim()}
            src={`/images/${name}.webp`}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
            onError={() => setFailed(true)}
          />
        </picture>
      )}
    </span>
  );
}
