const express = require('express');
const path = require('path');
const metricsRouter = require('./routes/metrics');
const logsRouter = require('./routes/logs');
const servicesRouter = require('./routes/services');
const { requestLogger } = require('./middleware/logger');
const { rateLimiter } = require('./middleware/rateLimiter');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use(requestLogger);
app.use(rateLimiter);

// API Routes
app.use('/api/metrics', metricsRouter);
app.use('/api/logs', logsRouter);
app.use('/api/services', servicesRouter);

// Health & Readiness probes (Kubernetes standard)
app.get('/healthz', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION || '1.0.0',
  });
});

app.get('/readyz', (req, res) => {
  res.status(200).json({ status: 'ready' });
});

// Dashboard home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

module.exports = app;
