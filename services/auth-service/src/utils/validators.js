// Hand-written input validation. Each function returns a list of error messages.
// This avoids adding a validation package, as required by the project brief.
const { ALL_ROLES } = require('../constants/roles');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX_LENGTH = 100;
const PASSWORD_MIN_BYTES = 8;
const PASSWORD_MAX_BYTES = 72;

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
  // Check the type first: Buffer.byteLength throws on objects and arrays.
  if (typeof password !== 'string' || password.length === 0) {
    return ['password is required'];
  }

  const passwordBytes = Buffer.byteLength(password, 'utf8');

  if (passwordBytes < PASSWORD_MIN_BYTES || passwordBytes > PASSWORD_MAX_BYTES) {
    return [`password must be between ${PASSWORD_MIN_BYTES} and ${PASSWORD_MAX_BYTES} bytes`];
  }

  return [];
}

function validateRole(role) {
  // An omitted role is fine and defaults to receptionist.
  if (role === undefined) {
    return [];
  }

  // Anything that is not one of the known role strings is rejected here,
  // so an object role can never reach MongoDB as a query operator.
  if (typeof role !== 'string' || !ALL_ROLES.includes(role)) {
    return [`role must be one of: ${ALL_ROLES.join(', ')}`];
  }

  return [];
}

function validateStaffInput(input) {
  const data = input || {};

  return [
    ...validateName(data.name),
    ...validateEmail(data.email),
    ...validatePassword(data.password),
    ...validateRole(data.role),
  ];
}

// Only these fields may be changed through PUT /users/:id.
const EDITABLE_USER_FIELDS = ['name', 'role', 'password'];

function validateUserUpdateInput(input) {
  const data = input || {};
  const providedFields = EDITABLE_USER_FIELDS.filter((field) => data[field] !== undefined);

  if (providedFields.length === 0) {
    return [`at least one of ${EDITABLE_USER_FIELDS.join(', ')} is required`];
  }

  const errors = [];

  if (data.name !== undefined) {
    errors.push(...validateName(data.name));
  }

  if (data.role !== undefined) {
    errors.push(...validateRole(data.role));
  }

  if (data.password !== undefined) {
    errors.push(...validatePassword(data.password));
  }

  return errors;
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
  validateStaffInput,
  validateUserUpdateInput,
  validateLoginInput,
};
