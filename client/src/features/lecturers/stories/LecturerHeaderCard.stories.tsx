import type { Meta, StoryObj } from '@storybook/react-vite';
import { lecturerMock, sparseLecturerMock } from '@/tests/__mocks__/lecturersHandlers';
import { LecturerHeaderCard } from '../components/profile/LecturerHeaderCard';

const meta = {
  title: 'Features/Lecturers/LecturerHeaderCard',
  component: LecturerHeaderCard,
  tags: ['autodocs'],
  args: { baseInfo: lecturerMock.baseInfo },
} satisfies Meta<typeof LecturerHeaderCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutAreas: Story = { args: { baseInfo: sparseLecturerMock.baseInfo } };
