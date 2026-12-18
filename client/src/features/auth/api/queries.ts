import { queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { userSchema, type User } from '../userSchema';
import { queryKeys } from './queryKeys';

async function getUser(): Promise<User> {
  const response = await api.get(`/users/me`);
  // Without a backend the SPA fallback answers with index.html, which fails the schema.
  return userSchema.parse(response.data);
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
