import { Link } from '@tanstack/react-router';
import { ShieldCheck } from 'lucide-react';
import AccountSection from './AccountSection';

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
      {/* TODO: no pages for privacy policy and contact yet, so the links are disabled */}
      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
        <li>
          <Link className="text-sm font-semibold underline underline-offset-4" disabled to=".">
            Polityka prywatności i Twoje prawa
          </Link>
        </li>
        <li>
          <Link className="text-sm font-semibold underline underline-offset-4" disabled to=".">
            Kontakt w sprawach danych
          </Link>
        </li>
      </ul>
    </AccountSection>
  );
}
