export function convertToDateString(date: Date | string): string {
  const d = new Date(date)

  const year = d.getUTCFullYear()
  const month = d.getUTCMonth() + 1
  const day = d.getUTCDate()

  const mm = month < 10 ? '0' + month : month
  const dd = day < 10 ? '0' + day : day

  return `${year}-${mm}-${dd}`
}
