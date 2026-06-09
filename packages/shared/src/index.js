'use strict';

/**
 * Returns a structured logger bound to the given service name.
 * @param {string} service
 */
function createLogger(service) {
  return {
    info(message, meta = {}) {
      console.log(JSON.stringify({ level: 'info', service, message, ...meta, time: new Date().toISOString() }));
    },
    warn(message, meta = {}) {
      console.warn(JSON.stringify({ level: 'warn', service, message, ...meta, time: new Date().toISOString() }));
    },
    error(message, meta = {}) {
      console.error(JSON.stringify({ level: 'error', service, message, ...meta, time: new Date().toISOString() }));
    },
  };
}

/**
 * Reads a required environment variable, throwing if it is absent.
 * @param {string} name
 * @param {string} [defaultValue]
 * @returns {string}
 */
function requireEnv(name, defaultValue) {
  const value = process.env[name] ?? defaultValue;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

module.exports = { createLogger, requireEnv };
