// Room data for the public site. This is the ONLY place room information comes
// from, so swapping the sample data for the API later touches one file.
const SAMPLE_ROOM_TYPES = [
  {
    slug: 'harbour-suite',
    name: 'Harbour Suite',
    description:
      'A calm corner suite with wide windows over the harbour and a separate sitting room.',
    pricePerNight: 420,
    capacity: 3,
    size: 62,
    amenities: ['Harbour view', 'Soaking tub', 'Espresso bar', 'King bed', 'Lounge area'],
  },
  {
    slug: 'garden-deluxe',
    name: 'Garden Deluxe',
    description:
      'Warm oak and linen with a private terrace opening onto the quiet courtyard garden.',
    pricePerNight: 260,
    capacity: 2,
    size: 38,
    amenities: ['Courtyard terrace', 'Rain shower', 'Queen bed', 'Reading chair'],
  },
  {
    slug: 'atrium-double',
    name: 'Atrium Double',
    description:
      'Two comfortable double beds, a generous desk and a walk-in shower near the atrium.',
    pricePerNight: 185,
    capacity: 2,
    size: 27,
    amenities: ['Two double beds', 'Work desk', 'Rain shower', 'Smart TV'],
  },
  {
    slug: 'skyline-studio',
    name: 'Skyline Studio',
    description:
      'A top-floor studio pairing a low lounge with a wide window seat over the old town.',
    pricePerNight: 310,
    capacity: 2,
    size: 45,
    amenities: ['City view', 'King bed', 'Window seat', 'Nespresso', 'Blackout blinds'],
  },
  {
    slug: 'family-loft',
    name: 'Family Loft',
    description:
      'Two connected sleeping areas under the eaves, with a shared living space for five.',
    pricePerNight: 380,
    capacity: 5,
    size: 70,
    amenities: ['Two sleeping areas', 'Family bathroom', 'Kitchenette', 'Board games'],
  },
  {
    slug: 'courtyard-single',
    name: 'Courtyard Single',
    description:
      'Compact and considered: a single bed, a proper desk and a window onto the herb courtyard.',
    pricePerNight: 145,
    capacity: 1,
    size: 20,
    amenities: ['Single bed', 'Work desk', 'Walk-in shower', 'Garden outlook'],
  },
];

// Simulates the network so loading, empty and error states are real.
// TODO(Day 4-9): replace with GET /room-types from hotel-api-service.
export function listRoomTypes() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(SAMPLE_ROOM_TYPES.map((room) => ({ ...room }))), 400);
  });
}

export function findRoomType(slug) {
  return SAMPLE_ROOM_TYPES.find((room) => room.slug === slug) || null;
}
