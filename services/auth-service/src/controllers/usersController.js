// Controller for the admin-only Users CRUD endpoints (U1-U7).
// It stays thin: query parsing lives in utils/pagination.js and id checks in
// utils/objectId.js, while creation is handled by the existing staff controller.
const User = require('../models/User');
const { createHttpError } = require('../utils/httpError');
const { isValidObjectId } = require('../utils/objectId');
const { escapeRegExp, parseListUsersQuery } = require('../utils/pagination');

function buildUserFilter({ search, role }) {
  const filter = {};

  if (role) {
    filter.role = role;
  }

  if (search) {
    // Escape first, then build the case-insensitive regex.
    const pattern = new RegExp(escapeRegExp(search), 'i');
    filter.$or = [{ name: pattern }, { email: pattern }];
  }

  return filter;
}

async function listUsers(req, res, next) {
  try {
    const { errors, page, limit, search, role } = parseListUsersQuery(req.query);

    if (errors.length > 0) {
      throw createHttpError(
        400,
        'VALIDATION_ERROR',
        `Validation failed: ${errors.join('; ')}`,
      );
    }

    const filter = buildUserFilter({ search, role });
    const skip = (page - 1) * limit;

    // Two queries: one for the total, one for the current page.
    const [total, users] = await Promise.all([
      User.countDocuments(filter),
      User.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
    ]);

    res.status(200).json({
      data: users.map((user) => user.toJSON()),
      page,
      limit,
      total,
      totalPages: total === 0 ? 0 : Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
}

async function getUser(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw createHttpError(400, 'VALIDATION_ERROR', 'Validation failed: id must be a valid id');
    }

    const user = await User.findById(id);

    if (!user) {
      throw createHttpError(404, 'NOT_FOUND', 'User not found');
    }

    res.status(200).json({ user: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

module.exports = { listUsers, getUser };
