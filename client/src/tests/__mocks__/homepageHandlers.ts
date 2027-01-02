import { http, HttpResponse } from 'msw';
import type { HomePage } from '@/features/homepage/schemas/homePageSchema';

const homepageMock: HomePage = {
  title: 'Wszystko o Twoich przedmiotach',
  description: 'Sprawdź oceny, opinie i informacje o przedmiotach na swoim kierunku.',
  opinionDescription:
    'Zaliczyłeś już ten przedmiot? Dodaj opinię i pomóż innym studentom przygotować się do zajęć.',
  subjects: [
    {
      name: 'Matematyka I',
      description: 'Podstawy analizy matematycznej i algebry liniowej.',
      semester: 1,
      rating: 4.7,
      numberOfOpinions: 24,
      courseSlug: 'matematyka-i',
    },
    {
      name: 'Wstęp do programowania',
      description: 'Podstawy algorytmiki i programowania.',
      semester: 1,
      rating: 4.5,
      numberOfOpinions: 18,
      courseSlug: 'wstep-do-programowania',
    },
    {
      name: 'Bazy danych',
      description: 'Projektowanie relacyjnych baz danych i język SQL.',
      semester: 3,
      rating: 4.2,
      numberOfOpinions: 11,
      courseSlug: 'bazy-danych',
    },
    {
      name: 'Systemy operacyjne',
      description: 'Procesy, pamięć, systemy plików i współbieżność.',
      semester: 3,
      rating: 0,
      numberOfOpinions: 0,
      courseSlug: 'systemy-operacyjne',
    },
  ],
};

export const homepageHandlers = [
  http.get('/homepage', () => {
    return HttpResponse.json(homepageMock);
  }),
];
