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
      <div className="flex flex-col divide-y divide-border">
        <ManagementRow
          description="Twoje opinie pozostaną na platformie."
          title="Zakończ sesję na tym urządzeniu"
        >
          <Button
            className="h-10.75 px-6"
            disabled={isPending}
            onClick={handleLogout}
            type="button"
            variant="outline"
          >
            <LogOut aria-hidden="true" />
            Wyloguj się
          </Button>
        </ManagementRow>
        <ManagementRow
          description="To działanie jest nieodwracalne. Przed usunięciem poprosimy o potwierdzenie."
          isTitleBold
          title="Trwałe usunięcie konta"
        >
          <DeleteAccountDialog />
        </ManagementRow>
      </div>
    </AccountSection>
  );
}
