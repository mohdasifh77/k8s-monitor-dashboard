const POD_NAMES = ['auth-pod', 'payment-pod', 'api-gateway', 'user-svc', 'worker-pod', 'notify-svc'];
const NAMESPACES = ['default', 'ingress', 'workers', 'monitoring'];
const STATUSES = ['Running', 'Running', 'Running', 'Pending', 'Failed'];
const LOG_LEVELS = ['INFO', 'INFO', 'INFO', 'WARN', 'ERROR'];
const LOG_MESSAGES = [
  'Pod scheduled on node-2',
  'Health check passed',
  'Request processed in 45ms',
  'Memory usage high: 85%',
  'Connection timeout to DB',
  'Deployment rolled out successfully',
  'Liveness probe failed — restarting container',
  'ConfigMap updated',
  'HPA scaled deployment to 4 replicas',
  'CrashLoopBackOff detected',
];

const generateMetrics = {
  nodes: () => [
    { name: 'node-1', status: 'Ready', cpu: `${Math.floor(Math.random()*30)+40}%`, memory: `${Math.floor(Math.random()*20)+50}%`, pods: 5 },
    { name: 'node-2', status: 'Ready', cpu: `${Math.floor(Math.random()*30)+35}%`, memory: `${Math.floor(Math.random()*20)+45}%`, pods: 6 },
    { name: 'node-3', status: 'Ready', cpu: `${Math.floor(Math.random()*30)+25}%`, memory: `${Math.floor(Math.random()*20)+40}%`, pods: 4 },
    { name: 'node-4', status: 'Ready', cpu: `${Math.floor(Math.random()*30)+20}%`, memory: `${Math.floor(Math.random()*20)+35}%`, pods: 3 },
  ],

  pods: () =>
    Array.from({ length: 8 }, (_, i) => ({
      name: `${POD_NAMES[i % POD_NAMES.length]}-${Math.random().toString(36).substr(2, 5)}`,
      namespace: NAMESPACES[i % NAMESPACES.length],
      status: STATUSES[i % STATUSES.length],
      restarts: Math.floor(Math.random() * 5),
      age: `${Math.floor(Math.random() * 10) + 1}d`,
      cpu: `${Math.floor(Math.random() * 200)}m`,
      memory: `${Math.floor(Math.random() * 256) + 64}Mi`,
    })),

  logs: (limit = 20) =>
    Array.from({ length: limit }, (_, i) => generateMetrics.singleLog(i)),

  singleLog: (offset = 0) => ({
    id: Date.now() + offset,
    timestamp: new Date(Date.now() - offset * 3000).toISOString(),
    level: LOG_LEVELS[Math.floor(Math.random() * LOG_LEVELS.length)],
    pod: `${POD_NAMES[Math.floor(Math.random() * POD_NAMES.length)]}-${Math.random().toString(36).substr(2, 5)}`,
    namespace: NAMESPACES[Math.floor(Math.random() * NAMESPACES.length)],
    message: LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)],
  }),
};

module.exports = { generateMetrics };
