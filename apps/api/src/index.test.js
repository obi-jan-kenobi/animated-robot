'use strict';

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');

// Prevent the server from binding during tests
process.env.PORT = '0';

const server = require('./index.js');

before(() => new Promise((resolve) => server.listen(0, resolve)));
after(() => new Promise((resolve) => server.close(resolve)));

function request(path) {
  return new Promise((resolve, reject) => {
    const { port } = server.address();
    const http = require('node:http');
    http.get(`http://127.0.0.1:${port}${path}`, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
    }).on('error', reject);
  });
}

describe('GET /healthz', () => {
  it('returns 200 with status ok', async () => {
    const { status, body } = await request('/healthz');
    assert.equal(status, 200);
    assert.equal(body.status, 'ok');
  });
});

describe('GET /', () => {
  it('returns 200 with service name', async () => {
    const { status, body } = await request('/');
    assert.equal(status, 200);
    assert.equal(body.service, 'api');
  });
});

describe('GET /unknown', () => {
  it('returns 404', async () => {
    const { status } = await request('/unknown');
    assert.equal(status, 404);
  });
});
