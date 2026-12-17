import { AppError } from './errorHandler.js';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function getAllowedOrigins() {
  const raw = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
  const origins = raw
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);

  if (process.env.VERCEL_URL) {
    origins.push(`https://${process.env.VERCEL_URL}`);
  }
  return new Set(origins);
}

/**
 * Basic CSRF mitigation for mutating JSON endpoints:
 * checks Origin header (when provided) against allowed origins and enforces JSON content-type when a body is sent.
 */
export function originCheck(req, _res, next) {
  if (!MUTATING_METHODS.has(req.method)) {
    return next();
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 0 && !req.is('application/json')) {
    return next(
      new AppError(400, 'INVALID_INPUT', 'Permintaan harus menggunakan format JSON.')
    );
  }

  const origin = req.headers.origin;
  if (origin) {
    const normalized = origin.replace(/\/$/, '');
    const allowed = getAllowedOrigins();
    const sameHost =
      req.headers.host &&
      (normalized === `https://${req.headers.host}` ||
        normalized === `http://${req.headers.host}`);

    if (!allowed.has(normalized) && !sameHost) {
      return next(
        new AppError(403, 'FORBIDDEN_ORIGIN', 'Origin permintaan tidak diizinkan.')
      );
    }
  }

  next();
}
