import type { QueryClient } from '@tanstack/react-query';
import { queryKeys } from '../api/queryKeys';

// tokens are HttpOnly cookies, so here we clear only the cached data
function clearSession(queryClient: QueryClient) {
  queryClient.setQueryData(queryKeys.user, null);

  queryClient.removeQueries({
    predicate: (query) => query.queryKey[0] !== 'auth',
  });
}

export { clearSession };
