// Controller for the admin-only Users CRUD endpoints (U1-U7).
// It stays thin: query parsing lives in utils/pagination.js and id checks in
// utils/objectId.js, while creation is handled by the existing staff controller.
const User = require('../models/User');
const { ROLES } = require('../constants/roles');
const { createHttpError } = require('../utils/httpError');
const { isValidObjectId } = require('../utils/objectId');
const { escapeRegExp, parseListUsersQuery } = require('../utils/pagination');
const { hashPassword } = require('../utils/password');
const { validateUserUpdateInput } = require('../utils/validators');

function requireValidObjectId(id) {
  if (!isValidObjectId(id)) {
    throw createHttpError(400, 'VALIDATION_ERROR', 'Validation failed: id must be a valid id');
  }
}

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
    requireValidObjectId(id);

    const user = await User.findById(id);

    if (!user) {
      throw createHttpError(404, 'NOT_FOUND', 'User not found');
    }

    res.status(200).json({ user: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    requireValidObjectId(id);

    const { name, role, password } = req.body || {};
    const validationErrors = validateUserUpdateInput({ name, role, password });

    if (validationErrors.length > 0) {
      throw createHttpError(
        400,
        'VALIDATION_ERROR',
        `Validation failed: ${validationErrors.join('; ')}`,
      );
    }

    const user = await User.findById(id);

    if (!user) {
      throw createHttpError(404, 'NOT_FOUND', 'User not found');
    }

    // An admin may not change their own role. req.user comes from the token.
    if (role !== undefined && role !== user.role) {
      if (req.user.id === id) {
        throw createHttpError(409, 'CANNOT_CHANGE_OWN_ROLE', 'You cannot change your own role');
      }

      // The last remaining admin must stay an admin.
      if (user.role === ROLES.ADMIN) {
        const adminCount = await User.countDocuments({ role: ROLES.ADMIN });

        if (adminCount <= 1) {
          throw createHttpError(409, 'LAST_ADMIN', 'The last admin cannot be demoted');
        }
      }
    }

    // Only the three editable fields are copied. email stays immutable.
    if (name !== undefined) {
      user.name = name.trim();
    }

    if (role !== undefined) {
      user.role = role;
    }

    if (password !== undefined) {
      user.passwordHash = await hashPassword(password);
    }

    await user.save();

    res.status(200).json({ user: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    requireValidObjectId(id);

    // Compare the signed-in admin with the target before touching the database.
    if (req.user.id === id) {
      throw createHttpError(409, 'CANNOT_DELETE_SELF', 'You cannot delete your own account');
    }

    const user = await User.findById(id);

    if (!user) {
      throw createHttpError(404, 'NOT_FOUND', 'User not found');
    }

    if (user.role === ROLES.ADMIN) {
      const adminCount = await User.countDocuments({ role: ROLES.ADMIN });

      if (adminCount <= 1) {
        throw createHttpError(409, 'LAST_ADMIN', 'The last admin cannot be deleted');
      }
    }

    await User.deleteOne({ _id: id });

    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

module.exports = { listUsers, getUser, updateUser, deleteUser };
