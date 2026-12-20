import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/Badge';
import AccountSection from './AccountSection';

interface ProfileSectionProps {
  profileSlug: string | null;
  children: ReactNode; // nickname form from auth, put here by the route
}

export default function ProfileSection({ profileSlug, children }: ProfileSectionProps) {
  return (
    <AccountSection
      badge={<Badge>USOS · zweryfikowano</Badge>}
      id="profile"
      title="Profil i pseudonim"
    >
      <p className="mt-2 text-sm">
        Inni studenci widzą tylko Twój pseudonim, karmę i opublikowane opinie. To nie jest Twoja
        tożsamość uczelniana.
      </p>
      {children}
      {profileSlug ? (
        <Link
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
          params={{ slug: profileSlug }}
          to="/profiles/$slug"
        >
          Zobacz swój profil publiczny
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </AccountSection>
  );
}
