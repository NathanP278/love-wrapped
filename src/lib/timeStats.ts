export interface ElapsedStats {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedMinutes: string;
  formattedDays: string;
  formattedHours: string;
}

const numberFormat = new Intl.NumberFormat('en-US');

export function getElapsedStats(startIso: string, nowMs: number): ElapsedStats {
  const startMs = Date.parse(startIso);
  const diffMs = Math.max(0, nowMs - startMs);

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = diffMs === 0 ? 0 : Math.max(1, Math.floor(days / 30.4375));

  return {
    months,
    days,
    hours,
    minutes,
    seconds,
    formattedMinutes: numberFormat.format(minutes),
    formattedDays: numberFormat.format(days),
    formattedHours: numberFormat.format(hours),
  };
}
