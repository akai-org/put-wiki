import { User } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/Button';
import { useLogin, useUserSession } from '@/lib/auth';
import { cn } from '@/utils';
import { focusRing } from '../focusRing';

export function AuthAction({
  variant,
  onAction,
}: {
  variant: 'desktop' | 'mobile';
  onAction?: () => void;
}) {
  const { user, isLoggedIn } = useUserSession();
  const { mutate: login } = useLogin();

  if (!isLoggedIn) {
    return (
      <Button
        className={cn(
          'rounded-full border border-border hover:border-foreground hover:bg-transparent hover:text-foreground dark:hover:bg-transparent',
          variant === 'mobile' && 'w-full text-base'
        )}
        onClick={() => {
          login();
          onAction?.();
        }}
        size="lg"
        type="button"
        variant="ghost"
      >
        <User aria-hidden="true" />
        Zaloguj z USOS
      </Button>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground">
          <User aria-hidden="true" className="size-5" />
        </div>
        <span className="text-muted-foreground">Witaj, {user?.nickname}</span>
      </div>
    );
  }

  return (
    <Link
      className={cn(
        'group flex items-center gap-3 rounded-full transition-all hover:opacity-90',
        focusRing
      )}
      to="/"
    >
      <span className="text-sm font-medium whitespace-nowrap text-muted-foreground group-hover:text-foreground">
        Witaj, {user?.nickname}
      </span>
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground transition-colors group-hover:border-foreground">
        <User aria-hidden="true" className="size-5" />
      </div>
    </Link>
  );
}
