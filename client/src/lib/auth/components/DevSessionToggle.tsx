import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../api/queryKeys';
import { setDevSession } from '../devSession';
import { useUserSession } from '../hooks/useUserSession';

/** Development-only switch between the mocked logged-in and logged-out session. */
export function DevSessionToggle() {
  const queryClient = useQueryClient();
  const { isLoggedIn } = useUserSession();

  function toggleSession() {
    setDevSession(isLoggedIn ? 'logged-out' : 'logged-in');
    // Reset instead of invalidate: a failed refetch would otherwise keep the previous user.
    void queryClient.resetQueries({ queryKey: queryKeys.user });
  }

  return (
    <button
      className="fixed bottom-4 left-1/2 z-60 -translate-x-1/2 rounded-full border border-secondary bg-popover px-4 py-2 font-mono text-xs text-popover-foreground shadow-header transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      onClick={toggleSession}
      title="Przełącz sesję testową (tylko w trybie deweloperskim)"
      type="button"
    >
      DEV: {isLoggedIn ? 'zalogowany' : 'niezalogowany'} · przełącz
    </button>
  );
}
