export const getTimeZoneAbbreviation = (tz: string): string => {
  try {
    const parts = Intl.DateTimeFormat('en', {
      timeZoneName: 'short',
      timeZone: tz,
    }).formatToParts(new Date())
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? tz
  } catch {
    return tz
  }
}

export interface TimezoneOption {
  label: string
  tz: string
  city: string
}

export const TIMEZONE_LIST: TimezoneOption[] = [
  { label: 'UTC', tz: 'UTC', city: 'UTC' },
  { label: 'JST (東京)', tz: 'Asia/Tokyo', city: '東京' },
  { label: 'KST (ソウル)', tz: 'Asia/Seoul', city: 'ソウル' },
  { label: 'CST (上海)', tz: 'Asia/Shanghai', city: '上海' },
  { label: 'SGT (シンガポール)', tz: 'Asia/Singapore', city: 'シンガポール' },
  { label: 'IST (コルカタ)', tz: 'Asia/Kolkata', city: 'コルカタ' },
  { label: 'GST (ドバイ)', tz: 'Asia/Dubai', city: 'ドバイ' },
  { label: 'CET (パリ)', tz: 'Europe/Paris', city: 'パリ' },
  { label: 'GMT (ロンドン)', tz: 'Europe/London', city: 'ロンドン' },
  { label: 'EST (ニューヨーク)', tz: 'America/New_York', city: 'ニューヨーク' },
  { label: 'CST (シカゴ)', tz: 'America/Chicago', city: 'シカゴ' },
  { label: 'MST (デンバー)', tz: 'America/Denver', city: 'デンバー' },
  { label: 'PST (ロサンゼルス)', tz: 'America/Los_Angeles', city: 'ロサンゼルス' },
  { label: 'AKST (アンカレジ)', tz: 'America/Anchorage', city: 'アンカレジ' },
  { label: 'HST (ホノルル)', tz: 'Pacific/Honolulu', city: 'ホノルル' },
  { label: 'AEST (シドニー)', tz: 'Australia/Sydney', city: 'シドニー' },
  { label: 'NZST (オークランド)', tz: 'Pacific/Auckland', city: 'オークランド' },
  { label: 'BRT (サンパウロ)', tz: 'America/Sao_Paulo', city: 'サンパウロ' },
  { label: 'CAT (ナイロビ)', tz: 'Africa/Nairobi', city: 'ナイロビ' },
  { label: 'MSK (モスクワ)', tz: 'Europe/Moscow', city: 'モスクワ' },
]
