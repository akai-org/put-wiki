import { sortLecturersByLastName, type LecturerCatalogItem } from '@/features/lecturers';

export const PAGE_SIZE = 4;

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

export const SORTED_LECTURERS = sortLecturersByLastName(SAMPLE_LECTURERS);
