// Shared MongoDB lifecycle helpers for integration tests.
// Tests use an in-memory MongoDB so they never touch a real database.
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

async function connectTestDatabase() {
  // Jest runs CommonJS in a VM sandbox. The MongoDB driver loads Node's "os"
  // module with a dynamic import(), so the npm test script adds
  // --experimental-vm-modules. Without it, MongoDB rejects the handshake.
  mongoServer = await MongoMemoryServer.create();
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
