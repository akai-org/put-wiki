import { useState } from 'react';
import { useUserSession } from '@/features/auth';
import { AppearanceMenu } from '@/components/layout/header/components/AppearanceMenu';
import { AuthAction } from '@/components/layout/header/components/AuthAction';
import { Logo } from '@/components/layout/header/components/Logo';
import { MobileMenu } from '@/components/layout/header/components/MobileMenu';
import { NavLinks } from '@/components/layout/header/components/NavLinks';
import { SearchBar } from '@/components/layout/header/components/SearchBar';
import { cn } from '@/utils';
import { glassSurface, headerRow } from './surface';

export default function Header() {
  // Logged-out visitors only get the logo, the appearance control and the login button.
  const { isLoggedIn } = useUserSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuShown, setIsMenuShown] = useState(false);

  return (
    <header
      aria-label="PUTWiki"
      className={cn(
        glassSurface,
        'sticky top-0 z-50 w-full shadow-glass select-none',
        // The mobile menu carries its own copy of this bar and both are translucent, so the
        // original steps aside for exactly as long as the menu panel is on screen.
        isMenuShown && 'invisible'
      )}
    >
      <div className={cn(headerRow, 'lg:h-22')}>
        <Logo />

        {isLoggedIn ? (
          <>
            <NavLinks className="hidden lg:block" />
            <div className="hidden min-w-0 flex-1 justify-center lg:flex">
              <SearchBar className="max-w-search" />
            </div>
          </>
        ) : null}

        <div className="ml-auto hidden items-center gap-5.5 lg:flex">
          <AppearanceMenu />
          <AuthAction variant="desktop" />
        </div>

        <MobileMenu
          className="ml-auto lg:hidden"
          onOpenChange={setIsMenuOpen}
          onShownChange={setIsMenuShown}
          open={isMenuOpen}
        />
      </div>
    </header>
  );
}
