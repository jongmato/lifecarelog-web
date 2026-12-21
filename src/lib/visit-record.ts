/** Key written by the consent banner this site used to have. */
export const OLD_CHOICE_KEY = 'lifecarelog-analytics-consent'

/** The cookieless visit record runs unless this browser once chose "essential only", or its choice cannot be read. */
export function visitsAllowed(read: () => string | null): boolean {
  try {
    return read() !== 'rejected'
  } catch {
    return false
  }
}
