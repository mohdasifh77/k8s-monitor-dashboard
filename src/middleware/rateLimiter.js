const requests = new Map();

const rateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 100;

  if (!requests.has(ip)) {
    requests.set(ip, { count: 1, start: now });
    return next();
  }

  const data = requests.get(ip);
  if (now - data.start > windowMs) {
    requests.set(ip, { count: 1, start: now });
    return next();
  }

  data.count++;
  if (data.count > maxRequests) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Slow down!',
      retryAfter: Math.ceil((windowMs - (now - data.start)) / 1000),
    });
  }

  next();
};

module.exports = { rateLimiter };
