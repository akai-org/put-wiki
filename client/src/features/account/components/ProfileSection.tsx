import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { queries } from '@/lib/auth';
import AccountSection from './AccountSection';
import NicknameForm from './NicknameForm';

export default function ProfileSection() {
  const { data: user } = useSuspenseQuery(queries.user());

  return (
    <AccountSection id="profile" title="Profil i pseudonim">
      <NicknameForm />
      {user?.profileSlug ? (
        <Link
          className="mt-5 inline-block text-sm font-semibold text-surface-action underline underline-offset-4"
          params={{ slug: user.profileSlug }}
          to="/profiles/$slug"
        >
          Zobacz swój profil publiczny
        </Link>
      ) : null}
    </AccountSection>
  );
}
