import { http, HttpResponse } from 'msw/http';
import { getDevSession } from '@/features/auth';

export const mockUser = { nickname: 'Lolek' };

const loggedInResponse = () => HttpResponse.json(mockUser);
const loggedOutResponse = () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });

/**
 * `loggedIn` / `loggedOut` force a session in tests and stories.
 * `devSession` follows the DevSessionToggle and is registered globally (logged out by default).
 */
export const currentUserHandlers = {
  loggedIn: [http.get('/users/me', loggedInResponse)],
  loggedOut: [http.get('/users/me', loggedOutResponse)],
  devSession: [
    http.get('/users/me', () =>
      getDevSession() === 'logged-in' ? loggedInResponse() : loggedOutResponse()
    ),
  ],
};
