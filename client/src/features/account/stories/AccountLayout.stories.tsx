import type { Meta, StoryObj } from '@storybook/react-vite';
import AccountLayout from '../components/AccountLayout';
import AccountSection from '../components/AccountSection';

// Whole account page view (same as /account route)
const meta = {
  title: 'Features/Account/AccountLayout',
  component: AccountLayout,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    children: (
      <>
        <AccountSection id="profile" title="Profil i pseudonim" />
        <AccountSection id="appearance" title="Wygląd" />
        <AccountSection id="privacy" title="Prywatność i RODO" />
        <AccountSection id="account-management" title="Zarządzanie kontem" />
      </>
    ),
  },
} satisfies Meta<typeof AccountLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
