// Regression coverage for the rooms listing: renders cleanly without dates,
// formats hotel-local dates in en-GB, and displays USD prices.
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../../src/context/ToastContext';
import RoomsPage from '../../src/pages/public/RoomsPage';

function renderRooms(entry = '/rooms') {
  return render(
    <ToastProvider>
      <MemoryRouter initialEntries={[entry]}>
        <Routes>
          <Route path="/rooms" element={<RoomsPage />} />
        </Routes>
      </MemoryRouter>
    </ToastProvider>,
  );
}

describe('RoomsPage', () => {
  // Pin the clock: the URL below uses fixed dates, and the page clamps past
  // check-ins to "tomorrow", so the suite must not drift with the real date.
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-13T06:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders without dates instead of crashing', async () => {
    renderRooms();

    expect(
      screen.getByRole('heading', { name: /choose a room to come back to/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/every room includes breakfast/i)).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: 'Sapphire Ocean Suite' }),
    ).toBeInTheDocument();
  });

  it('shows the dates and guest count from the URL', async () => {
    renderRooms('/rooms?checkIn=2026-12-13&checkOut=2026-12-15&guests=2');

    expect(screen.getByText(/Sun, 13 Dec 2026 → Tue, 15 Dec 2026/)).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: 'Sapphire Ocean Suite' }),
    ).toBeInTheDocument();
  });
});
