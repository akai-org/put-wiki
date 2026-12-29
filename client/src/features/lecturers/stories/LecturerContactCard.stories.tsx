import type { Meta, StoryObj } from '@storybook/react-vite';
import { lecturerMock, sparseLecturerMock } from '@/tests/__mocks__/lecturersHandlers';
import { LecturerContactCard } from '../components/profile/LecturerContactCard';

const meta = {
  title: 'Features/Lecturers/LecturerContactCard',
  component: LecturerContactCard,
  tags: ['autodocs'],
  args: { contactInfo: lecturerMock.contactInfo },
} satisfies Meta<typeof LecturerContactCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnlyEmail: Story = {
  args: { contactInfo: { ...lecturerMock.contactInfo, place: null, officeHours: null } },
};

export const WithoutContactData: Story = {
  args: { contactInfo: sparseLecturerMock.contactInfo },
};
