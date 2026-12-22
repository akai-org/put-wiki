/**
 * Mock session used in development (MSW) so the UI can be checked logged in and logged out.
 * A fresh browser starts logged out.
 */
export type DevSession = 'logged-in' | 'logged-out';

export const DEV_SESSION_STORAGE_KEY = 'debug:session';

export function getDevSession(): DevSession {
  return localStorage.getItem(DEV_SESSION_STORAGE_KEY) === 'logged-in' ? 'logged-in' : 'logged-out';
}

export function setDevSession(session: DevSession) {
  localStorage.setItem(DEV_SESSION_STORAGE_KEY, session);
}
