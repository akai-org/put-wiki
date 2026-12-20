import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAccount } from '../api/mutations';
import { clearSession } from '../utils/clearSession';

export function useDeleteAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAccount,
    onSuccess: () => clearSession(queryClient),
  });
}
