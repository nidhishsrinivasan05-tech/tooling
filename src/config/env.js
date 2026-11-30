const path = require('path');
const dotenv = require('dotenv');

const VALID_ENVS = ['staging', 'preprod', 'prod'];

/**
 * Dynamically loads environment-specific .env file and config module
 * based on NODE_ENV (defaults to 'staging').
 * @param {string} [targetEnv]
 */
function loadConfig(targetEnv) {
  const env = (targetEnv || process.env.NODE_ENV || 'staging').toLowerCase();

  if (!VALID_ENVS.includes(env)) {
    throw new Error(
      `Invalid environment "${env}". Expected one of: ${VALID_ENVS.join(', ')}`
    );
  }

  const envFilePath = path.resolve(process.cwd(), `.env.${env}`);
  dotenv.config({ path: envFilePath, override: true, quiet: true });

  const configPath = path.resolve(__dirname, 'environments', `${env}.js`);
  delete require.cache[require.resolve(configPath)];
  return require(configPath);
}

module.exports = { loadConfig, VALID_ENVS };
