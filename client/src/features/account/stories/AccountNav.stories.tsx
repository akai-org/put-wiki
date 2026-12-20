import type { Meta, StoryObj } from '@storybook/react-vite';
import AccountNav from '../components/AccountNav';

const meta = {
  title: 'Features/Account/AccountNav',
  component: AccountNav,
  tags: ['autodocs'],
} satisfies Meta<typeof AccountNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
