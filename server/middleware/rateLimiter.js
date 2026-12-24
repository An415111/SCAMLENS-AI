import rateLimit from 'express-rate-limit';

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this IP. Please wait a few minutes and try again.',
    code: 'RATE_LIMIT_EXCEEDED',
  },
});

export const aiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Scan rate limit reached. Please wait a few minutes before running more analyses.',
    code: 'AI_RATE_LIMIT_EXCEEDED',
  },
});
