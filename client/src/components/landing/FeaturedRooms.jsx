// Featured rooms scroll-snap carousel (native overflow-x, 1.1 cards on mobile,
// 2 on tablet, 3 on desktop). Keyboard focusable with smooth scrollBy arrows.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRICE_NOTE } from '../../content/siteContent';
import useReveal from '../../hooks/useReveal';
import { listRoomTypes } from '../../services/publicRooms';
import RoomCard from '../RoomCard';
import Alert from '../ui/Alert';
import Button from '../ui/Button';
import CarouselControls from '../ui/CarouselControls';
import SectionHeader from '../ui/SectionHeader';
import Skeleton from '../ui/Skeleton';
import './FeaturedRooms.css';

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const trackRef = useRef(null);

  // The cards mount only after listRoomTypes() resolves, so re-run the reveal
  // observer once the status changes. Without the dependency the slides stay at
  // opacity 0 and the section looks empty.
  useReveal(status);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const result = await listRoomTypes();
      setRooms(result);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateBounds();
  }, [rooms, updateBounds]);

  function slideBy(direction) {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(280, Math.round(track.clientWidth * 0.8));
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeader
          eyebrow="Our rooms"
          titleId="featured-title"
          title={
            <>
              Rooms made for <em>slow mornings</em>
            </>
          }
          subtitle="Six room styles across the garden, upper verandah, and ocean corner (sample rates)."
          actions={
            status === 'ready' ? (
              <CarouselControls
                onPrev={() => slideBy(-1)}
                onNext={() => slideBy(1)}
                canPrev={canPrev}
                canNext={canNext}
                prevLabel="Previous rooms"
                nextLabel="Next rooms"
              />
            ) : null
          }
        />

        {status === 'loading' ? (
          <div className="featured-rooms__track" aria-busy="true" aria-label="Loading rooms">
            {[0, 1, 2].map((index) => (
              <div className="featured-rooms__skeleton" key={index}>
                <Skeleton variant="block" />
                <Skeleton variant="heading" />
                <Skeleton variant="text" />
              </div>
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="featured-rooms__error">
            <Alert tone="error" title="Could not load rooms">
              Please check your connection and try again.
            </Alert>
            <Button variant="secondary" onClick={load}>
              Retry
            </Button>
          </div>
        ) : (
          <div
            ref={trackRef}
            className="featured-rooms__track"
            tabIndex={0}
            role="region"
            aria-label="Featured rooms carousel"
            onScroll={updateBounds}
          >
            {rooms.map((room, index) => (
              <div
                className="featured-rooms__slide"
                key={room.slug}
                data-reveal
                style={{ '--i': index % 3 }}
              >
                <RoomCard room={room} />
              </div>
            ))}
          </div>
        )}

        <div className="featured-rooms__footer">
          <p className="section__note">{PRICE_NOTE}</p>
          <Link className="ghost-link" to="/rooms">
            Compare all {rooms.length || 6} rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
