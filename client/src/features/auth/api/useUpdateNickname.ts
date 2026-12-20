import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { showToast } from '@/utils/showToasts';
import { updateNickname } from './mutations';
import { queryKeys } from './queryKeys';

function getErrorMessage(error: unknown) {
  if (isAxiosError(error) && error.response?.status === 409) {
    return 'Ten pseudonim jest już zajęty';
  }
  if (isAxiosError(error) && error.response?.status === 400) {
    return 'Ten pseudonim nie spełnia zasad. Popraw go i spróbuj ponownie';
  }
  return 'Nie udało się zapisać pseudonimu. Sprawdź połączenie i spróbuj ponownie';
}

export function useUpdateNickname() {
  const queryClient = useQueryClient();
  const { showSuccessToast } = showToast();

  const { mutate, isPending, error } = useMutation({
    mutationFn: updateNickname,
    onSuccess: () => {
      showSuccessToast('Pseudonim został zapisany');
      return queryClient.invalidateQueries({ queryKey: queryKeys.user });
    },
  });

  return {
    updateNickname: mutate,
    isSaving: isPending,
    errorMessage: error ? getErrorMessage(error) : null,
  };
}
