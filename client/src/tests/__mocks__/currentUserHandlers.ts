import { http, HttpResponse } from 'msw/http';
import { getDevSession, type User } from '@/lib/auth';

export const mockUser: User = { nickname: 'riki tiki XD', profileSlug: 'riki-tiki-xd-a1b2c3d4' };

const TAKEN_NICKNAME = 'zajety';
let devUser: User = { ...mockUser };

const loggedOutResponse = () => HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });

async function updateNicknameResponse({ request }: { request: Request }) {
  const { nickname } = (await request.json()) as { nickname: string };

  if (nickname.toLowerCase() === TAKEN_NICKNAME) {
    return HttpResponse.json({ title: 'Conflict', status: 409 }, { status: 409 });
  }

  const profileSlug = `${nickname.toLowerCase().replaceAll(' ', '-')}-a1b2c3d4`;
  devUser = { nickname, profileSlug };
  return new HttpResponse(null, { status: 200 });
}

/**
 * `loggedIn` / `loggedOut` force a session in tests and stories.
 * `devSession` follows the DevSessionToggle and is registered globally (logged out by default).
 */
export const currentUserHandlers = {
  loggedIn: [http.get('/api/users/me', () => HttpResponse.json(mockUser))],
  loggedOut: [http.get('/api/users/me', loggedOutResponse)],
  devSession: [
    http.get('/api/users/me', () =>
      getDevSession() === 'logged-in' ? HttpResponse.json(devUser) : loggedOutResponse()
    ),
  ],
  updateNickname: [http.patch('/api/users/me/nickname', updateNicknameResponse)],
};
