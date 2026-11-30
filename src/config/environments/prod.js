module.exports = {
  env: 'prod',
  port: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/booking_prod',
  logLevel: process.env.LOG_LEVEL || 'warn',
};
