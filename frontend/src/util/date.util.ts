export function convertToDateString(date: Date | string): string {
  const d = new Date(date)

  const year = d.getUTCFullYear()
  const month = d.getUTCMonth() + 1
  const day = d.getUTCDate()

  const mm = month < 10 ? '0' + month : month
  const dd = day < 10 ? '0' + day : day

  return `${year}-${mm}-${dd}`
}

export function convertToTimeDateString(date: Date | string): string {
  const d = new Date(date)
  const localeString = d.toLocaleString()
  const time = formatTime(localeString)

  if (isToday(d)) return `${time}`

  return `${localeString.split(',')[0] +`, ${time}`}`
}

function isToday(date: Date | string): boolean {
  const d = new Date(date)
  const today = new Date()

  return d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate();
}

function formatTime(str: string) {
  const match = str.match(/(\d{1,2}:\d{2}):\d{2}\s?(AM|PM)/i);
  if (!match) return null;

  const [, time, period] = match;
  return `${time} ${period}`;
}
