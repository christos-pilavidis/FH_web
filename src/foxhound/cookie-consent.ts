export type CookieChoice = 'all' | 'essential';

const COOKIE_NAME = 'cookieConsent';
const SIX_MONTHS = 60 * 60 * 24 * 180; // in seconds; the banner returns after this

/**
 * The visitor's saved choice, or null if they haven't chosen yet. Anything that
 * sets optional cookies (analytics, for example) must only load on 'all'.
 */
export function readCookieChoice(): CookieChoice | null {
  const value = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))
    ?.split('=')[1];
  return value === 'all' || value === 'essential' ? value : null;
}

export function saveCookieChoice(choice: CookieChoice) {
  // browsers may refuse Secure cookies on http, which is what localhost uses
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE_NAME}=${choice}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
}
