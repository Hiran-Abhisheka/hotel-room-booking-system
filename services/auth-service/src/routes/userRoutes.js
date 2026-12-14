// Routes for the admin-only Users CRUD. Mounted at /users in app.js.
const express = require('express');
const { createStaff } = require('../controllers/authController');
const { listUsers, getUser, updateUser, deleteUser } = require('../controllers/usersController');
const { ROLES } = require('../constants/roles');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Every /users route requires a valid token for an admin.
router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/', listUsers);
router.post('/', createStaff);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
