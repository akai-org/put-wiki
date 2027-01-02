import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '../../../tests/utils/withAppProvidersDecorator';
import type { Subject } from '../schemas/subjectSchema';
import TableOfSubjects from './TableOfSubjects';

const meta = {
  title: 'Features/Homepage/TableOfSubjects',
  component: TableOfSubjects,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
} satisfies Meta<typeof TableOfSubjects>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockSubjects: Subject[] = [
  {
    name: 'Matematyka I',
    description: 'Analiza matematyczna i algebra liniowa wprowadzone od podstaw.',
    semester: 1,
    rating: 4.7,
    numberOfOpinions: 24,
    courseSlug: 'matematyka-i',
  },
  {
    name: 'Wstęp do programowania',
    description: 'Podstawy programowania, algorytmiki i rozwiązywania problemów.',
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
];

export const Default: Story = {
  args: {
    subjects: mockSubjects,
  },
};

export const SingleSemester: Story = {
  args: {
    subjects: mockSubjects.filter((subject) => subject.semester === 1),
  },
};

export const Empty: Story = {
  args: {
    subjects: [],
  },
};
