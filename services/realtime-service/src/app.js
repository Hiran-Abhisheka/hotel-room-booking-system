const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');

const app = express();

const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: clientOrigin,
  }),
);

app.use(express.json());

// All health-check routes live under /health.
app.use('/health', healthRoutes);

module.exports = app;
