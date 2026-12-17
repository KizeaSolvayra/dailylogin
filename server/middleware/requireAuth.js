import { User } from '../models/User.js';
import { SESSION_COOKIE_NAME, verifySessionToken } from '../lib/auth.js';
import { AppError } from './errorHandler.js';

export async function requireAuth(req, _res, next) {
  try {
    const token = req.cookies?.[SESSION_COOKIE_NAME];
    const decoded = verifySessionToken(token);
    if (!decoded) {
      throw new AppError(401, 'UNAUTHENTICATED', 'Sesi login tidak valid atau telah kedaluwarsa. Silakan masuk ulang.');
    }

    const user = await User.findById(decoded.userId).lean();
    if (!user) {
      throw new AppError(401, 'UNAUTHENTICATED', 'Akun tidak ditemukan. Silakan masuk ulang.');
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}
