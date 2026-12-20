import { http, HttpResponse } from 'msw/http';
import { getDevSession, setDevSession } from '@/features/auth';

// Same shape as GET /api/users/me
export const mockUser = {
  nickname: 'Lolek',
  profileSlug: 'lolek',
  joinedAt: '2026-12-01T10:00:00+00:00',
  userStatus: 'Aktywny',
};

const loggedInResponse = () => HttpResponse.json(mockUser);
const loggedOutResponse = () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });

// "zajety" is taken, so we can check 409 by hand
const TAKEN_NICKNAME = 'zajety';

async function updateNicknameResponse({ request }: { request: Request }) {
  const { nickname } = (await request.json()) as { nickname: string };

  if (nickname.toLowerCase() === TAKEN_NICKNAME) {
    return HttpResponse.json({ title: 'Conflict', status: 409 }, { status: 409 });
  }

  mockUser.nickname = nickname;
  return new HttpResponse(null, { status: 200 });
}

function deleteAccountResponse() {
  setDevSession('logged-out');
  return new HttpResponse(null, { status: 204 });
}

/**
 * `loggedIn` / `loggedOut` force a session in tests and stories.
 * `devSession` follows the DevSessionToggle and is registered globally (logged out by default).
 * `account` are the account actions (change nickname, delete account), registered globally.
 */
export const currentUserHandlers = {
  loggedIn: [http.get('/users/me', loggedInResponse)],
  loggedOut: [http.get('/users/me', loggedOutResponse)],
  devSession: [
    http.get('/users/me', () =>
      getDevSession() === 'logged-in' ? loggedInResponse() : loggedOutResponse()
    ),
  ],
  account: [
    http.patch('/api/users/me/nickname', updateNicknameResponse),
    http.delete('/api/users/me', deleteAccountResponse),
  ],
};
