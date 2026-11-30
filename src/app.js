const express = require('express');
const bookingRoutes = require('./routes/booking.routes');

function createApp(config) {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      environment: config.env,
    });
  });

  app.use('/api/bookings', bookingRoutes);

  app.use((err, _req, res, _next) => {
    const status = err.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ error: err.message });
  });

  return app;
}

module.exports = { createApp };
