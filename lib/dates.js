const TEAM_TIME_ZONE = 'America/Toronto'

// The server clock is UTC, so ask for Toronto's date explicitly
export function teamToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TEAM_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now)
  const get = type => parts.find(p => p.type === type).value
  return `${get('year')}-${get('month')}-${get('day')}`
}

export function addDays(isoDate, days) {
  const d = new Date(isoDate + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

export function weekdayOf(isoDate) {
  return new Date(isoDate + 'T00:00:00Z').getUTCDay()
}

export function getMondayOf(isoDate) {
  const dow = weekdayOf(isoDate)
  return addDays(isoDate, dow === 0 ? -6 : 1 - dow)
}
