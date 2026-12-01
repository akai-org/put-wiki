import { queryOptions } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { api } from '@/lib/api';
import type { User } from '../userSchema';
import { queryKeys } from './queryKeys';

async function getUser(): Promise<User | null> {
  try {
    const response = await api.get<User>(`/api/users/me`);
    return response.data;
  } catch (error) {
    // 401 that survived the silent refresh means there is no session - not an error state.
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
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
