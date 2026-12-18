import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { CatalogFiltersCard, type CatalogFilterConfig } from '@/components/filters';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';
import {
  LecturerCardSkeleton,
  LecturersList,
  sortLecturersByLastName,
  type LecturerCatalogItem,
} from '@/features/lecturers';

const lecturersSearchSchema = z.object({
  q: z.string().catch(''),
  field: z.string().catch(''),
  degree: z.string().catch(''),
  classType: z.string().catch(''),
  page: z.coerce.number().int().min(1).catch(1),
});

type LecturersSearch = z.infer<typeof lecturersSearchSchema>;

export const Route = createFileRoute('/lecturers/')({
  validateSearch: (search) => lecturersSearchSchema.parse(search),
  component: LecturersCatalogPage,
  pendingComponent: LecturersCatalogPending,
});

const PAGE_SIZE = 4;

const FIELD_OPTIONS = [
  { value: 'informatyka', label: 'Informatyka' },
  { value: 'sztuczna-inteligencja', label: 'Sztuczna inteligencja' },
  { value: 'automatyka', label: 'Automatyka i robotyka' },
];

const DEGREE_OPTIONS = [
  { value: 'i-stopien', label: 'I stopień' },
  { value: 'ii-stopien', label: 'II stopień' },
];

const CLASS_TYPE_OPTIONS = [
  { value: 'wyklad', label: 'wykład' },
  { value: 'cwiczenia', label: 'ćwiczenia' },
  { value: 'laboratorium', label: 'laboratorium' },
  { value: 'projekt', label: 'projekt' },
];

const SAMPLE_LECTURERS: LecturerCatalogItem[] = [
  {
    slug: 'jan-kowalski',
    title: 'prof. dr hab. inż.',
    name: 'Jan Kowalski',
    photoUrl: null,
    description:
      'Zajmuje się algorytmiką i dydaktyką programowania. Na zajęciach stawia na samodzielne rozwiązywanie problemów i czytelny kod.',
    interests: ['Algorytmika', 'Programowanie'],
    coursesCount: 2,
  },
  {
    slug: 'adam-lesicki',
    title: 'dr inż.',
    name: 'Adam Lesicki',
    photoUrl: null,
    description:
      'Specjalizuje się w algorytmach, strukturach danych i złożoności obliczeniowej. W prowadzeniu zajęć kładzie nacisk na klarowne wyjaśnienia i praktyczne zastosowania.',
    interests: ['Algorytmy', 'Struktury danych'],
    coursesCount: 1,
  },
  {
    slug: 'marta-kowalska',
    title: 'dr inż.',
    name: 'Marta Kowalska',
    photoUrl: null,
    description:
      'Prowadzi zajęcia z systemów operacyjnych, sieci komputerowych i bezpieczeństwa. Stawia na praktyczne ćwiczenia i rozwiązywanie realnych problemów.',
    interests: ['Systemy operacyjne', 'Sieci komputerowe'],
    coursesCount: 3,
  },
  {
    slug: 'pawel-szymanski',
    title: 'dr inż.',
    name: 'Paweł Szymański',
    photoUrl: null,
    description:
      'Specjalizuje się w bazach danych, modelowaniu danych i projektowaniu systemów informacyjnych. Wskazuje studentom, jak budować czytelne i wydajne rozwiązania.',
    interests: ['Bazy danych', 'Projektowanie systemów'],
    coursesCount: 2,
  },
  {
    slug: 'anna-nowak',
    title: 'dr hab. inż.',
    name: 'Anna Nowak',
    photoUrl: null,
    description:
      'Prowadzi wykłady i laboratoria z uczenia maszynowego oraz analizy danych. Zachęca studentów do eksperymentowania na realnych zbiorach danych.',
    interests: ['Uczenie maszynowe', 'Analiza danych', 'Python'],
    coursesCount: 4,
  },
  {
    slug: 'tomasz-zielinski',
    title: 'mgr inż.',
    name: 'Tomasz Zieliński',
    photoUrl: null,
    description:
      'Skupia się na tworzeniu aplikacji webowych, testowaniu automatycznym i architekturze frontendu. Na laboratoriach pracuje w oparciu o code review.',
    interests: ['Frontend', 'TypeScript', 'Testowanie'],
    coursesCount: 2,
  },
  {
    slug: 'katarzyna-wisniewska',
    title: 'dr inż.',
    name: 'Katarzyna Wiśniewska',
    photoUrl: null,
    description:
      'Zajmuje się grafiką komputerową, wizją maszynową oraz przetwarzaniem obrazów. Stawia na projekty zespołowe i praktyczne zastosowania matematyki.',
    interests: ['Grafika komputerowa', 'Wizja maszynowa'],
    coursesCount: 3,
  },
  {
    slug: 'lukasz-dabrowski',
    title: 'dr inż.',
    name: 'Łukasz Dąbrowski',
    photoUrl: null,
    description:
      'Prowadzi zajęcia z kryptografii, bezpieczeństwa sieciowego i systemów rozproszonych. Łączy solidne podstawy teoretyczne z praktycznymi studiami przypadków.',
    interests: ['Kryptografia', 'Bezpieczeństwo', 'Systemy rozproszone'],
    coursesCount: 5,
  },
];

const SORTED_LECTURERS = sortLecturersByLastName(SAMPLE_LECTURERS);

function LecturersCatalogPending() {
  return (
    <div
      aria-busy="true"
      aria-label="Ładowanie katalogu prowadzących"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-8"
    >
      {Array.from({ length: PAGE_SIZE }, (_, index) => (
        <LecturerCardSkeleton key={`catalog-pending-skeleton-${index}`} />
      ))}
    </div>
  );
}

interface LecturersPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function LecturersPagination({ currentPage, totalPages, onPageChange }: LecturersPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <Pagination className="pt-2">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            aria-disabled={isFirstPage}
            className={isFirstPage ? 'pointer-events-none opacity-50' : undefined}
            href={`?page=${Math.max(1, currentPage - 1)}`}
            onClick={(event) => {
              event.preventDefault();
              if (!isFirstPage) {
                onPageChange(currentPage - 1);
              }
            }}
            tabIndex={isFirstPage ? -1 : undefined}
          />
        </PaginationItem>

        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              isActive={page === currentPage}
              onClick={(event) => {
                event.preventDefault();
                onPageChange(page);
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            aria-disabled={isLastPage}
            className={isLastPage ? 'pointer-events-none opacity-50' : undefined}
            href={`?page=${Math.min(totalPages, currentPage + 1)}`}
            onClick={(event) => {
              event.preventDefault();
              if (!isLastPage) {
                onPageChange(currentPage + 1);
              }
            }}
            tabIndex={isLastPage ? -1 : undefined}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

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
        ...(resetPage ? { page: 1 } : {}),
      }),
    });
  }

  function handleResetFilters() {
    void navigate({
      search: {
        q: '',
        field: '',
        degree: '',
        classType: '',
        page: 1,
      },
    });
  }

  const totalPages = Math.max(1, Math.ceil(SORTED_LECTURERS.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedLecturers = SORTED_LECTURERS.slice(startIndex, startIndex + PAGE_SIZE);

  const filters: CatalogFilterConfig[] = [
    {
      id: 'lecturers-field',
      label: 'Kierunek',
      value: field,
      onChange: (nextField) => updateSearch({ field: nextField }),
      options: FIELD_OPTIONS,
      placeholder: 'Wybierz kierunek',
      allOptionLabel: 'Wszystkie',
    },
    {
      id: 'lecturers-degree',
      label: 'Stopień',
      value: degree,
      onChange: (nextDegree) => updateSearch({ degree: nextDegree }),
      options: DEGREE_OPTIONS,
      placeholder: 'Wybierz stopień',
      allOptionLabel: 'Wszystkie',
    },
    {
      id: 'lecturers-class-type',
      label: 'Typ zajęć',
      value: classType,
      onChange: (nextClassType) => updateSearch({ classType: nextClassType }),
      options: CLASS_TYPE_OPTIONS,
      placeholder: 'Wybierz typ zajęć',
      allOptionLabel: 'Wszystkie',
    },
  ];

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

      <CatalogFiltersCard
        filters={filters}
        onSearchChange={(nextQuery) => updateSearch({ q: nextQuery }, { replace: true })}
        resultsCount={SORTED_LECTURERS.length}
        searchId="lecturers-search"
        searchLabel="Szukaj po nazwie"
        searchPlaceholder="Imię i nazwisko prowadzącego"
        searchValue={q}
      />

      <LecturersList lecturers={paginatedLecturers} onResetFilters={handleResetFilters} />

      <LecturersPagination
        currentPage={safePage}
        onPageChange={(nextPage) => updateSearch({ page: nextPage }, { resetPage: false })}
        totalPages={totalPages}
      />
    </div>
  );
}
