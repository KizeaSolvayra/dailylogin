export const DEFAULT_TIMEZONE = 'Asia/Jakarta';

/**
 * Validate whether a string is a recognized IANA time zone.
 */
export function isValidTimeZone(tz) {
  if (typeof tz !== 'string') return false;
  const trimmed = tz.trim();
  if (!trimmed || trimmed.length > 64) return false;
  try {
    Intl.DateTimeFormat('en-US', { timeZone: trimmed });
    return true;
  } catch {
    return false;
  }
}

/**
 * Return a valid IANA time zone, falling back to Asia/Jakarta.
 */
export function sanitizeTimeZone(tz) {
  return isValidTimeZone(tz) ? tz.trim() : DEFAULT_TIMEZONE;
}

/**
 * Format a Date into YYYY-MM-DD in the given IANA time zone.
 */
export function getLocalDateString(date = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const safeTz = sanitizeTimeZone(timeZone);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: safeTz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const parts = formatter.formatToParts(date);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

/**
 * Add 1 calendar day to a YYYY-MM-DD string.
 */
export function getNextCalendarDate(localDate) {
  const [year, month, day] = localDate.split('-').map(Number);
  const nextUtc = new Date(Date.UTC(year, month - 1, day + 1));
  const y = nextUtc.getUTCFullYear();
  const m = String(nextUtc.getUTCMonth() + 1).padStart(2, '0');
  const d = String(nextUtc.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Build info about when the user can check in next.
 */
export function getNextCheckinInfo(date = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const safeTz = sanitizeTimeZone(timeZone);
  const todayLocal = getLocalDateString(date, safeTz);
  return {
    nextDate: getNextCalendarDate(todayLocal),
    timezone: safeTz,
    label: 'Besok, setelah pukul 00.00 waktu setempat',
  };
}
