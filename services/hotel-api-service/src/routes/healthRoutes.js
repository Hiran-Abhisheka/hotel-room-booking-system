const express = require('express');
const { getHealth } = require('../controllers/healthController');

const router = express.Router();

// GET /health -> simple status check for Docker and humans.
router.get('/', getHealth);

module.exports = router;
