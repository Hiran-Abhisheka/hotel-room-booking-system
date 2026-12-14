// Unit tests for the fetch wrapper: headers, errors, 204, timeout and 401 hook.
import {
  ApiError,
  request,
  resetUnauthorizedState,
  setUnauthorizedHandler,
} from '../../src/services/apiClient';

beforeEach(() => {
  global.fetch = jest.fn();
  resetUnauthorizedState();
});

afterEach(() => {
  jest.restoreAllMocks();
});

function jsonResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

describe('request', () => {
  it('sends a GET request and returns parsed JSON', async () => {
    global.fetch.mockResolvedValue(jsonResponse(200, { status: 'ok' }));

    const data = await request('/health', { baseUrl: 'http://auth.test' });

    expect(data).toEqual({ status: 'ok' });
    expect(global.fetch).toHaveBeenCalledWith(
      'http://auth.test/health',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('attaches the bearer token only when one is given', async () => {
    global.fetch.mockResolvedValue(jsonResponse(200, {}));

    await request('/auth/me', { baseUrl: 'http://auth.test', token: 'abc123' });

    const [, options] = global.fetch.mock.calls[0];
    expect(options.headers.Authorization).toBe('Bearer abc123');
  });

  it('sends a JSON body and content type for POST', async () => {
    global.fetch.mockResolvedValue(jsonResponse(201, { user: { id: '1' } }));

    await request('/users', {
      baseUrl: 'http://auth.test',
      method: 'POST',
      body: { name: 'Ada' },
    });

    const [, options] = global.fetch.mock.calls[0];
    expect(options.body).toBe(JSON.stringify({ name: 'Ada' }));
    expect(options.headers['Content-Type']).toBe('application/json');
  });

  it('returns null for a 204 response', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 204 });

    const data = await request('/users/1', { method: 'DELETE', baseUrl: 'http://auth.test' });

    expect(data).toBeNull();
  });

  it('turns the standard error body into an ApiError', async () => {
    global.fetch.mockResolvedValue(
      jsonResponse(409, {
        error: { code: 'EMAIL_ALREADY_EXISTS', message: 'Already exists' },
      }),
    );

    await expect(request('/users', { baseUrl: 'http://auth.test' })).rejects.toMatchObject({
      status: 409,
      code: 'EMAIL_ALREADY_EXISTS',
      message: 'Already exists',
    });
  });

  it('uses a friendly NETWORK_ERROR when fetch fails', async () => {
    global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));

    const error = await request('/health', { baseUrl: 'http://auth.test' }).catch((err) => err);

    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(0);
    expect(error.code).toBe('NETWORK_ERROR');
    expect(error.message).toMatch(/could not reach/i);
  });

  it('reports a timeout as NETWORK_ERROR', async () => {
    const abortError = new Error('aborted');
    abortError.name = 'AbortError';
    global.fetch.mockRejectedValue(abortError);

    const error = await request('/health', { baseUrl: 'http://auth.test' }).catch((err) => err);

    expect(error.code).toBe('NETWORK_ERROR');
    expect(error.message).toMatch(/timed out/i);
  });

  it('calls the unauthorized handler once for authenticated 401 responses', async () => {
    global.fetch.mockResolvedValue(
      jsonResponse(401, { error: { code: 'UNAUTHORIZED', message: 'Nope' } }),
    );
    const handler = jest.fn();
    setUnauthorizedHandler(handler);

    await expect(
      request('/auth/me', { baseUrl: 'http://auth.test', token: 'expired' }),
    ).rejects.toBeInstanceOf(ApiError);
    await expect(
      request('/users', { baseUrl: 'http://auth.test', token: 'expired' }),
    ).rejects.toBeInstanceOf(ApiError);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('does not call the unauthorized handler for anonymous requests', async () => {
    global.fetch.mockResolvedValue(
      jsonResponse(401, { error: { code: 'UNAUTHORIZED', message: 'Nope' } }),
    );
    const handler = jest.fn();
    setUnauthorizedHandler(handler);

    await expect(request('/auth/me', { baseUrl: 'http://auth.test' })).rejects.toBeInstanceOf(
      ApiError,
    );

    expect(handler).not.toHaveBeenCalled();
  });
});
