'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createLogger, requireEnv } = require('./index.js');

describe('createLogger', () => {
  it('returns an object with info, warn, and error methods', () => {
    const log = createLogger('test-service');
    assert.equal(typeof log.info, 'function');
    assert.equal(typeof log.warn, 'function');
    assert.equal(typeof log.error, 'function');
  });
});

describe('requireEnv', () => {
  it('returns the environment variable value when set', () => {
    process.env.TEST_VAR = 'hello';
    assert.equal(requireEnv('TEST_VAR'), 'hello');
    delete process.env.TEST_VAR;
  });

  it('returns the default value when the variable is absent', () => {
    assert.equal(requireEnv('MISSING_VAR', 'default'), 'default');
  });

  it('throws when the variable is absent and no default is provided', () => {
    assert.throws(() => requireEnv('TOTALLY_MISSING_VAR'), /Missing required environment variable/);
  });
});
