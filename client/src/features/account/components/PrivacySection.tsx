import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import AccountSection from './AccountSection';

function PrivacyLink({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-2 text-sm font-semibold">
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </span>
  );
}

export default function PrivacySection() {
  return (
    <AccountSection
      icon={<ShieldCheck aria-hidden="true" className="size-5" />}
      id="privacy"
      title="Prywatność i RODO"
    >
      <p className="mt-3 text-sm">
        USOS potwierdza wyłącznie, że możesz korzystać z platformy jako student. PutWiki nie
        otrzymuje imienia, nazwiska ani numeru albumu.
      </p>
      <p className="mt-3 text-sm">
        Przechowujemy pseudonim, Twoje opinie, głosy i ustawienia konta. Używamy ich do działania
        platformy, nie do budowania Twojego profilu akademickiego.
      </p>
      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
        <li>
          <PrivacyLink>Polityka prywatności i Twoje prawa</PrivacyLink>
        </li>
        <li>
          <PrivacyLink>Kontakt w sprawach danych</PrivacyLink>
        </li>
      </ul>
    </AccountSection>
  );
}
