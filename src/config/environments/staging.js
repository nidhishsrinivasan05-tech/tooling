module.exports = {
  env: 'staging',
  port: Number(process.env.PORT) || 3001,
  mongoUri:
    process.env.MONGO_URI || 'mongodb://localhost:27017/booking_staging',
  logLevel: process.env.LOG_LEVEL || 'debug',
};
