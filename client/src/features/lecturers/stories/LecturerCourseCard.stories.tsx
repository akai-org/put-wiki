import type { Meta, StoryObj } from '@storybook/react-vite';
import { lecturerCoursesMock } from '@/tests/__mocks__/lecturersHandlers';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { LecturerCourseCard } from '../components/profile/LecturerCourseCard';

const meta = {
  title: 'Features/Lecturers/LecturerCourseCard',
  component: LecturerCourseCard,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
  args: { course: lecturerCoursesMock[0] },
} satisfies Meta<typeof LecturerCourseCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutRatings: Story = {
  args: { course: { ...lecturerCoursesMock[0], rating: null } },
};
