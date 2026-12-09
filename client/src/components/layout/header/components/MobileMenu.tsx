import { useEffect, useLayoutEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useUserSession } from '@/features/auth';
import { cn } from '@/utils';
import { focusRing } from '../focusRing';
import { glassSurface, headerRow } from '../surface';
import { AppearanceMenu } from './AppearanceMenu';
import { AuthAction } from './AuthAction';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { SearchBar } from './SearchBar';

/** Tailwind's `lg` breakpoint, where the bar itself shows everything the menu holds. */
const DESKTOP_QUERY = '(min-width: 64rem)';

const iconButtonClassName = cn(
  'flex size-10 items-center justify-center rounded-sm text-foreground transition-opacity hover:opacity-85',
  focusRing
);

// Parts of the panel follow its data-state (the `group`): they transition in from their
// `starting:` style when the panel mounts, and back out while it collapses. Opening is a little
// slower than closing, like the panel itself (animate-header-menu-in / -out).
const followsPanel = cn(
  'transition duration-300 ease-out motion-reduce:transition-none',
  'group-data-[state=closed]:delay-0 group-data-[state=closed]:duration-150 group-data-[state=closed]:ease-in'
);

/** The X turns in over the hamburger, and back, so the panel ends exactly like the bar. */
const menuIconClassName = cn(
  followsPanel,
  'absolute size-6 rotate-90 opacity-0 starting:rotate-0 starting:opacity-100',
  'group-data-[state=closed]:rotate-0 group-data-[state=closed]:opacity-100'
);
const closeIconClassName = cn(
  followsPanel,
  'size-6 starting:-rotate-90 starting:opacity-0',
  'group-data-[state=closed]:-rotate-90 group-data-[state=closed]:opacity-0'
);

/** Menu sections slide in one after another while the panel unfolds, and fade out together. */
const sectionClassName = cn(
  followsPanel,
  'group-data-[state=closed]:opacity-0 starting:-translate-y-2 starting:opacity-0'
);

export function MobileMenu({
  open,
  onOpenChange,
  onShownChange,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** True while the panel is on screen, from opening until its closing animation has ended. */
  onShownChange: (shown: boolean) => void;
  className?: string;
}) {
  const { isLoggedIn } = useUserSession();
  const close = () => onOpenChange(false);

  // Widening the window past the breakpoint hides the menu, so close it instead of leaving
  // the header hidden behind a menu nobody can see. Only a change counts: the trigger is
  // hidden on desktop, so the menu can only have been opened on a narrow window.
  useEffect(() => {
    if (!open || typeof window.matchMedia !== 'function') return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) onOpenChange(false);
    };

    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open, onOpenChange]);

  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      <Dialog.Trigger asChild>
        <button
          aria-label="Otwórz menu"
          className={cn(iconButtonClassName, className)}
          type="button"
        >
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        {/*
          One glass surface that grows down out of the bar: the first row is a copy of the bar,
          the second row unfolds from 0fr to 1fr. There is no overlay underneath, so the glass
          is as see-through as on desktop; the page around it is dimmed by the panel's own
          spread shadow, which never paints under the panel.
        */}
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(
            glassSurface,
            'group fixed inset-x-0 top-0 z-50 grid max-h-dvh header-menu-panel rounded-b-2xl select-none lg:hidden',
            'data-[state=closed]:animate-header-menu-out data-[state=open]:animate-header-menu-in motion-reduce:animate-none'
          )}
        >
          <ShownSignal onShownChange={onShownChange} />
          <Dialog.Title className="sr-only">Menu nawigacyjne</Dialog.Title>

          <div className={headerRow}>
            <Logo onNavigate={close} />
            {/* Sits exactly where the bar's hamburger is. */}
            <Dialog.Close
              aria-label="Zamknij menu"
              className={cn(iconButtonClassName, 'relative ml-auto')}
            >
              <Menu aria-hidden="true" className={menuIconClassName} />
              <X aria-hidden="true" className={closeIconClassName} />
            </Dialog.Close>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain">
            <MenuItems isLoggedIn={isLoggedIn} onNavigate={close} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * Reports the panel's lifetime. Radix keeps the content mounted until its closing animation has
 * finished, so mount and unmount mark exactly when the panel covers the bar. Layout effects run
 * before the browser paints, so the bar never shows twice or goes missing for a frame.
 */
function ShownSignal({ onShownChange }: { onShownChange: (shown: boolean) => void }) {
  useLayoutEffect(() => {
    onShownChange(true);
    return () => onShownChange(false);
  }, [onShownChange]);

  return null;
}

function MenuItems({ isLoggedIn, onNavigate }: { isLoggedIn: boolean; onNavigate: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-header flex-col gap-5 px-5 pt-2 pb-6 sm:px-8">
      {isLoggedIn ? (
        <>
          <NavLinks
            className={cn(sectionClassName, 'delay-75')}
            onNavigate={onNavigate}
            orientation="vertical"
          />
          <SearchBar className={cn(sectionClassName, 'delay-150')} />
        </>
      ) : null}

      <div
        className={cn(
          sectionClassName,
          'flex items-center gap-4',
          isLoggedIn ? 'border-t border-foreground/15 pt-4 delay-200' : 'delay-75'
        )}
      >
        <AppearanceMenu />
        <div className="flex flex-1 justify-end">
          <AuthAction onAction={onNavigate} variant="mobile" />
        </div>
      </div>
    </div>
  );
}
