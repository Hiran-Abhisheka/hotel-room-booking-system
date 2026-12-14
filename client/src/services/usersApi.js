// Users API used by the staff portal. This is the template other entities copy.
import { AUTH_URL } from '../config.js';
import { request } from './apiClient';

function buildQuery({ page, limit, search, role } = {}) {
  const params = new URLSearchParams();

  if (page !== undefined) params.set('page', String(page));
  if (limit !== undefined) params.set('limit', String(limit));
  if (search) params.set('search', search);
  if (role) params.set('role', role);

  const query = params.toString();
  return query ? `?${query}` : '';
}

export function listUsers(params = {}, token) {
  return request(`/users${buildQuery(params)}`, { token, baseUrl: AUTH_URL });
}

export function getUser(id, token) {
  return request(`/users/${id}`, { token, baseUrl: AUTH_URL });
}

export function createUser(data, token) {
  return request('/users', { method: 'POST', body: data, token, baseUrl: AUTH_URL });
}

export function updateUser(id, data, token) {
  return request(`/users/${id}`, { method: 'PUT', body: data, token, baseUrl: AUTH_URL });
}

export function removeUser(id, token) {
  return request(`/users/${id}`, { method: 'DELETE', token, baseUrl: AUTH_URL });
}
