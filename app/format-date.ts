// '2026-03-14' becomes '03/14/2026'
export function formatDate(date: string) {
  const [year, month, day] = date.split('-');
  return `${month}/${day}/${year}`;
}
