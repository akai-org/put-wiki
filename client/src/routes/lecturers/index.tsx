import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { CatalogFiltersCard, FilterSelect, SearchField } from '@/components/filters';
import { LecturersList } from '@/features/lecturers';
import { LecturersCatalogPending } from './-LecturersCatalogPending';
import { LecturersPagination } from './-LecturersPagination';
import { PAGE_SIZE, SORTED_LECTURERS } from './-mockLecturers';
import {
  CLASS_TYPE_OPTIONS,
  DEGREE_OPTIONS,
  FIELD_OPTIONS,
  LECTURERS_DEFAULT_SEARCH,
  lecturersSearchSchema,
  type LecturersSearch,
} from './-searchSchema';

export const Route = createFileRoute('/lecturers/')({
  validateSearch: lecturersSearchSchema,
  search: {
    middlewares: [stripSearchParams(LECTURERS_DEFAULT_SEARCH)],
  },
  component: LecturersCatalogPage,
  pendingComponent: LecturersCatalogPending,
});

function LecturersCatalogPage() {
  const { q, field, degree, classType, page } = Route.useSearch();
  const navigate = Route.useNavigate();

  function updateSearch(
    updates: Partial<LecturersSearch>,
    options: { resetPage?: boolean; replace?: boolean } = {}
  ) {
    const { resetPage = true, replace = false } = options;

    void navigate({
      replace,
      search: (prev) => ({
        ...prev,
        ...updates,
        ...(resetPage ? { page: LECTURERS_DEFAULT_SEARCH.page } : {}),
      }),
    });
  }

  function handleResetFilters() {
    void navigate({ search: LECTURERS_DEFAULT_SEARCH });
  }

  const totalPages = Math.max(1, Math.ceil(SORTED_LECTURERS.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedLecturers = SORTED_LECTURERS.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl font-normal tracking-normal text-foreground md:text-5xl">
          Katalog prowadzących
        </h1>
        <p className="text-sm text-foreground/85 md:text-base">
          Znajdź prowadzącego po nazwie, kierunku, stopniu studiów lub typie zajęć. Każdy wpis
          prowadzi do pełnego profilu z prowadzonymi przedmiotami i opiniami studentów.
        </p>
      </header>

      <CatalogFiltersCard resultsCount={SORTED_LECTURERS.length}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <SearchField
            className="md:col-span-2 lg:col-span-2"
            id="lecturers-search"
            label="Szukaj po nazwie"
            onChange={(nextQuery) => updateSearch({ q: nextQuery }, { replace: true })}
            placeholder="Imię i nazwisko prowadzącego"
            value={q}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="lecturers-field"
            label="Kierunek"
            onChange={(nextField) => updateSearch({ field: nextField as LecturersSearch['field'] })}
            options={[...FIELD_OPTIONS]}
            placeholder="Wybierz kierunek"
            value={field}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="lecturers-degree"
            label="Stopień"
            onChange={(nextDegree) =>
              updateSearch({ degree: nextDegree as LecturersSearch['degree'] })
            }
            options={[...DEGREE_OPTIONS]}
            placeholder="Wybierz stopień"
            value={degree}
          />
          <FilterSelect
            allOptionLabel="Wszystkie"
            id="lecturers-class-type"
            label="Typ zajęć"
            onChange={(nextClassType) =>
              updateSearch({ classType: nextClassType as LecturersSearch['classType'] })
            }
            options={[...CLASS_TYPE_OPTIONS]}
            placeholder="Wybierz typ zajęć"
            value={classType}
          />
        </div>
      </CatalogFiltersCard>

      <LecturersList lecturers={paginatedLecturers} onResetFilters={handleResetFilters} />

      <LecturersPagination currentPage={safePage} totalPages={totalPages} />
    </div>
  );
}
