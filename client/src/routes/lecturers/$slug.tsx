import { createFileRoute, Navigate, redirect, stripSearchParams } from '@tanstack/react-router';
import { queries as authQueries, useUserSession } from '@/features/auth';
import { lecturerQueries } from '@/features/lecturers';
import {
  DEFAULT_OPINION_FILTERS,
  opinionFiltersSchema,
  opinionQueries,
  type OpinionFilters,
} from '@/features/opinions';
import throwRouteError from '@/utils/throwRouteError';
import { LecturerProfile } from './-LecturerProfile';
import { LecturerProfilePending } from './-LecturerProfilePending';

export const Route = createFileRoute('/lecturers/$slug')({
  validateSearch: opinionFiltersSchema,
  search: {
    middlewares: [stripSearchParams(DEFAULT_OPINION_FILTERS)],
  },
  // Lecturer profiles are available to logged-in users only.
  loaderDeps: ({ search }) => search,
  beforeLoad: async ({ context: { queryClient } }) => {
    const user = await queryClient.query(authQueries.user());
    if (!user) throw redirect({ to: '/' });
  },
  loader: async ({ context: { queryClient }, params: { slug }, deps: filters }) => {
    // Not awaited: the opinions section has its own loading and error states.
    void queryClient.prefetchQuery(opinionQueries.byLecturer(slug, filters));

    try {
      await Promise.all([
        queryClient.query(lecturerQueries.bySlug(slug)),
        queryClient.query(lecturerQueries.courses(slug)),
      ]);
    } catch (error) {
      throwRouteError(error);
    }
  },
  component: LecturerPage,
  pendingComponent: LecturerProfilePending,
});

function LecturerPage() {
  const { slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const { isLoggedIn, isLoading } = useUserSession();

  // The session can also end while the page is open.
  if (!isLoggedIn && !isLoading) {
    return <Navigate to="/" />;
  }

  function handleFiltersChange(nextFilters: OpinionFilters) {
    void navigate({ search: nextFilters, resetScroll: false });
  }

  return <LecturerProfile filters={filters} onFiltersChange={handleFiltersChange} slug={slug} />;
}
