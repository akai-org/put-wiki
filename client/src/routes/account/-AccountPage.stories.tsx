import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { MainLayout } from '@/components/layout/MainLayout';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { userPublicProfileHandlers } from '@/tests/__mocks__/userPublicProfileHandlers';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import AccountPage from './-AccountPage';

const withMainLayout: Decorator = (Story) => (
  <MainLayout>
    <Story />
  </MainLayout>
);

const meta = {
  title: 'Features/Account/AccountPage',
  component: AccountPage,
  parameters: {
    layout: 'fullscreen',
    theme: 'light',
    msw: [
      ...currentUserHandlers.loggedIn,
      ...currentUserHandlers.account,
      ...userPublicProfileHandlers,
    ],
  },
  decorators: [withMainLayout, withAppProvidersDecorator],
} satisfies Meta<typeof AccountPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
