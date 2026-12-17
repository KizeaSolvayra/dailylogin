import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TIMEZONE,
  getLocalDateString,
  getNextCalendarDate,
  isValidTimeZone,
  sanitizeTimeZone,
} from '../lib/date.js';
import { formatRewardsForUser } from '../lib/rewards.js';

describe('Date & Timezone utilities', () => {
  it('validates IANA timezones and falls back to Asia/Jakarta', () => {
    expect(isValidTimeZone('Asia/Jakarta')).toBe(true);
    expect(isValidTimeZone('Asia/Makassar')).toBe(true);
    expect(isValidTimeZone('Asia/Jayapura')).toBe(true);
    expect(isValidTimeZone('America/New_York')).toBe(true);
    expect(isValidTimeZone('Invalid/Zone')).toBe(false);
    expect(sanitizeTimeZone('Mars/Olympus')).toBe(DEFAULT_TIMEZONE);
    expect(sanitizeTimeZone('Asia/Jayapura')).toBe('Asia/Jayapura');
  });

  it('computes correct local calendar dates for WIB, WITA, and WIT around midnight UTC', () => {
    // 2026-08-16T16:30:00.000Z:
    // WIB (+7) -> 23:30 on 2026-08-16
    // WITA (+8) -> 00:30 on 2026-08-17
    // WIT (+9) -> 01:30 on 2026-08-17
    const instant = new Date('2026-08-16T16:30:00.000Z');
    expect(getLocalDateString(instant, 'Asia/Jakarta')).toBe('2026-08-16');
    expect(getLocalDateString(instant, 'Asia/Makassar')).toBe('2026-08-17');
    expect(getLocalDateString(instant, 'Asia/Jayapura')).toBe('2026-08-17');
  });

  it('handles DST timezones accurately (America/New_York)', () => {
    // Summer EDT (-4): 2026-07-05T03:30:00Z -> 2026-07-04 23:30 local
    const summer = new Date('2026-07-05T03:30:00.000Z');
    expect(getLocalDateString(summer, 'America/New_York')).toBe('2026-07-04');

    // Winter EST (-5): 2026-12-05T04:30:00Z -> 2026-12-04 23:30 local
    const winter = new Date('2026-12-05T04:30:00.000Z');
    expect(getLocalDateString(winter, 'America/New_York')).toBe('2026-12-04');
  });

  it('computes next calendar date across month boundaries', () => {
    expect(getNextCalendarDate('2026-08-31')).toBe('2026-09-01');
  });
});

describe('Reward formatting & code protection', () => {
  const sampleRewards = [
    { day: 3, code: 'SECRET-3', title: 'Hadiah 3', description: 'Desc 3', active: true },
    { day: 7, code: 'SECRET-7', title: 'Hadiah 7', description: 'Desc 7', active: true },
    { day: 11, code: 'SECRET-11', title: 'Hadiah 11', description: 'Desc 11', active: true },
  ];

  it('never leaks locked reward codes before milestone day', () => {
    const day0 = formatRewardsForUser(sampleRewards, 0);
    expect(day0.every((r) => r.unlocked === false && !('code' in r))).toBe(true);

    const day6 = formatRewardsForUser(sampleRewards, 6);
    expect(day6[0]).toMatchObject({ day: 3, unlocked: true, code: 'SECRET-3' });
    expect(day6[1].unlocked).toBe(false);
    expect('code' in day6[1]).toBe(false);
    expect(day6[2].unlocked).toBe(false);
    expect('code' in day6[2]).toBe(false);
  });

  it('unlocks all 3 codes at day 11', () => {
    const day11 = formatRewardsForUser(sampleRewards, 11);
    expect(day11.map((r) => r.code)).toEqual(['SECRET-3', 'SECRET-7', 'SECRET-11']);
  });
});
