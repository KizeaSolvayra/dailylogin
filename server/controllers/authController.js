import { z } from 'zod';
import { User } from '../models/User.js';
import { sanitizeTimeZone } from '../lib/date.js';
import {
  SESSION_COOKIE_NAME,
  getClearCookieOptions,
  getSessionCookieOptions,
  signSessionToken,
  verifyGoogleCredential,
} from '../lib/auth.js';
import { AppError } from '../middleware/errorHandler.js';

const googleLoginSchema = z.object({
  credential: z.string().min(1, 'Token kredensial Google wajib dikirim.'),
  timezone: z.string().optional(),
});

export function formatUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl || '',
    timezone: user.timezone,
    createdAt: user.createdAt,
  };
}

export async function loginWithGoogle(req, res, next) {
  try {
    const parsed = googleLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(400, 'INVALID_INPUT', 'Data login tidak valid.');
    }

    const { credential, timezone } = parsed.data;
    const verifier = req.app.locals.verifyGoogleCredential || verifyGoogleCredential;

    let profile;
    try {
      profile = await verifier(credential);
    } catch {
      throw new AppError(401, 'UNAUTHENTICATED', 'Verifikasi akun Google gagal. Silakan coba lagi.');
    }

    let user = await User.findOne({ googleId: profile.googleId });
    if (user) {
      user.email = profile.email;
      user.name = profile.name;
      user.avatarUrl = profile.avatarUrl;
      user.lastLoginAt = new Date();
      await user.save();
    } else {
      user = await User.create({
        googleId: profile.googleId,
        email: profile.email,
        name: profile.name,
        avatarUrl: profile.avatarUrl,
        timezone: sanitizeTimeZone(timezone),
        lastLoginAt: new Date(),
      });
    }

    const token = signSessionToken(user._id);
    res.cookie(SESSION_COOKIE_NAME, token, getSessionCookieOptions());

    return res.status(200).json({
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
}

export function logout(_req, res) {
  res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions());
  return res.status(200).json({ ok: true });
}
