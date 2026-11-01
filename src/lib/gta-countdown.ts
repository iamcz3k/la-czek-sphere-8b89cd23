// Rockstar announces a date, not a global unlock hour. Count to 00:00 UTC
// on that date consistently worldwide, without claiming an exact unlock time.
export const GTA_VI_RELEASE_DATE = "2026-11-19T00:00:00Z";
export const GTA_VI_RELEASE_AT = Date.parse(GTA_VI_RELEASE_DATE);

export function gtaCountdown(now: number) {
  const total = Math.max(0, Math.floor((GTA_VI_RELEASE_AT - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    reached: now >= GTA_VI_RELEASE_AT,
  };
}