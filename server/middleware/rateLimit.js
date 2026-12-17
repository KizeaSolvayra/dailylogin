import rateLimit from 'express-rate-limit';

function createRateLimitHandler(message) {
  return (_req, res) => {
    res.status(429).json({
      error: {
        code: 'RATE_LIMITED',
        message,
      },
    });
  };
}

export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  handler: createRateLimitHandler('Terlalu banyak permintaan. Coba lagi sebentar lagi.'),
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  handler: createRateLimitHandler('Terlalu banyak percobaan masuk. Tunggu beberapa menit.'),
});

export const checkinRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  handler: createRateLimitHandler('Permintaan check-in terlalu cepat. Coba lagi sebentar lagi.'),
});
