import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/Button';
import { pluralizePl } from '@/utils';
import { OPINION_COUNT_FORMS } from '../opinionCountForms';
import type { OpinionGroupData, StudentOpinion } from '../schemas/studentOpinionSchema';
import { OpinionCard } from './OpinionCard';

export interface OpinionGroupProps {
  course: OpinionGroupData['course'];
  total: number;
  opinions: StudentOpinion[];
  isLoadingMore?: boolean;
  hasLoadMoreError?: boolean;
  onLoadMore: () => void;
}

export function OpinionGroup({
  course,
  total,
  opinions,
  isLoadingMore = false,
  hasLoadMoreError = false,
  onLoadMore,
}: OpinionGroupProps) {
  const { slug, name, fieldOfStudy, degree, semester, mode } = course;
  const headingId = `opinion-group-${slug}`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-4 pt-3.5">
        <h3
          className="min-w-0 text-lg leading-normal font-bold wrap-break-word text-on-gradient"
          id={headingId}
        >
          <Link
            className="rounded-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            params={{ slug }}
            to="/courses/$slug"
          >
            {name}
          </Link>
        </h3>
        <span className="shrink-0 text-xs leading-normal text-on-gradient">
          {pluralizePl(total, OPINION_COUNT_FORMS)}
        </span>
      </div>
      <p className="text-xs leading-normal text-on-gradient-context">
        {[fieldOfStudy, degree, `semestr ${semester}`, mode].join(' · ')}
      </p>

      <ul className="flex flex-col gap-3.5">
        {opinions.map((opinion) => (
          <li key={opinion.id}>
            <OpinionCard opinion={opinion} />
          </li>
        ))}
      </ul>

      {hasLoadMoreError ? (
        <p className="text-sm text-on-gradient" role="alert">
          Nie udało się wczytać kolejnych opinii. Spróbuj ponownie.
        </p>
      ) : null}
      {opinions.length < total ? (
        <Button
          aria-disabled={isLoadingMore}
          className="self-center rounded-field border border-content-border bg-surface text-content-accent hover:bg-content-accent-soft"
          onClick={isLoadingMore ? undefined : onLoadMore}
          size="lg"
          type="button"
        >
          {isLoadingMore ? 'Wczytywanie…' : 'Pokaż kolejne opinie'}
          <span className="sr-only">: {name}</span>
        </Button>
      ) : null}
    </section>
  );
}
