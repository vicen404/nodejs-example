const { rateLimit } = require('express-rate-limit');

const createLimiter = options => rateLimit({
  windowMs: 15 * 60 * 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many attempts. Please try again later.',
  ...options
});

// Only failed logins count: a success redirects to /notes
exports.signinLimiter = createLimiter({
  limit: 10,
  skipSuccessfulRequests: true,
  requestWasSuccessful: (req, res) => res.get('Location') === '/notes'
});

exports.signupLimiter = createLimiter({ limit: 20 });
