// Featured rooms on the landing page. Loading, error and retry states are real
// because room data comes from the publicRooms service, not a static import.
import { useCallback, useEffect, useState } from 'react';
import { listRoomTypes } from '../../services/publicRooms';
import RoomCard from '../RoomCard';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = useCallback(async () => {
    setStatus('loading');

    try {
      const result = await listRoomTypes();
      setRooms(result.slice(0, 3));
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (status === 'loading') {
    return (
      <div className="room-grid" aria-busy="true" aria-label="Loading featured rooms">
        {[0, 1, 2].map((index) => (
          <div className="featured-room-skeleton" key={index}>
            <Skeleton variant="block" />
            <Skeleton variant="heading" />
            <Skeleton variant="text" />
            <Skeleton variant="text" />
          </div>
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="featured-rooms-error" role="alert">
        <p>We could not load the featured rooms just now.</p>
        <Button variant="secondary" onClick={load}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="room-grid">
      {rooms.map((room, index) => (
        <div key={room.slug} data-reveal style={{ '--stagger': index + 1 }}>
          <RoomCard room={room} />
        </div>
      ))}
    </div>
  );
}
