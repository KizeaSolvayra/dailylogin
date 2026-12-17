import { Checkin } from '../models/Checkin.js';
import { Setting } from '../models/Setting.js';
import { getLocalDateString } from '../lib/date.js';
import { buildProgressPayload } from '../lib/progress.js';
import { TOTAL_DAYS } from '../lib/rewards.js';
import { AppError } from '../middleware/errorHandler.js';

export async function postCheckin(req, res, next) {
  try {
    res.set('Cache-Control', 'no-store');
    const nowProvider = req.app.locals.nowProvider || (() => new Date());
    const now = nowProvider();

    const eventSetting = await Setting.findOne({ key: 'event' }).lean();
    if (eventSetting && eventSetting.eventOpen === false) {
      throw new AppError(
        403,
        'EVENT_CLOSED',
        'Event check-in saat ini sedang ditutup.'
      );
    }

    const existing = await Checkin.find({ userId: req.user._id })
      .sort({ dayNumber: 1 })
      .lean();

    if (existing.length >= TOTAL_DAYS) {
      const progress = await buildProgressPayload(req.user, now);
      throw new AppError(
        409,
        'COMPLETED',
        'Seluruh 11 hari check-in sudah selesai.',
        { progress }
      );
    }

    const todayLocal = getLocalDateString(now, req.user.timezone);
    if (existing.some((c) => c.localDate === todayLocal)) {
      const progress = await buildProgressPayload(req.user, now);
      throw new AppError(
        409,
        'ALREADY_CHECKED_IN',
        'Kamu sudah check-in untuk hari ini. Sampai jumpa besok!',
        { progress }
      );
    }

    const dayNumber = existing.length + 1;

    try {
      await Checkin.create({
        userId: req.user._id,
        localDate: todayLocal,
        dayNumber,
        createdAt: now,
      });
    } catch (err) {
      if (err?.code === 11000) {
        const latestProgress = await buildProgressPayload(req.user, now);
        if (latestProgress.completed) {
          throw new AppError(
            409,
            'COMPLETED',
            'Seluruh 11 hari check-in sudah selesai.',
            { progress: latestProgress }
          );
        }
        throw new AppError(
          409,
          'ALREADY_CHECKED_IN',
          'Kamu sudah check-in untuk hari ini. Sampai jumpa besok!',
          { progress: latestProgress }
        );
      }
      throw err;
    }

    const progress = await buildProgressPayload(req.user, now);
    const newReward =
      progress.rewards.find((r) => r.day === dayNumber && r.unlocked) || null;

    return res.status(201).json({
      progress,
      newReward,
    });
  } catch (err) {
    next(err);
  }
}
