import { createFileRoute } from '@tanstack/react-router';
import { requireUser } from '@/features/auth';
import AccountPage from './-AccountPage';

export const Route = createFileRoute('/account/')({
  beforeLoad: ({ context: { queryClient } }) => requireUser(queryClient),
  component: AccountPage,
});
