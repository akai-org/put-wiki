import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queries } from '@/lib/auth';
import { updateNickname } from './mutations';

export function useUpdateNickname() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNickname,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queries.user().queryKey }),
  });
}
