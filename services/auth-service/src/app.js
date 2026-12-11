const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Read the allowed frontend origin from the environment.
// This keeps CORS simple and easy to change for Docker/local use.
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: clientOrigin,
  }),
);

// Built-in middleware that lets Express read JSON request bodies.
app.use(express.json());

// All health-check routes live under /health.
app.use('/health', healthRoutes);

// Authentication routes live under /auth.
app.use('/auth', authRoutes);

// Admin-only staff account management lives under /users.
app.use('/users', userRoutes);

// Any unmatched route is a 404 in the standard error shape.
app.use(notFoundHandler);

// The error handler must be registered last.
app.use(errorHandler);

module.exports = app;
