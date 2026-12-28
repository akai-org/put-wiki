import { http, HttpResponse } from 'msw/http';

export const userPublicProfileHandlers = [
  http.get<{ nicknameSlug: string }>('/api/profiles/:nicknameSlug', () => {
    return HttpResponse.json({
      nickname: 'riki tiki XD',
      joinedAt: '2022-01-01T00:00:00+00:00',
      userStatus: 'Aktywny',
      opinions: 10,
      reactions: 5,
      karma: 100,
    });
  }),
];
