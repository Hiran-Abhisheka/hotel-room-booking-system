require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');
const { getJwtSecret } = require('./utils/token');

const port = process.env.PORT || 4001;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/hotel_booking';

// Refuse to start without a JWT secret. Tokens would be impossible to sign safely.
try {
  getJwtSecret();
} catch (error) {
  console.error(`[auth-service] ${error.message}`);
  process.exit(1);
}

async function startServer() {
  try {
    // Connect to MongoDB before accepting requests.
    // The URI comes from docker-compose/.env so the same code works everywhere.
    await mongoose.connect(mongoUri);
    console.log('[auth-service] Connected to MongoDB');
  } catch (error) {
    // We still start the server so /health can report the DB is disconnected.
    console.error('[auth-service] MongoDB connection failed:', error.message);
  }

  app.listen(port, () => {
    console.log(`[auth-service] Listening on port ${port}`);
  });
}

startServer();
