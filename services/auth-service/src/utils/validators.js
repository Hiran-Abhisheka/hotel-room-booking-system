// Hand-written input validation. Each function returns a list of error messages.
// This avoids adding a validation package, as required by the project brief.
function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateLoginInput(input) {
  const data = input || {};
  const errors = [];

  if (!isNonEmptyString(data.email)) {
    errors.push('email is required');
  }

  if (typeof data.password !== 'string' || data.password.length === 0) {
    errors.push('password is required');
  }

  return errors;
}

module.exports = {
  validateLoginInput,
};
