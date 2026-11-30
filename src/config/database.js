const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the dynamically loaded environment URI.
 * @param {string} mongoUri
 */
async function connectDatabase(mongoUri) {
  if (!mongoUri) {
    throw new Error('MONGO_URI is required to connect to MongoDB');
  }
  await mongoose.connect(mongoUri);
  return mongoose.connection;
}

async function disconnectDatabase() {
  await mongoose.disconnect();
}

module.exports = { connectDatabase, disconnectDatabase };
