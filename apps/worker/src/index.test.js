'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

describe('worker', () => {
  it('exports run and processJob functions', () => {
    const worker = require('./index.js');
    assert.equal(typeof worker.run, 'function');
    assert.equal(typeof worker.processJob, 'function');
  });

  it('processJob resolves without error', async () => {
    const { processJob } = require('./index.js');
    await assert.doesNotReject(() => processJob());
  });
});
