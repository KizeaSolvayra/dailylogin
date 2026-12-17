import { Checkin } from '../models/Checkin.js';
import { Reward } from '../models/Reward.js';
import { Setting } from '../models/Setting.js';
import { getLocalDateString, getNextCheckinInfo } from './date.js';
import { TOTAL_DAYS, formatRewardsForUser } from './rewards.js';

/**
 * Build the authoritative progress payload for an authenticated user.
 */
export async function buildProgressPayload(user, now = new Date()) {
  const [checkins, rewardDocs, eventSetting] = await Promise.all([
    Checkin.find({ userId: user._id }).sort({ dayNumber: 1 }).lean(),
    Reward.find({ active: true }).sort({ day: 1 }).lean(),
    Setting.findOne({ key: 'event' }).lean(),
  ]);

  const eventOpen = eventSetting ? Boolean(eventSetting.eventOpen) : true;
  const completedDays = checkins.length;
  const todayLocal = getLocalDateString(now, user.timezone);
  const checkedInToday = checkins.some((c) => c.localDate === todayLocal);
  const completed = completedDays >= TOTAL_DAYS;

  const nextAvailable =
    checkedInToday && !completed
      ? getNextCheckinInfo(now, user.timezone)
      : null;

  const rewards = formatRewardsForUser(rewardDocs, completedDays);

  return {
    completedDays,
    totalDays: TOTAL_DAYS,
    checkedInToday,
    completed,
    eventOpen,
    todayLocal,
    timezone: user.timezone,
    nextAvailable,
    checkinDates: checkins.map((c) => ({
      dayNumber: c.dayNumber,
      localDate: c.localDate,
    })),
    rewards,
  };
}
