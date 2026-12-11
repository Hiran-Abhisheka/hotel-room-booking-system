// Validates that a route parameter looks like a MongoDB ObjectId.
// Checking the shape first avoids Mongoose CastError noise in the logs.
const OBJECT_ID_PATTERN = /^[a-f0-9]{24}$/i;

function isValidObjectId(value) {
  return typeof value === 'string' && OBJECT_ID_PATTERN.test(value);
}

module.exports = { isValidObjectId };
