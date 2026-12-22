import { useQuery } from '@tanstack/react-query';
import { queries } from '../api/queries';

export function useUserSession() {
  const { data: user, isLoading, isError } = useQuery(queries.user());

  return {
    user: user ?? null,
    isLoggedIn: !!user,
    isLoading,
    isError,
  };
}
