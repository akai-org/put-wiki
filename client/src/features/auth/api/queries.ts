import { queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { User } from '../userSchema';
import { queryKeys } from './queryKeys';

async function getUser(): Promise<User> {
  const response = await api.get<unknown>(`/users/me`);
  // Without a backend the SPA fallback answers with index.html, which is not a session.
  if (typeof response.data !== 'object' || response.data === null) {
    throw new Error('Unexpected /users/me response');
  }
  return response.data as User;
}

const queries = {
  user: () =>
    queryOptions({
      queryKey: queryKeys.user,
      queryFn: getUser,
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
};

export { queries };
