// Left/right 44px circle arrow buttons for scroll-snap carousels.
import { IconArrowLeft, IconArrowRight } from './icons';
import './CarouselControls.css';

export default function CarouselControls({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  prevLabel = 'Previous items',
  nextLabel = 'Next items',
}) {
  return (
    <div className="carousel-controls">
      <button
        type="button"
        className="carousel-controls__btn"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={prevLabel}
      >
        <IconArrowLeft />
      </button>
      <button
        type="button"
        className="carousel-controls__btn"
        onClick={onNext}
        disabled={!canNext}
        aria-label={nextLabel}
      >
        <IconArrowRight />
      </button>
    </div>
  );
}
