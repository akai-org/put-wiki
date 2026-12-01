import { createFileRoute } from '@tanstack/react-router';
import { AccountLayout, AccountSection } from '@/features/account';

export const Route = createFileRoute('/account/')({
  component: AccountPage,
});

function AccountPage() {
  return (
    <AccountLayout>
      <AccountSection id="profile" title="Profil i pseudonim" />
      <AccountSection id="appearance" title="Wygląd" />
      <AccountSection id="privacy" title="Prywatność i RODO" />
      <AccountSection id="account-management" title="Zarządzanie kontem" />
    </AccountLayout>
  );
}
