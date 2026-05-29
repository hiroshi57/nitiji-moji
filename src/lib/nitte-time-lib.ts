import { format } from 'date-fns'
import { ja, enUS as en } from 'date-fns/locale'
import type { Period } from './types'

/** 日本語: "6月15日(日)" */
const formatDateWithDayNameJa = (date: Date): string => {
  return format(date, 'M月d日(eee)', { locale: ja })
}

/** 英語: "Sunday, June 15" */
const formatDateWithDayNameEn = (date: Date): string => {
  return format(date, 'EEEE, MMMM d', { locale: en })
}

export const formatDateWithDayName = (date: Date, lang: 'ja' | 'en' = 'ja'): string => {
  return lang === 'ja' ? formatDateWithDayNameJa(date) : formatDateWithDayNameEn(date)
}

/** 日本語: "6月15日(日) 14:00~15:00" */
const formatPeriodJa = (period: Period): string => {
  const datePart = formatDateWithDayNameJa(period.start)
  const startTime = format(period.start, 'HH:mm')
  const endTime = format(period.end, 'HH:mm')
  return `${datePart} ${startTime}~${endTime}`
}

/** 英語: "Sunday, June 15 at 2:00 PM - 3:00 PM" */
const formatPeriodEn = (period: Period): string => {
  const datePart = formatDateWithDayNameEn(period.start)
  const startTime = format(period.start, 'h:mm a', { locale: en })
  const endTime = format(period.end, 'h:mm a', { locale: en })
  return `${datePart} at ${startTime} - ${endTime}`
}

export const formatPeriod = (period: Period, lang: 'ja' | 'en' = 'ja'): string => {
  return lang === 'ja' ? formatPeriodJa(period) : formatPeriodEn(period)
}
