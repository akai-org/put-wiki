import { createFileRoute, redirect } from '@tanstack/react-router';
import {
  AccountLayout,
  AccountManagementSection,
  AppearanceSection,
  PrivacySection,
  ProfileSection,
} from '@/features/account';
import { queries } from '@/lib/auth';

export const Route = createFileRoute('/account/')({
  beforeLoad: async ({ context: { queryClient } }) => {
    const user = await queryClient.query(queries.user());
    if (!user) throw redirect({ to: '/' });
  },
  component: AccountPage,
});

function AccountPage() {
  return (
    <AccountLayout>
      <ProfileSection />
      <AppearanceSection />
      <PrivacySection />
      <AccountManagementSection />
    </AccountLayout>
  );
}
