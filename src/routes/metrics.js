const express = require('express');
const router = express.Router();
const { generateMetrics } = require('../utils/dataGenerator');

// GET /api/metrics — cluster overview
router.get('/', (req, res) => {
  const metrics = {
    success: true,
    timestamp: new Date().toISOString(),
    cluster: {
      name: 'prod-cluster-01',
      region: 'ap-south-1',
      status: 'healthy',
    },
    nodes: generateMetrics.nodes(),
    pods: generateMetrics.pods(),
    summary: {
      totalNodes: 4,
      healthyNodes: 4,
      totalPods: 18,
      runningPods: 16,
      pendingPods: 1,
      failedPods: 1,
      cpuUsagePercent: Math.floor(Math.random() * 30) + 40,
      memoryUsagePercent: Math.floor(Math.random() * 20) + 55,
    },
  };
  res.json(metrics);
});

// GET /api/metrics/cpu
router.get('/cpu', (req, res) => {
  const history = Array.from({ length: 10 }, (_, i) => ({
    time: new Date(Date.now() - (9 - i) * 60000).toISOString(),
    value: Math.floor(Math.random() * 40) + 30,
  }));
  res.json({ success: true, metric: 'cpu', unit: '%', history });
});

// GET /api/metrics/memory
router.get('/memory', (req, res) => {
  const history = Array.from({ length: 10 }, (_, i) => ({
    time: new Date(Date.now() - (9 - i) * 60000).toISOString(),
    value: Math.floor(Math.random() * 20) + 55,
  }));
  res.json({ success: true, metric: 'memory', unit: '%', history });
});

module.exports = router;
