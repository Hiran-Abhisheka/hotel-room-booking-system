// Small fetch wrapper for the JSON APIs. It turns the standard server error
// body into an ApiError and never logs tokens or passwords.
const DEFAULT_TIMEOUT_MS = 10000;

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

let unauthorizedHandler = null;
let unauthorizedNotified = false;

// AuthContext registers a logout handler here. Re-registering resets the flag.
export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
  unauthorizedNotified = false;
}

// Used by tests (and after a fresh login) to allow the handler to fire again.
export function resetUnauthorizedState() {
  unauthorizedNotified = false;
}

function buildHeaders(token, hasBody) {
  const headers = { Accept: 'application/json' };

  if (hasBody) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function readErrorBody(response) {
  try {
    const body = await response.json();

    if (body && body.error) {
      return body.error;
    }
  } catch {
    // Fall through to the generic message below.
  }

  return { code: 'HTTP_ERROR', message: `Request failed with status ${response.status}` };
}

export async function request(path, options = {}) {
  const {
    method = 'GET',
    body,
    token,
    baseUrl = '',
    timeout = DEFAULT_TIMEOUT_MS,
  } = options;

  // AbortController gives every request a hard 10 second limit.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  let response;

  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: buildHeaders(token, body !== undefined),
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (error) {
    const timedOut = error && error.name === 'AbortError';

    throw new ApiError(
      0,
      'NETWORK_ERROR',
      timedOut
        ? 'The request timed out. Please try again.'
        : 'We could not reach the server. Check your connection and try again.',
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const errorBody = await readErrorBody(response);

    // A 401 on an authenticated request means the session is no longer valid.
    if (response.status === 401 && token && !unauthorizedNotified) {
      unauthorizedNotified = true;

      if (unauthorizedHandler) {
        unauthorizedHandler();
      }
    }

    throw new ApiError(
      response.status,
      errorBody.code || 'HTTP_ERROR',
      errorBody.message || 'Request failed',
    );
  }

  // 204 No Content has no body to parse.
  if (response.status === 204) {
    return null;
  }

  return response.json().catch(() => null);
}
