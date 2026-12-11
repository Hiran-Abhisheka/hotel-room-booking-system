// Auth endpoints. URLs come from config.js so Docker and local runs can differ.
import { AUTH_URL } from '../config.js';
import { request } from './apiClient';

export function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
    baseUrl: AUTH_URL,
  });
}

export function me(token) {
  return request('/auth/me', { token, baseUrl: AUTH_URL });
}
