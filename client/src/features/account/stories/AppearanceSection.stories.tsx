import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import AppearanceSection from '../components/AppearanceSection';

const meta = {
  title: 'Features/Account/AppearanceSection',
  component: AppearanceSection,
  tags: ['autodocs'],
  parameters: {
    theme: 'light',
  },
  decorators: [withAppProvidersDecorator],
} satisfies Meta<typeof AppearanceSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HighContrastSelected: Story = {
  parameters: { theme: 'high-contrast' },
};
