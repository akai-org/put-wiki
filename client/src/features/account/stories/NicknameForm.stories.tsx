import type { Meta, StoryObj } from '@storybook/react-vite';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import NicknameForm from '../components/NicknameForm';

const meta = {
  title: 'Features/Account/NicknameForm',
  component: NicknameForm,
  tags: ['autodocs'],
  parameters: {
    msw: [...currentUserHandlers.loggedIn, ...currentUserHandlers.updateNickname],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl rounded-xl border border-surface-border bg-surface p-7 text-surface-foreground">
        <Story />
      </div>
    ),
    withAppProvidersDecorator,
  ],
} satisfies Meta<typeof NicknameForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
