import { useMutation, useQueryClient } from '@tanstack/react-query';
import { logout } from '../api/mutations';
import { clearSession } from '../utils/clearSession';

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => clearSession(queryClient),
  });
}
