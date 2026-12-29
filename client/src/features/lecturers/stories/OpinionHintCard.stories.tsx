import type { Meta, StoryObj } from '@storybook/react-vite';
import { OpinionHintCard } from '../components/profile/OpinionHintCard';

const meta = {
  title: 'Features/Lecturers/OpinionHintCard',
  component: OpinionHintCard,
  tags: ['autodocs'],
} satisfies Meta<typeof OpinionHintCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
