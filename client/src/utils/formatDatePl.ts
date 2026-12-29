/** Formats an ISO calendar date (`2025-01-28`) as `28.01.2025`, without a time zone shift. */
export function formatDatePl(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}
