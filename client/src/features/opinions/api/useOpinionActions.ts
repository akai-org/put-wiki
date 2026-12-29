import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { showToast } from '@/utils/showToasts';
import type { OpinionVote } from '../schemas/studentOpinionSchema';
import { opinionQueryKeys } from './queryKeys';

const { showMessageToast, showSuccessToast } = showToast();

/** Voting on, reporting and deleting a single opinion. */
export function useOpinionActions(opinionId: string) {
  const queryClient = useQueryClient();

  // Returned from `onSuccess`, so a mutation stays pending until the lists show its result.
  const refreshOpinions = () => queryClient.invalidateQueries({ queryKey: opinionQueryKeys.all });

  const voteMutation = useMutation({
    mutationFn: (vote: OpinionVote | null) => api.put(`/api/opinions/${opinionId}/vote`, { vote }),
    onSuccess: refreshOpinions,
    onError: () => showMessageToast('Nie udało się zapisać głosu. Spróbuj ponownie.'),
  });

  const reportMutation = useMutation({
    mutationFn: () => api.post(`/api/opinions/${opinionId}/reports`),
    onSuccess: () => showSuccessToast('Dziękujemy, opinia została zgłoszona do moderacji.'),
    onError: () => showMessageToast('Nie udało się zgłosić opinii. Spróbuj ponownie.'),
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.delete(`/api/opinions/${opinionId}`),
    onSuccess: () => {
      showSuccessToast('Opinia została usunięta.');
      return refreshOpinions();
    },
    onError: () => showMessageToast('Nie udało się usunąć opinii. Spróbuj ponownie.'),
  });

  return { voteMutation, reportMutation, deleteMutation };
}
