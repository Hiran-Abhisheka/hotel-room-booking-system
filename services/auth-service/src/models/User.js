// Mongoose model for an application user.
// The password is stored only as a bcrypt hash and is hidden from queries by default.
const mongoose = require('mongoose');
const { ALL_ROLES, ROLES } = require('../constants/roles');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ALL_ROLES,
      default: ROLES.RECEPTIONIST,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    toJSON: {
      versionKey: false,
      // Hide internal fields and expose a simple "id" field to API clients.
      transform(document, returnedObject) {
        returnedObject.id = returnedObject._id.toString();
        delete returnedObject._id;
        delete returnedObject.passwordHash;
        return returnedObject;
      },
    },
  },
);

module.exports = mongoose.model('User', userSchema);
