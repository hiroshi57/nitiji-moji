import { getTimeZoneAbbreviation } from './timezoneUtils'

export const browserTimeZone = (): string => {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

export const timeZoneLabel = (): string => {
  return getTimeZoneAbbreviation(browserTimeZone())
}
