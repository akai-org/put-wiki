import type { ReactNode } from 'react';
import AccountNav from './AccountNav';

interface AccountLayoutProps {
  children: ReactNode;
}

export default function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="w-full max-w-360 px-4 pt-10.5 pb-14 md:px-20">
      <header className="mb-8">
        <h1 className="font-serif text-4xl font-normal tracking-normal">Moje konto</h1>
        <p className="mt-2 text-foreground/85">
          Ustaw swój pseudonim, wygląd aplikacji i sprawdź, jak chronimy Twoją prywatność.
        </p>
      </header>

      <div className="flex flex-col gap-10 md:flex-row">
        <AccountNav />
        <div className="flex flex-1 flex-col gap-6">{children}</div>
      </div>
    </div>
  );
}
