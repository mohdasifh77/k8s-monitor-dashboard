const express = require('express');
const router = express.Router();

const SERVICES = [
  { id: 1, name: 'auth-service',     namespace: 'default',  replicas: 3, ready: 3, image: 'auth-service:v2.1.0',    status: 'Running',  port: 8001 },
  { id: 2, name: 'payment-service',  namespace: 'default',  replicas: 2, ready: 2, image: 'payment-service:v1.4.2', status: 'Running',  port: 8002 },
  { id: 3, name: 'notification-svc', namespace: 'default',  replicas: 2, ready: 1, image: 'notify-service:v1.0.9',  status: 'Degraded', port: 8003 },
  { id: 4, name: 'api-gateway',      namespace: 'ingress',  replicas: 3, ready: 3, image: 'api-gateway:v3.0.1',     status: 'Running',  port: 80   },
  { id: 5, name: 'user-service',     namespace: 'default',  replicas: 2, ready: 2, image: 'user-service:v1.2.0',    status: 'Running',  port: 8005 },
  { id: 6, name: 'analytics-worker', namespace: 'workers',  replicas: 1, ready: 0, image: 'analytics:v0.9.1',       status: 'Failed',   port: 8006 },
];

// GET /api/services
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: SERVICES.length,
    data: SERVICES,
  });
});

// GET /api/services/:id
router.get('/:id', (req, res) => {
  const service = SERVICES.find(s => s.id === parseInt(req.params.id));
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }
  res.json({ success: true, data: service });
});

// PATCH /api/services/:id/scale
router.patch('/:id/scale', (req, res) => {
  const { replicas } = req.body;
  if (!replicas || replicas < 1 || replicas > 10) {
    return res.status(400).json({ success: false, message: 'replicas must be between 1 and 10' });
  }
  const service = SERVICES.find(s => s.id === parseInt(req.params.id));
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }
  service.replicas = replicas;
  res.json({ success: true, message: `Scaled ${service.name} to ${replicas} replicas`, data: service });
});

module.exports = router;
