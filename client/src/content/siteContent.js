// Editable placeholder copy for the public site.
// Keep prices, dates, timezone, and contact env values in src/config.js.
// TODO(Day 4-9): replace all placeholder copy and sample guest notes with data
// supplied by the hotel.

export const PRICE_NOTE = 'All prices are in US dollars (USD).';
export const TAX_NOTE = 'Taxes and service charge are shown at checkout (placeholder).';
export const TIMEZONE_NOTE = 'Dates and times are in Sri Lanka time (UTC+5:30).';

export const CHECK_TIMES = {
  checkIn: 'Check-in from 2:00 PM',
  checkOut: 'Check-out by 12:00 noon',
  note: 'Sri Lanka time (placeholder)',
};

export const GREETING = {
  label: 'Ayubowan',
  sinhala: 'ආයුබෝවන්',
};

export const THANKS = {
  sinhala: 'ස්තූතියි',
  tamil: 'நன்றி',
};

export const CONTACT = {
  email: 'hello@example.com',
  address: '[Your road], [Your town], Sri Lanka',
};

export const HERO_COPY = {
  lineOne: 'Wake up to the sound',
  lineTwoPrefix: 'of the ',
  lineTwoAccent: 'ocean',
  subtitle:
    'A small boutique hotel on the Sri Lankan coast with sunlit rooms, unhurried mornings, and direct booking.',
};

export const ABOUT_COPY = {
  eyebrow: 'About the stay',
  titlePrefix: 'More than just a ',
  titleAccent: 'stay',
  body: 'Set back from the coastal road among coconut palms and shaded verandahs, our rooms are built for quiet rest after long journeys.',
  features: [
    {
      title: 'Book in a minute, no account needed',
      body: 'Choose your dates and room with just your name and email address.',
    },
    {
      title: 'Friendly front desk',
      body: 'Someone at reception to welcome late arrivals and help with local plans.',
    },
    {
      title: 'Local experiences',
      body: 'Morning tea walks, coastal swims, and fresh Sri Lankan breakfasts.',
    },
  ],
};

export const AROUND_HOTEL = [
  {
    photo: 'exp-tea',
    variant: 'tea-hills',
    photoAlt: 'Terraced tea plantation in the Sri Lankan hills at sunrise',
    title: 'Morning in the tea hills',
    caption: 'Day trips inland to misty hillsides and small family tea gardens (placeholder).',
  },
  {
    photo: 'exp-food',
    variant: 'food',
    photoAlt: 'Sri Lankan breakfast with egg hoppers, sambol and Ceylon tea',
    title: 'Sri Lankan breakfast',
    caption: 'Fresh fruit, warm hoppers, and coastal coffee served on the verandah (placeholder).',
  },
  {
    photo: 'exp-coast',
    variant: 'sunset-coast',
    photoAlt: 'Wooden fishing boat on a quiet beach at sunrise',
    title: 'Walks along the coast',
    caption: 'Quiet sandy bays and warm water a short stroll from the garden gate (placeholder).',
  },
];

export const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Pick your dates',
    body: 'Choose your check-in and check-out dates in Sri Lanka time and your guest count.',
  },
  {
    number: '02',
    title: 'Compare rooms',
    body: 'See the nightly rate in USD, room layout, and estimated total for your stay.',
  },
  {
    number: '03',
    title: 'Confirm in seconds',
    body: 'No account needed, just your name and email when online booking opens.',
  },
];

// TODO(Day 4-9): replace with real data from the Reviews entity (GET /reviews).
export const GUEST_NOTES = [
  {
    quote:
      'Sample note: a quiet room with shutters opening to the garden, a warm breakfast, and an easy walk to the beach.',
    name: 'Sample Guest',
    initials: 'SG',
    rating: 5,
  },
  {
    quote:
      'Sample note: reception helped us arrange a calm morning visit to the tea hills without any rush.',
    name: 'Sample Guest',
    initials: 'SG',
    rating: 5,
  },
  {
    quote:
      'Sample note: clean rooms, friendly staff, and straightforward check-in after a late flight.',
    name: 'Sample Guest',
    initials: 'SG',
    rating: 5,
  },
];

export const FAQS = [
  {
    question: 'Do I need an account to book?',
    answer: 'No, just your name and email.',
  },
  {
    question: 'What are the check-in and check-out times?',
    answer: `${CHECK_TIMES.checkIn}, ${CHECK_TIMES.checkOut.toLowerCase()} (${CHECK_TIMES.note}).`,
  },
  {
    question: 'What is the cancellation policy?',
    answer: 'To be confirmed by the hotel.',
  },
  {
    question: 'Can the hotel arrange airport transfers?',
    answer: 'To be confirmed by the hotel.',
  },
  {
    question: 'Which languages does the staff speak?',
    answer: 'English, සිංහල, தமிழ்',
    languages: { si: 'සිංහල', ta: 'தமிழ்' },
  },
];
