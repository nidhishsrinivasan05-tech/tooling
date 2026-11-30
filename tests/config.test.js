const { loadConfig, VALID_ENVS } = require('../src/config/env');

describe('Dynamic environment configuration', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.PORT;
    delete process.env.MONGO_URI;
    delete process.env.LOG_LEVEL;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('supports staging, preprod, and prod environments', () => {
    expect(VALID_ENVS).toEqual(['staging', 'preprod', 'prod']);
  });

  it('loads staging config dynamically', () => {
    const config = loadConfig('staging');
    expect(config.env).toBe('staging');
    expect(config.port).toBe(3001);
    expect(config.mongoUri).toContain('booking_staging');
    expect(config.logLevel).toBe('debug');
  });

  it('loads preprod config dynamically', () => {
    const config = loadConfig('preprod');
    expect(config.env).toBe('preprod');
    expect(config.port).toBe(3002);
    expect(config.mongoUri).toContain('booking_preprod');
    expect(config.logLevel).toBe('info');
  });

  it('loads prod config dynamically', () => {
    const config = loadConfig('prod');
    expect(config.env).toBe('prod');
    expect(config.port).toBe(3000);
    expect(config.mongoUri).toContain('booking_prod');
    expect(config.logLevel).toBe('warn');
  });

  it('defaults to staging when NODE_ENV is unset', () => {
    delete process.env.NODE_ENV;
    const config = loadConfig();
    expect(config.env).toBe('staging');
  });

  it('throws on unsupported environment', () => {
    expect(() => loadConfig('qa')).toThrow('Invalid environment "qa"');
  });
});
