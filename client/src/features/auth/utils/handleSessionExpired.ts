import type { QueryClient } from '@tanstack/react-query';
import { queryKeys } from '../api/queryKeys';
import { redirectToLogin } from '../api/mutations';
import type { User } from '../userSchema';

interface HandleSessionExpiredOptions {
  redirect?: () => void;
}

/**
 * Called when the silent token refresh fails. Tokens are HttpOnly cookies, so there is
 * nothing to clear on the client side besides the cached auth state.
 *
 * Only users that were logged in get redirected to login - anonymous visitors
 * browsing the public wiki must not be bounced to USOS.
 */
function handleSessionExpired(
  queryClient: QueryClient,
  { redirect = redirectToLogin }: HandleSessionExpiredOptions = {}
): void {
  const wasLoggedIn = !!queryClient.getQueryData<User | null>(queryKeys.user);

  queryClient.setQueryData(queryKeys.user, null);

  if (wasLoggedIn) {
    redirect();
  }
}

export { handleSessionExpired };
