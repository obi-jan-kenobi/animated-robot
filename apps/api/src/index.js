'use strict';

const http = require('node:http');
const { createLogger, requireEnv } = require('@animated-robot/shared');

const log = createLogger('api');
const PORT = requireEnv('PORT', '3000');
const HOST = requireEnv('HOST', '0.0.0.0');

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ service: 'api', version: process.env.APP_VERSION ?? 'dev' }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(Number(PORT), HOST, () => {
  log.info('API server started', { port: PORT, host: HOST });
});

module.exports = server;
