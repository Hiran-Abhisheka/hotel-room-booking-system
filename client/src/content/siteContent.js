// Editable public-site copy that is repeated in more than one place.
// Keep prices, dates and contact details in config.js instead: this file is text.
// TODO(Day 4-9): replace the placeholder contact details and sample notes with
// values supplied by the hotel.

export const PRICE_NOTE = 'All prices are in US dollars (USD).';
export const TAX_NOTE = 'Taxes and service charge are shown at checkout (placeholder).';
export const TIMEZONE_NOTE = 'Dates and times are in Sri Lanka time (UTC+5:30).';

export const CHECK_TIMES = {
  checkIn: 'Check-in from 2:00 PM',
  checkOut: 'Check-out by 12:00 noon',
  note: 'Sri Lanka time (placeholders)',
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

// TODO(Day 4-9): replace with the real Reviews entity (GET /reviews).
export const GUEST_NOTES = [
  {
    quote: 'Sample note: a quiet room, a good breakfast and a short walk to the water.',
    name: 'Sample Guest',
    initials: 'SG',
  },
  {
    quote: 'Sample note: the front desk helped us plan a tea-country day trip.',
    name: 'Sample Guest',
    initials: 'SG',
  },
  {
    quote: 'Sample note: we would happily stay here again on our next visit.',
    name: 'Sample Guest',
    initials: 'SG',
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
    answer: 'English, Sinhala and Tamil.',
    languages: { si: 'සිංහල', ta: 'தமிழ்' },
  },
];
