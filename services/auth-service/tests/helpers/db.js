// Shared MongoDB lifecycle helpers for integration tests.
// Tests use an in-memory MongoDB so they never touch a real database.
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

// Pin the in-memory MongoDB version to the same major version as docker-compose.
// MongoDB 8.3 rejects the metadata sent by the current Mongoose driver on Windows.
const MONGODB_VERSION = '7.0.14';

async function connectTestDatabase() {
  mongoServer = await MongoMemoryServer.create({
    binary: { version: MONGODB_VERSION },
  });
  await mongoose.connect(mongoServer.getUri(), { dbName: 'auth-service-test' });
}

async function clearTestDatabase() {
  const collections = await mongoose.connection.db.collections();

  for (const collection of collections) {
    await collection.deleteMany({});
  }
}

async function disconnectTestDatabase() {
  await mongoose.disconnect();

  if (mongoServer) {
    await mongoServer.stop();
    mongoServer = null;
  }
}

module.exports = {
  connectTestDatabase,
  clearTestDatabase,
  disconnectTestDatabase,
};
