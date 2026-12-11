// Hand-written input validation. Each function returns a list of error messages.
// This avoids adding a validation package, as required by the project brief.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX_LENGTH = 100;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 72;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateName(name) {
  if (!isNonEmptyString(name)) {
    return ['name is required'];
  }

  if (name.trim().length > NAME_MAX_LENGTH) {
    return [`name must be at most ${NAME_MAX_LENGTH} characters`];
  }

  return [];
}

function validateEmail(email) {
  if (!isNonEmptyString(email)) {
    return ['email is required'];
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return ['email must be a valid email address'];
  }

  return [];
}

function validatePassword(password) {
  if (typeof password !== 'string' || password.length === 0) {
    return ['password is required'];
  }

  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    return [
      `password must be between ${PASSWORD_MIN_LENGTH} and ${PASSWORD_MAX_LENGTH} characters`,
    ];
  }

  return [];
}

function validateRegisterInput(input) {
  const data = input || {};

  return [
    ...validateName(data.name),
    ...validateEmail(data.email),
    ...validatePassword(data.password),
  ];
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
  validateRegisterInput,
  validateLoginInput,
};
