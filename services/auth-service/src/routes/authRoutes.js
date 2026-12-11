// Routes for the auth service. The base path is mounted as /auth in app.js.
const express = require('express');
const {
  createStaff,
  login,
  getMe,
  getAdminOnly,
  getStaffOnly,
} = require('../controllers/authController');
const { ROLES } = require('../constants/roles');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.post('/login', login);
router.post('/staff', authenticate, authorize(ROLES.ADMIN), createStaff);
router.get('/me', authenticate, getMe);
// TEMPORARY: used to test role checks, remove or move later
router.get('/admin-only', authenticate, authorize(ROLES.ADMIN), getAdminOnly);
// TEMPORARY: used to test role checks, remove or move later
router.get('/staff-only', authenticate, authorize(ROLES.RECEPTIONIST, ROLES.ADMIN), getStaffOnly);

module.exports = router;
