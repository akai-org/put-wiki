import type { ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useLogout } from '@/lib/auth';
import { showToast } from '@/utils/showToasts';
import AccountSection from './AccountSection';
import DeleteAccountDialog from './DeleteAccountDialog';

interface ManagementRowProps {
  title: string;
  description: string;
  isDanger?: boolean;
  children: ReactNode;
}

function ManagementRow({ title, description, isDanger = false, children }: ManagementRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-5 first:pt-0 last:pb-0">
      <div className="min-w-64 flex-1">
        <p className={isDanger ? 'font-semibold text-danger' : undefined}>{title}</p>
        <p className="mt-1 text-sm text-surface-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function AccountManagementSection() {
  const navigate = useNavigate();
  const { mutate: logout, isPending } = useLogout();
  const { showSuccessToast } = showToast();

  function handleLogout() {
    logout(undefined, {
      onSuccess: () => {
        void navigate({ to: '/' });
        showSuccessToast('Zostałeś wylogowany');
      },
    });
  }

  return (
    <AccountSection id="account-management" isTitleHidden title="Zarządzanie kontem">
      <div className="flex flex-col divide-y divide-surface-border">
        <ManagementRow
          description="Twoje opinie pozostaną na platformie."
          title="Zakończ sesję na tym urządzeniu"
        >
          <Button
            className="h-10.75 bg-surface-action px-6 text-surface-action-foreground hover:bg-surface-action/90"
            disabled={isPending}
            onClick={handleLogout}
            type="button"
          >
            <LogOut aria-hidden="true" />
            Wyloguj się
          </Button>
        </ManagementRow>
        <ManagementRow
          description="To działanie jest nieodwracalne. Przed usunięciem poprosimy o potwierdzenie."
          isDanger
          title="Trwałe usunięcie konta"
        >
          <DeleteAccountDialog />
        </ManagementRow>
      </div>
    </AccountSection>
  );
}
