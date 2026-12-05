import { api } from '@/lib/api';
import { test, expect } from 'vitest';
import { UserPublicSchema } from '../schemas/userPublicProfileSchema';

test('responds with a public profile by nickname slug', async () => {
  const response = await api.get('/profiles/lolek-a1b2c3d4');
  const parsed = UserPublicSchema.parse(response.data);

  expect(parsed).toMatchObject({
    nickname: 'Lolek',
    joinedAt: '2022-01-01T00:00:00+00:00',
    userStatus: 'Aktywny',
    opinions: 10,
    reactions: 5,
    karma: 100,
  });
});
