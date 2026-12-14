// Sample room data for the public site. This is the ONLY place room
// information comes from, so swapping it for the API later touches one file.
// Prices are placeholders in US dollars per night.
const SAMPLE_ROOM_TYPES = [
  {
    slug: 'lagoon-garden-room',
    name: 'Lagoon Garden Room',
    tagline: 'Ground-floor calm beside the coastal garden',
    photo: 'room-1',
    photoAlt:
      'Garden room with a white-linen bed and a patio opening to tropical plants',
    description:
      'A calm ground-floor room opening onto the garden, with a wide window and a quiet corner to read.',
    pricePerNight: 65,
    capacity: 2,
    bedType: 'Queen bed',
    size: 28,
    amenities: ['Garden outlook', 'Queen bed', 'Rain shower', 'Work desk'],
  },
  {
    slug: 'verandah-twin',
    name: 'Verandah Twin',
    tagline: 'Shaded verandah made for friends travelling together',
    photo: 'room-2',
    photoAlt: 'Twin room with two single beds and a private teak verandah',
    description:
      'Two single beds and a shaded verandah, a practical choice for friends travelling together.',
    pricePerNight: 75,
    capacity: 2,
    bedType: 'Two single beds',
    size: 32,
    amenities: ['Private verandah', 'Two single beds', 'Rain shower', 'Reading chairs'],
  },
  {
    slug: 'cinnamon-deluxe',
    name: 'Cinnamon Deluxe',
    tagline: 'Warm timber shutters and a quiet sitting corner',
    photo: 'room-3',
    photoAlt:
      'Deluxe bedroom with a teak headboard and a cinnamon-coloured throw',
    description:
      'Warm timber, soft linen and a small sitting area, with the garden just beyond the shutters.',
    pricePerNight: 90,
    capacity: 2,
    bedType: 'King bed',
    size: 36,
    amenities: ['Garden view', 'King bed', 'Soaking tub', 'Coffee tray'],
  },
  {
    slug: 'monsoon-loft',
    name: 'Monsoon Loft',
    tagline: 'Top-floor light with a wide cushioned window seat',
    photo: 'room-4',
    photoAlt:
      'Loft room with timber beams, a mezzanine reading nook and a green forest view',
    description:
      'A top-floor loft with a low lounge, a wide window seat and a view over the rooftops.',
    pricePerNight: 105,
    capacity: 2,
    bedType: 'King bed',
    size: 42,
    amenities: ['Rooftop view', 'King bed', 'Window seat', 'Blackout blinds'],
  },
  {
    slug: 'tea-estate-family-room',
    name: 'Tea Estate Family Room',
    tagline: 'Connected sleeping rooms for families or longer stays',
    photo: 'room-5',
    photoAlt: 'Family room with a double bed, a daybed and a view of tea hills',
    description:
      'Two connected sleeping areas and a shared living space, made for families or a longer stay.',
    pricePerNight: 125,
    capacity: 4,
    bedType: 'One king, two singles',
    size: 55,
    amenities: ['Two sleeping areas', 'Family bathroom', 'Kitchenette', 'Board games'],
  },
  {
    slug: 'sapphire-ocean-suite',
    name: 'Sapphire Ocean Suite',
    tagline: 'Corner suite with wide windows facing the bay',
    photo: 'room-6',
    photoAlt:
      'Ocean suite with a king bed, a stone bathtub and a balcony facing the sea',
    description:
      'A corner suite with a separate sitting room and wide windows towards the water.',
    pricePerNight: 160,
    capacity: 3,
    bedType: 'King bed',
    size: 64,
    amenities: ['Ocean outlook', 'King bed', 'Sitting room', 'Espresso bar', 'Soaking tub'],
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
