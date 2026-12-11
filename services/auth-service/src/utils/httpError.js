// Helper for errors that carry an HTTP status and a machine-readable code.
// The central error handler turns these into the standard API error shape.
function createHttpError(statusCode, code, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
}

module.exports = { createHttpError };
