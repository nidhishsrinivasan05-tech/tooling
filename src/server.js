const { loadConfig } = require('./config/env');
const { connectDatabase } = require('./config/database');
const { createApp } = require('./app');

async function startServer() {
  const config = loadConfig();
  await connectDatabase(config.mongoUri);

  const app = createApp(config);
  return app.listen(config.port, () => {
    console.log(
      `Server running in "${config.env}" mode on port ${config.port}`
    );
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });
}

module.exports = { startServer };
