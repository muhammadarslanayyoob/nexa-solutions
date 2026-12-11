const NODE_ENVS = ['development', 'production', 'test'];

export function loadConfig(env = process.env) {
  const errors = [];

  const nodeEnv = env.NODE_ENV ?? 'development';
  if (!NODE_ENVS.includes(nodeEnv)) {
    errors.push(`NODE_ENV must be one of: ${NODE_ENVS.join(', ')} (got "${nodeEnv}")`);
  }

  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push(`PORT must be an integer between 1 and 65535 (got "${env.PORT}")`);
  }

  const databaseFile = env.DATABASE_FILE;
  if (!databaseFile) {
    errors.push('DATABASE_FILE is required');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid configuration:\n- ${errors.join('\n- ')}`);
  }

  return Object.freeze({
    nodeEnv,
    port,
    databaseFile,
    isProduction: nodeEnv === 'production',
  });
}

export const config = loadConfig();