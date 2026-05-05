const app = require('./app');

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════╗');
  console.log('║   K8s Monitor Dashboard  🖥️             ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  Port     : ${PORT}                        ║`);
  console.log(`║  Env      : ${(process.env.NODE_ENV || 'development').padEnd(28)}║`);
  console.log(`║  Dashboard: http://localhost:${PORT}        ║`);
  console.log(`║  Health   : http://localhost:${PORT}/healthz║`);
  console.log('╚════════════════════════════════════════╝');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received — shutting down gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received — shutting down...');
  server.close(() => process.exit(0));
});
