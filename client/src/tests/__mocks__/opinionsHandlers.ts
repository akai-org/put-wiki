import { http, HttpResponse } from 'msw/http';
import type {
  GroupedOpinions,
  OpinionGroupData,
  OpinionVote,
  StudentOpinion,
} from '@/features/opinions';
import { CLASS_TYPES } from '@/schemas/classType';
import { mockUser } from './currentUserHandlers';
import { lecturerCoursesMock, lecturerMock } from './lecturersHandlers';

/** Number of opinions of a group returned at first, and with every "show more". */
const INITIAL_GROUP_SIZE = 2;
const MORE_PAGE_SIZE = 5;

const [algorithms, programming] = lecturerCoursesMock;
const lecturerName = `${lecturerMock.baseInfo.title} ${lecturerMock.baseInfo.name}`;

const NICKNAMES = ['kawa_i_kod', 'riki tiki', 'nocny-kompilator', 'bitowa_sowa', 'Zuzia'];
const CONTENTS = [
  'Zadania są wymagające, ale dobrze przygotowują do kolokwium. Warto przychodzić na laboratoria z przejrzanym materiałem z wykładu.',
  'Tempo jest szybkie. Najwięcej dało mi samodzielne pisanie struktur od zera, zamiast korzystania z gotowych bibliotek.',
  'Jasne kryteria oceniania i sprawna informacja zwrotna do sprawozdań. Na początku semestru jest spokojnie, potem robi się gęsto.',
  'Dobrze dobrane przykłady. Przydałoby się więcej czasu na zadania z grafów, bo tam większość grupy miała problemy.',
];

function createGeneratedOpinion(index: number): StudentOpinion {
  const year = 2024 - (index % 3);
  const month = String((index % 6) + 1).padStart(2, '0');
  const day = String(((index * 7) % 27) + 1).padStart(2, '0');

  return {
    id: `opinion-asd-${index}`,
    authorNickname: NICKNAMES[index % NICKNAMES.length],
    createdAt: `${year + 1}-${month}-${day}`,
    content: CONTENTS[index % CONTENTS.length],
    courseSlug: algorithms.slug,
    classType: index % 4 === 3 ? 'wyklad' : 'laboratorium',
    lecturerName,
    academicYear: `${year}/${String(year + 1).slice(2)}`,
    votes: { helpful: (index * 5) % 23, unhelpful: index % 4, own: null },
    isOwn: false,
  };
}

function createInitialOpinions(): StudentOpinion[] {
  return [
    {
      id: 'opinion-asd-own',
      authorNickname: mockUser.nickname,
      createdAt: '2025-06-28',
      content:
        'Laboratoria są dobrze zorganizowane, a zadania rosną w trudności razem z materiałem. Najlepiej zacząć projekt wcześniej, bo pod koniec semestru terminy się nakładają.',
      courseSlug: algorithms.slug,
      classType: 'laboratorium',
      lecturerName,
      academicYear: '2024/25',
      votes: { helpful: 24, unhelpful: 3, own: null },
      isOwn: true,
    },
    ...Array.from({ length: 31 }, (_, index) => createGeneratedOpinion(index)),
    {
      id: 'opinion-programming-own',
      authorNickname: mockUser.nickname,
      createdAt: '2025-02-04',
      content:
        'Dobry start dla osób, które wcześniej nie programowały. Krótkie zadania co tydzień pomagają utrzymać regularność, a uwagi do kodu są konkretne i od razu wiadomo, co poprawić.',
      courseSlug: programming.slug,
      classType: 'laboratorium',
      lecturerName,
      academicYear: '2024/25',
      votes: { helpful: 18, unhelpful: 2, own: 'helpful' },
      isOwn: true,
    },
  ];
}

let opinions = createInitialOpinions();

/** Votes and deletions change the mock in memory; call this between tests. */
export function resetMockOpinions() {
  opinions = createInitialOpinions();
}

function compareBy(sort: string | null) {
  return (a: StudentOpinion, b: StudentOpinion) => {
    if (sort === 'najstarsze') return a.createdAt.localeCompare(b.createdAt);
    if (sort === 'najbardziej-pomocne') return b.votes.helpful - a.votes.helpful;
    return b.createdAt.localeCompare(a.createdAt);
  };
}

function getLecturerOpinions(lecturerSlug: string) {
  return lecturerSlug === lecturerMock.slug ? opinions : [];
}

function findOpinions(lecturerSlug: string, searchParams: URLSearchParams) {
  const academicYear = searchParams.get('academicYear');
  const classType = searchParams.get('classType');

  return getLecturerOpinions(lecturerSlug)
    .filter((opinion) => !academicYear || opinion.academicYear === academicYear)
    .filter((opinion) => !classType || opinion.classType === classType)
    .sort(compareBy(searchParams.get('sort')));
}

function createGroup(
  courseSlug: string,
  matching: StudentOpinion[],
  start: number,
  size: number
): OpinionGroupData | null {
  const course = lecturerCoursesMock.find(({ slug }) => slug === courseSlug);
  if (!course) return null;

  const { slug, name, fieldOfStudy, degree, semester, mode } = course;
  const inCourse = matching.filter((opinion) => opinion.courseSlug === courseSlug);

  return {
    course: { slug, name, fieldOfStudy, degree, semester, mode },
    total: inCourse.length,
    opinions: inCourse.slice(start, start + size),
  };
}

const notFoundResponse = () => HttpResponse.json({ message: 'Not found' }, { status: 404 });

export const opinionsHandlers = [
  http.get<{ slug: string }>('/api/lecturers/:slug/opinions', ({ params, request }) => {
    const available = getLecturerOpinions(params.slug);
    const matching = findOpinions(params.slug, new URL(request.url).searchParams);
    const response: GroupedOpinions = {
      total: matching.length,
      filterOptions: {
        academicYears: [...new Set(available.map(({ academicYear }) => academicYear))]
          .sort()
          .reverse(),
        classTypes: CLASS_TYPES.filter((type) =>
          available.some(({ classType }) => classType === type)
        ),
      },
      groups: lecturerCoursesMock
        .map(({ slug }) => createGroup(slug, matching, 0, INITIAL_GROUP_SIZE))
        .filter((group) => group !== null)
        .filter((group) => group.total > 0),
    };

    return HttpResponse.json(response);
  }),

  http.get<{ slug: string; courseSlug: string }>(
    '/api/lecturers/:slug/courses/:courseSlug/opinions',
    ({ params, request }) => {
      const { searchParams } = new URL(request.url);
      const offset = Number(searchParams.get('offset') ?? 0);
      const matching = findOpinions(params.slug, searchParams);
      const group = createGroup(params.courseSlug, matching, offset, MORE_PAGE_SIZE);

      return group ? HttpResponse.json(group) : notFoundResponse();
    }
  ),

  http.put<{ id: string }, { vote: OpinionVote | null }>(
    '/api/opinions/:id/vote',
    async ({ params, request }) => {
      const { vote } = await request.json();
      const opinion = opinions.find(({ id }) => id === params.id);
      if (!opinion) return notFoundResponse();

      const { own, ...counts } = opinion.votes;
      if (own) counts[own] -= 1;
      if (vote) counts[vote] += 1;
      opinions = opinions.map((item) =>
        item.id === params.id ? { ...item, votes: { ...counts, own: vote } } : item
      );

      return new HttpResponse(null, { status: 204 });
    }
  ),

  http.post<{ id: string }>('/api/opinions/:id/reports', ({ params }) =>
    opinions.some(({ id }) => id === params.id)
      ? new HttpResponse(null, { status: 204 })
      : notFoundResponse()
  ),

  http.delete<{ id: string }>('/api/opinions/:id', ({ params }) => {
    const opinion = opinions.find(({ id }) => id === params.id);
    if (!opinion) return notFoundResponse();
    if (!opinion.isOwn) return HttpResponse.json({ message: 'Forbidden' }, { status: 403 });

    opinions = opinions.filter(({ id }) => id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
