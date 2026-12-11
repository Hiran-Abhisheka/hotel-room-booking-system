// The ONLY module that reads Vite environment variables.
// Everything else imports these values, which keeps configuration in one place.
const env = import.meta.env || {};

export const HOTEL_NAME = env.VITE_HOTEL_NAME || 'The Meridian Hotel';
export const CURRENCY = env.VITE_CURRENCY || 'USD';
export const AUTH_URL = env.VITE_AUTH_URL || 'http://localhost:4001';
export const API_URL = env.VITE_API_URL || 'http://localhost:4002';
export const REALTIME_URL = env.VITE_REALTIME_URL || 'http://localhost:4003';
