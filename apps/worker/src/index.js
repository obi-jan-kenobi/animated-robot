'use strict';

const { createLogger, requireEnv } = require('@animated-robot/shared');

const log = createLogger('worker');
const POLL_INTERVAL_MS = Number(requireEnv('POLL_INTERVAL_MS', '5000'));

let running = true;

async function processJob() {
  // Placeholder: replace with real queue/broker integration (e.g. BullMQ, SQS, RabbitMQ).
  log.info('Polling for jobs…');
}

async function run() {
  log.info('Worker started', { pollIntervalMs: POLL_INTERVAL_MS });

  while (running) {
    try {
      await processJob();
    } catch (err) {
      log.error('Error processing job', { error: err.message });
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }

  log.info('Worker stopped');
}

// Allow graceful shutdown
process.on('SIGTERM', () => { running = false; });
process.on('SIGINT', () => { running = false; });

if (require.main === module) {
  run().catch((err) => {
    log.error('Fatal error', { error: err.message });
    process.exit(1);
  });
}

module.exports = { run, processJob };
