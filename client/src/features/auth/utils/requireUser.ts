import type { QueryClient } from '@tanstack/react-query';
import { redirect } from '@tanstack/react-router';
import { queries } from '../api/queries';

async function requireUser(queryClient: QueryClient) {
  const user = await queryClient.ensureQueryData(queries.user()).catch(() => null);

  if (!user) {
    throw redirect({ to: '/' });
  }
}

export { requireUser };
