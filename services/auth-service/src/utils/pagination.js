// Small helpers for the list endpoints: validate pagination and search query
// values before they are used in a MongoDB query.
const { ALL_ROLES } = require('../constants/roles');

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;
const SEARCH_MAX_LENGTH = 100;

// Escape every regex special character so user input is matched literally.
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Returns a positive integer, the fallback when the value is missing,
// or null when the value is not a positive integer string.
function parsePositiveInteger(raw, fallback) {
  if (raw === undefined) {
    return fallback;
  }

  if (typeof raw !== 'string' || !/^\d+$/.test(raw)) {
    return null;
  }

  const value = Number(raw);

  if (!Number.isInteger(value) || value < 1) {
    return null;
  }

  return value;
}

// Parses and validates the query string for GET /users.
// Every value must be a string because Express turns keys such as
// ?search[$ne]=x into objects, which must never reach MongoDB.
function parseListUsersQuery(query) {
  const raw = query || {};
  const errors = [];

  for (const value of Object.values(raw)) {
    if (typeof value !== 'string') {
      errors.push('query values must be plain strings');
      return { errors };
    }
  }

  const page = parsePositiveInteger(raw.page, DEFAULT_PAGE);
  if (page === null) {
    errors.push('page must be an integer of at least 1');
  }

  const limit = parsePositiveInteger(raw.limit, DEFAULT_LIMIT);
  if (limit === null || limit > MAX_LIMIT) {
    errors.push(`limit must be an integer between 1 and ${MAX_LIMIT}`);
  }

  let search = '';
  if (raw.search !== undefined) {
    search = raw.search.trim();
    if (search.length > SEARCH_MAX_LENGTH) {
      errors.push(`search must be at most ${SEARCH_MAX_LENGTH} characters`);
    }
  }

  let role = null;
  if (raw.role !== undefined) {
    if (!ALL_ROLES.includes(raw.role)) {
      errors.push(`role must be one of: ${ALL_ROLES.join(', ')}`);
    } else {
      role = raw.role;
    }
  }

  return { errors, page, limit, search, role };
}

module.exports = {
  escapeRegExp,
  parseListUsersQuery,
};
