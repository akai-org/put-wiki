import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { LecturerCard } from '../components/catalog/LecturerCard';

const meta = {
  title: 'Features/Lecturers/LecturerCard',
  component: LecturerCard,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
} satisfies Meta<typeof LecturerCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    lecturer: {
      slug: 'jan-kowalski',
      title: 'prof. dr hab. inż.',
      name: 'Jan Kowalski',
      photoUrl: null,
      description:
        'Zajmuje się algorytmiką i dydaktyką programowania. Na zajęciach stawia na samodzielne rozwiązywanie problemów i czytelny kod.',
      interests: ['Algorytmika', 'Programowanie'],
      coursesCount: 2,
    },
  },
};

export const WithPhoto: Story = {
  args: {
    lecturer: {
      slug: 'adam-lesicki',
      title: 'dr inż.',
      name: 'Adam Lesicki',
      photoUrl: 'https://placehold.co/300x300',
      description:
        'Specjalizuje się w algorytmach, strukturach danych i złożoności obliczeniowej. W prowadzeniu zajęć kładzie nacisk na klarowne wyjaśnienia.',
      interests: ['Algorytmy', 'Struktury danych'],
      coursesCount: 1,
    },
  },
};

export const LongContentAndManyTags: Story = {
  args: {
    lecturer: {
      slug: 'marta-kowalska',
      title: 'prof. dr hab. inż.',
      name: 'Marta Kowalska-Szymańska',
      photoUrl: null,
      description:
        'Prowadzi zajęcia z systemów operacyjnych, sieci komputerowych, bezpieczeństwa aplikacji webowych oraz rozproszonych systemów przetwarzania danych w chmurze. Stawia na praktyczne ćwiczenia laboratoryjne, code review oraz rozwiązywanie realnych problemów inżynierskich spotykanych w przemyśle.',
      interests: [
        'Systemy operacyjne',
        'Sieci komputerowe',
        'Cyberbezpieczeństwo',
        'Systemy rozproszone',
        'Architektura oprogramowania',
        'Przetwarzanie w chmurze',
        'Kryptografia stosowana',
      ],
      coursesCount: 5,
    },
  },
};
