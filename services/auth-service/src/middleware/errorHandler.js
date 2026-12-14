// Central 404 and error handlers. Every error leaves the API in the same
// JSON shape: { error: { code, message } }. Stack traces stay on the server.
function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    },
  });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  // express.json() throws this when the request body is not valid JSON.
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Request body must be valid JSON',
      },
    });
  }

  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  const code = typeof error.code === 'string' ? error.code : 'INTERNAL_ERROR';
  const message = statusCode >= 500 ? 'Internal server error' : error.message;

  if (statusCode >= 500) {
    // Log for developers, but never send the stack trace to the client.
    console.error('[auth-service] Unexpected error:', error);
  }

  res.status(statusCode).json({
    error: {
      code,
      message,
    },
  });
}

module.exports = { notFoundHandler, errorHandler };
