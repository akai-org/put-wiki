import { useNavigate } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import {
  AccountLayout,
  AccountManagementSection,
  AppearanceSection,
  PrivacySection,
  ProfileSection,
} from '@/features/account';
import {
  NicknameForm,
  useDeleteAccount,
  useLogout,
  useUpdateNickname,
  useUserSession,
} from '@/features/auth';
import { userPublicProfileQueries } from '@/features/user-public-profile';
import { showToast } from '@/utils/showToasts';

export default function AccountPage() {
  const navigate = useNavigate();
  const { showSuccessToast, showErrorToast } = showToast();
  const { user } = useUserSession();
  const { updateNickname, isSaving, errorMessage } = useUpdateNickname();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const { mutate: deleteAccount, isPending: isDeleting } = useDeleteAccount();

  // opinions and votes for the delete account window
  const { data: publicProfile } = useQuery({
    ...userPublicProfileQueries.bySlug(user?.profileSlug ?? ''),
    enabled: !!user?.profileSlug,
  });

  // after logout or delete the user leaves the cache a moment before the redirect
  if (!user) return null;

  function handleLogout() {
    logout(undefined, {
      onSuccess: () => {
        void navigate({ to: '/' });
        showSuccessToast('Zostałeś wylogowany');
      },
    });
  }

  function handleDeleteAccount() {
    deleteAccount(undefined, {
      onSuccess: () => {
        void navigate({ to: '/' });
        showSuccessToast('Konto zostało usunięte');
      },
      onError: () => showErrorToast('Nie udało się usunąć konta. Spróbuj ponownie'),
    });
  }

  return (
    <AccountLayout>
      <ProfileSection profileSlug={user.profileSlug}>
        <NicknameForm
          errorMessage={errorMessage}
          initialNickname={user.nickname ?? ''}
          isSaving={isSaving}
          onSubmit={updateNickname}
        />
      </ProfileSection>
      <AppearanceSection />
      <PrivacySection />
      <AccountManagementSection
        isDeleting={isDeleting}
        isLoggingOut={isLoggingOut}
        nickname={user.nickname ?? ''}
        onDeleteAccount={handleDeleteAccount}
        onLogout={handleLogout}
        opinionsCount={publicProfile?.opinions ?? null}
        votesCount={publicProfile?.reactions ?? null}
      />
    </AccountLayout>
  );
}
