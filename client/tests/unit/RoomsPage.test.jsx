// Regression coverage for the rooms listing. The page previously called the
// date formatter with an empty string on a direct /rooms visit, which threw and
// unmounted the whole app.
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import RoomsPage from '../../src/pages/public/RoomsPage';

function renderRooms(entry = '/rooms') {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/rooms" element={<RoomsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('RoomsPage', () => {
  it('renders without dates instead of crashing', async () => {
    renderRooms();

    expect(
      screen.getByRole('heading', { name: /choose a room to come back to/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/every room includes breakfast/i)).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Harbour Suite' })).toBeInTheDocument();
  });

  it('shows the dates and guest count from the URL', async () => {
    renderRooms('/rooms?checkIn=2026-12-13&checkOut=2026-12-15&guests=2');

    expect(screen.getByText(/13 Dec 2026 → 15 Dec 2026/)).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Harbour Suite' })).toBeInTheDocument();
  });
});
