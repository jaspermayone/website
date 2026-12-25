/** The time now. A component calls this, because render code may not call Date.now. */
export const currentTime = (): number => Date.now();

/** "5 minutes ago", "2 hours ago", "yesterday" or "3 days ago". */
export function timeAgo(at: number, now: number = Date.now()): string {
  const minutes = Math.max(0, Math.round((now - at) / 60000));
  if (minutes < 2) return "just now";
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}
