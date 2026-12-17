import { Checkin } from '../models/Checkin.js';
import { User } from '../models/User.js';
import { SESSION_COOKIE_NAME, getClearCookieOptions } from '../lib/auth.js';
import { formatUser } from './authController.js';

export function getMe(req, res) {
  return res.status(200).json({
    user: formatUser(req.user),
  });
}

export async function deleteMe(req, res, next) {
  try {
    await Checkin.deleteMany({ userId: req.user._id });
    await User.deleteOne({ _id: req.user._id });
    res.clearCookie(SESSION_COOKIE_NAME, getClearCookieOptions());
    return res.status(200).json({ ok: true });
  } catch (err) {
    next(err);
  }
}
