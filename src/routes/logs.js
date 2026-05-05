const express = require('express');
const router = express.Router();
const { generateMetrics } = require('../utils/dataGenerator');

// GET /api/logs
router.get('/', (req, res) => {
  const { limit = 20, level } = req.query;
  let logs = generateMetrics.logs(parseInt(limit));
  if (level) {
    logs = logs.filter(l => l.level === level.toUpperCase());
  }
  res.json({ success: true, count: logs.length, logs });
});

// GET /api/logs/stream — simulates log tailing
router.get('/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    const log = generateMetrics.singleLog();
    res.write(`data: ${JSON.stringify(log)}\n\n`);
  }, 2000);

  req.on('close', () => clearInterval(interval));
});

module.exports = router;
