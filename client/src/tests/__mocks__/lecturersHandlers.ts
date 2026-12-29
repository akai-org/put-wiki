import { http, HttpResponse } from 'msw/http';
import type { Lecturer } from '@/features/lecturers/schemas/lecturerSchema';
import type { LecturerCourse } from '@/features/lecturers/schemas/lecturerCourseSchema';

export const lecturerMock: Lecturer = {
  id: '0197a3c2-5f1e-7c4b-9d3a-2b6f8e1c4a70',
  slug: 'jan-kowalski',
  baseInfo: {
    title: 'prof. dr hab. inż.',
    name: 'Jan Kowalski',
    photoUrl: null,
    fieldOfStudy: 'Informatyka',
    areas: ['Algorytmika', 'Programowanie'],
  },
  contactInfo: {
    place: 'ul. Przykładowa 2, pok. 1.23',
    officeHours: 'wtorek, 11:45–13:15',
    email: 'jan.kowalski@example.com',
    staffDirectoryUrl: 'https://put.poznan.pl',
  },
};

/** Lecturer without contact data, course ratings and opinions. */
export const sparseLecturerMock: Lecturer = {
  id: '0197a3c2-5f1e-7c4b-9d3a-2b6f8e1c4a71',
  slug: 'adam-lesicki',
  baseInfo: {
    title: 'dr inż.',
    name: 'Adam Lesicki',
    photoUrl: null,
    fieldOfStudy: 'Informatyka',
    areas: [],
  },
  contactInfo: {
    place: null,
    officeHours: null,
    email: null,
    staffDirectoryUrl: 'https://put.poznan.pl',
  },
};

export const lecturerCoursesMock: LecturerCourse[] = [
  {
    slug: 'algorytmy-i-struktury-danych',
    name: 'Algorytmy i struktury danych',
    fieldOfStudy: 'Informatyka',
    degree: 'I stopień',
    mode: 'stacjonarne',
    semester: 2,
    classType: 'laboratorium',
    hours: 30,
    rating: 4.3,
  },
  {
    slug: 'programowanie-i',
    name: 'Programowanie I',
    fieldOfStudy: 'Informatyka',
    degree: 'I stopień',
    mode: 'stacjonarne',
    semester: 1,
    classType: 'laboratorium',
    hours: 30,
    rating: 4.5,
  },
];

const lecturers: Record<string, { lecturer: Lecturer; courses: LecturerCourse[] }> = {
  [lecturerMock.slug]: { lecturer: lecturerMock, courses: lecturerCoursesMock },
  [sparseLecturerMock.slug]: {
    lecturer: sparseLecturerMock,
    courses: [{ ...lecturerCoursesMock[0], classType: 'wyklad', rating: null }],
  },
};

const notFoundResponse = () => HttpResponse.json({ message: 'Not found' }, { status: 404 });

export const lecturersHandlers = [
  http.get<{ slug: string }>('/api/lecturers/:slug', ({ params }) => {
    const entry = lecturers[params.slug];
    return entry ? HttpResponse.json(entry.lecturer) : notFoundResponse();
  }),
  http.get<{ slug: string }>('/api/lecturers/:slug/courses', ({ params }) => {
    const entry = lecturers[params.slug];
    return entry ? HttpResponse.json(entry.courses) : notFoundResponse();
  }),
];
