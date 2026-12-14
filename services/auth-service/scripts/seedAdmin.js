// CLI: create the first admin account. Safe to run repeatedly.
// Reads SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD and MONGO_URI.
require('dotenv').config();

const mongoose = require('mongoose');
const { ensureAdmin } = require('../src/seed/ensureAdmin');

const REQUIRED_VARIABLES = ['SEED_ADMIN_NAME', 'SEED_ADMIN_EMAIL', 'SEED_ADMIN_PASSWORD'];
const missingVariables = REQUIRED_VARIABLES.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
  console.error(
    `[seed-admin] Missing required environment variables: ${missingVariables.join(', ')}`,
  );
  process.exit(1);
}

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/hotel_booking';

async function main() {
  try {
    await mongoose.connect(mongoUri);

    const result = await ensureAdmin({
      name: process.env.SEED_ADMIN_NAME,
      email: process.env.SEED_ADMIN_EMAIL,
      password: process.env.SEED_ADMIN_PASSWORD,
    });

    console.log(
      result.created
        ? '[seed-admin] Seed complete.'
        : '[seed-admin] Nothing to do; existing admin left unchanged.',
    );
  } catch (error) {
    // Only the message is printed; passwords and hashes never reach the log.
    console.error(`[seed-admin] ${error.message}`);
    process.exitCode = 1;
  } finally {
    // Always close the connection so the process can exit cleanly.
    await mongoose.connection.close();
  }
}

main();
