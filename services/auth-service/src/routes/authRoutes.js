// Routes for the auth service. The base path is mounted as /auth in app.js.
const express = require('express');
const { register, login, getMe, getAdminOnly } = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);
// TEMPORARY: used to test role checks, remove or move later
router.get('/admin-only', authenticate, authorize('admin'), getAdminOnly);

module.exports = router;
