import type { ReactNode } from 'react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import AccountSection from './AccountSection';
import DeleteAccountDialog from './DeleteAccountDialog';

interface ManagementRowProps {
  title: string;
  description: string;
  isTitleBold?: boolean;
  children: ReactNode;
}

function ManagementRow({ title, description, isTitleBold = false, children }: ManagementRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-5 first:pt-0 last:pb-0">
      <div className="min-w-64 flex-1">
        <p className={isTitleBold ? 'font-semibold' : undefined}>{title}</p>
        <p className="mt-1 text-sm">{description}</p>
      </div>
      {children}
    </div>
  );
}

interface AccountManagementSectionProps {
  nickname: string;
  opinionsCount: number | null;
  votesCount: number | null;
  isLoggingOut: boolean;
  isDeleting: boolean;
  onLogout: () => void;
  onDeleteAccount: () => void;
}

export default function AccountManagementSection({
  nickname,
  opinionsCount,
  votesCount,
  isLoggingOut,
  isDeleting,
  onLogout,
  onDeleteAccount,
}: AccountManagementSectionProps) {
  return (
    <AccountSection id="account-management" isTitleHidden title="Zarządzanie kontem">
      <div className="flex flex-col divide-y divide-border">
        <ManagementRow
          description="Twoje opinie pozostaną na platformie."
          title="Zakończ sesję na tym urządzeniu"
        >
          <Button
            className="h-10.75 px-6"
            disabled={isLoggingOut}
            onClick={onLogout}
            type="button"
            variant="outline"
          >
            <LogOut aria-hidden="true" />
            Wyloguj się
          </Button>
        </ManagementRow>
        <ManagementRow
          description="To działanie jest nieodwracalne. Przed usunięciem pokażemy podsumowanie danych i poprosimy o potwierdzenie."
          isTitleBold
          title="Trwałe usunięcie konta"
        >
          <DeleteAccountDialog
            isDeleting={isDeleting}
            nickname={nickname}
            onConfirm={onDeleteAccount}
            opinionsCount={opinionsCount}
            votesCount={votesCount}
          />
        </ManagementRow>
      </div>
    </AccountSection>
  );
}
