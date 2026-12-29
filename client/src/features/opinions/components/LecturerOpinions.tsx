import { useState } from 'react';
import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { cn, pluralizePl } from '@/utils';
import { opinionQueries } from '../api/opinionQueries';
import { OPINION_COUNT_FORMS } from '../opinionCountForms';
import { DEFAULT_OPINION_FILTERS, type OpinionFilters } from '../schemas/opinionFiltersSchema';
import type { GroupedOpinions, OpinionGroupData } from '../schemas/studentOpinionSchema';
import { OpinionFiltersBar } from './OpinionFiltersBar';
import { OpinionGroup } from './OpinionGroup';
import { OpinionsMessage, OpinionsSkeleton } from './OpinionsState';

export interface LecturerOpinionsProps {
  lecturerSlug: string;
  filters: OpinionFilters;
  onFiltersChange: (filters: OpinionFilters) => void;
}

interface LecturerOpinionGroupProps {
  lecturerSlug: string;
  filters: OpinionFilters;
  group: OpinionGroupData;
}

/** One course group; further opinions are requested only after the user asks for them. */
function LecturerOpinionGroup({ lecturerSlug, filters, group }: LecturerOpinionGroupProps) {
  const { course, opinions, total } = group;
  const [isExpanded, setIsExpanded] = useState(false);
  const more = useInfiniteQuery({
    ...opinionQueries.moreByLecturer(lecturerSlug, course.slug, filters, opinions.length),
    enabled: isExpanded && opinions.length < total,
  });
  const moreOpinions = more.data?.pages.flatMap((page) => page.opinions) ?? [];

  function handleLoadMore() {
    if (!isExpanded) {
      setIsExpanded(true);
    } else if (more.data) {
      void more.fetchNextPage();
    } else {
      void more.refetch();
    }
  }

  return (
    <OpinionGroup
      course={course}
      hasLoadMoreError={more.isError ? !more.isFetching : false}
      isLoadingMore={more.isLoading || more.isFetchingNextPage}
      onLoadMore={handleLoadMore}
      opinions={[...opinions, ...moreOpinions]}
      total={total}
    />
  );
}

interface OpinionsResultProps extends LecturerOpinionsProps {
  data: GroupedOpinions;
}

function OpinionsResult({ data, lecturerSlug, filters, onFiltersChange }: OpinionsResultProps) {
  const hasActiveFilter = filters.academicYear !== '' || filters.classType !== '';

  if (data.total === 0) {
    return hasActiveFilter ? (
      <OpinionsMessage
        action={{
          label: 'Wyczyść filtry',
          onClick: () => onFiltersChange({ ...DEFAULT_OPINION_FILTERS, sort: filters.sort }),
        }}
        description="Zmień rok akademicki lub typ zajęć, żeby zobaczyć inne opinie."
        title="Brak opinii dla wybranych filtrów"
      />
    ) : (
      <OpinionsMessage
        description="Nikt nie opisał jeszcze zajęć tego prowadzącego."
        title="Brak opinii"
      />
    );
  }

  return data.groups.map((group) => (
    <LecturerOpinionGroup
      filters={filters}
      group={group}
      key={`${group.course.slug}-${Object.values(filters).join('-')}`}
      lecturerSlug={lecturerSlug}
    />
  ));
}

export function LecturerOpinions({
  lecturerSlug,
  filters,
  onFiltersChange,
}: LecturerOpinionsProps) {
  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery({
    ...opinionQueries.byLecturer(lecturerSlug, filters),
    placeholderData: keepPreviousData,
  });
  const status = isPending
    ? 'Ładowanie opinii'
    : data && !isPlaceholderData
      ? `Znaleziono: ${pluralizePl(data.total, OPINION_COUNT_FORMS)}`
      : '';

  return (
    <section aria-labelledby="lecturer-opinions-heading" className="flex flex-col gap-4.5">
      <h2
        className="text-section-heading leading-normal font-medium text-on-gradient"
        id="lecturer-opinions-heading"
      >
        Opinie o prowadzonych zajęciach
      </h2>
      <p className="text-compact leading-normal text-on-gradient-soft">
        Każda opinia jest przypisana do przedmiotu i typu zajęć — nie oceniamy osoby poza kontekstem
        dydaktycznym.
      </p>
      <OpinionFiltersBar
        filterOptions={data?.filterOptions}
        filters={filters}
        onChange={onFiltersChange}
      />
      <p className="sr-only" role="status">
        {status}
      </p>

      {isPending ? <OpinionsSkeleton /> : null}
      {isError && !data ? (
        <OpinionsMessage
          action={{ label: 'Spróbuj ponownie', onClick: () => void refetch() }}
          description="Sprawdź połączenie z internetem i spróbuj jeszcze raz."
          role="alert"
          title="Nie udało się wczytać opinii"
        />
      ) : null}
      {data ? (
        <div
          aria-busy={isPlaceholderData}
          className={cn(
            'flex flex-col gap-4.5 transition-opacity',
            isPlaceholderData ? 'opacity-60' : 'opacity-100'
          )}
        >
          <OpinionsResult
            data={data}
            filters={filters}
            lecturerSlug={lecturerSlug}
            onFiltersChange={onFiltersChange}
          />
        </div>
      ) : null}
    </section>
  );
}
