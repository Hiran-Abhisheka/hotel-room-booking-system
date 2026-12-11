// Routes for the admin-only Users CRUD. Mounted at /users in app.js.
const express = require('express');
const { listUsers, getUser } = require('../controllers/usersController');
const { ROLES } = require('../constants/roles');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Every /users route requires a valid token for an admin.
router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/', listUsers);
router.get('/:id', getUser);

module.exports = router;
