// The ONLY module that reads Vite environment variables.
// Everything else imports these values, which keeps configuration in one place.
const env = import.meta.env || {};

export const HOTEL_NAME = env.VITE_HOTEL_NAME || 'Serendib Bay';
export const CURRENCY = env.VITE_CURRENCY || 'USD';
export const CURRENCY_LOCALE = env.VITE_CURRENCY_LOCALE || 'en-US';
export const HOTEL_TIMEZONE = env.VITE_HOTEL_TIMEZONE || 'Asia/Colombo';
export const PHONE = env.VITE_PHONE || '';
export const WHATSAPP_NUMBER = env.VITE_WHATSAPP_NUMBER || '';
export const AUTH_URL = env.VITE_AUTH_URL || 'http://localhost:4001';
export const API_URL = env.VITE_API_URL || 'http://localhost:4002';
export const REALTIME_URL = env.VITE_REALTIME_URL || 'http://localhost:4003';
