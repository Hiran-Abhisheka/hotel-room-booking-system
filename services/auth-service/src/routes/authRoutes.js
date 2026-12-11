// Routes for the auth service. The base path is mounted as /auth in app.js.
const express = require('express');
const { createStaff, login, getMe, getAdminOnly } = require('../controllers/authController');
const { ROLES } = require('../constants/roles');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.post('/login', login);
router.post('/staff', authenticate, authorize(ROLES.ADMIN), createStaff);
router.get('/me', authenticate, getMe);
// TEMPORARY: used to test role checks, remove or move later
router.get('/admin-only', authenticate, authorize('admin'), getAdminOnly);

module.exports = router;
