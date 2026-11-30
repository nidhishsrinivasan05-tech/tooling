module.exports = {
  env: 'preprod',
  port: Number(process.env.PORT) || 3002,
  mongoUri:
    process.env.MONGO_URI || 'mongodb://localhost:27017/booking_preprod',
  logLevel: process.env.LOG_LEVEL || 'info',
};
