import { queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { UserSchema, type User } from '../userSchema';
import { queryKeys } from './queryKeys';

async function getUser(): Promise<User> {
  const response = await api.get(`/users/me`);
  return UserSchema.parse(response.data);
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
