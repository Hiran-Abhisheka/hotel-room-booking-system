require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 4002;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/hotel_booking';

async function startServer() {
  try {
    // Connect to MongoDB before accepting requests.
    await mongoose.connect(mongoUri);
    console.log('[hotel-api-service] Connected to MongoDB');
  } catch (error) {
    // We still start the server so /health can report the DB is disconnected.
    console.error('[hotel-api-service] MongoDB connection failed:', error.message);
  }

  app.listen(port, () => {
    console.log(`[hotel-api-service] Listening on port ${port}`);
  });
}

startServer();
