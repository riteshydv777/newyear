export function getNextNewYearDay(now: Date): Date {
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0)
}

export function getRemainingTime(target: Date, now: Date) {
  const totalMs = Math.max(0, target.getTime() - now.getTime())
  const seconds = Math.floor(totalMs / 1000) % 60
  const minutes = Math.floor(totalMs / 60_000) % 60
  const hours = Math.floor(totalMs / 3_600_000) % 24
  const days = Math.floor(totalMs / 86_400_000)
  return { days, hours, minutes, seconds }
}
