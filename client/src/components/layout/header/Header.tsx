import { useUserSession } from '@/features/auth';
import { AppearanceMenu } from '@/components/layout/header/components/AppearanceMenu';
import { AuthAction } from '@/components/layout/header/components/AuthAction';
import { Logo } from '@/components/layout/header/components/Logo';
import { MobileMenu } from '@/components/layout/header/components/MobileMenu';
import { NavLinks } from '@/components/layout/header/components/NavLinks';
import { SearchBar } from '@/components/layout/header/components/SearchBar';

export default function Header() {
  // Logged-out visitors only get the logo, the appearance control and the login button.
  const { isLoggedIn } = useUserSession();

  return (
    <header
      aria-label="PUTWiki"
      className="sticky top-0 z-50 w-full bg-brand/40 text-foreground shadow-glass backdrop-blur-xl backdrop-saturate-150 select-none"
    >
      <div className="mx-auto flex h-16 w-full max-w-header items-center gap-5.5 px-5 sm:px-8 lg:h-22">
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

        <MobileMenu className="ml-auto lg:hidden" />
      </div>
    </header>
  );
}
