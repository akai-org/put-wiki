import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { LecturersList } from '../components/catalog/LecturersList';
import type { LecturerCatalogItem } from '../types/lecturerCatalog';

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
];

const meta = {
  title: 'Features/Lecturers/LecturersList',
  component: LecturersList,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
} satisfies Meta<typeof LecturersList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    lecturers: SAMPLE_LECTURERS,
  },
};

export const Loading: Story = {
  args: {
    lecturers: [],
    isLoading: true,
    skeletonCount: 4,
  },
};

export const Refetching: Story = {
  args: {
    lecturers: SAMPLE_LECTURERS,
    isRefetching: true,
  },
};

export const Empty: Story = {
  args: {
    lecturers: [],
    onResetFilters: () => {},
  },
};

export const Error: Story = {
  args: {
    lecturers: [],
    error: 'Wystąpił problem podczas pobierania katalogu prowadzących. Spróbuj ponownie za chwilę.',
    onRetry: () => {},
  },
};
