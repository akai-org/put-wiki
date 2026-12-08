import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import Header from './Header';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';

// Same gradient as MainLayout paints behind the header on every page.
const withPageGradient: Decorator = (Story) => (
  <div className="min-h-screen bg-gradient">
    <Story />
    <section className="px-8 pt-20">
      <p className="text-4xl font-bold text-foreground">Treść strony</p>
    </section>
  </div>
);

const meta = {
  title: 'Layout/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    theme: 'light',
    msw: currentUserHandlers.loggedOut,
  },
  decorators: [withPageGradient, withAppProvidersDecorator],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

const loggedIn = { msw: currentUserHandlers.loggedIn };

export const LoggedOut: Story = {};

export const LoggedIn: Story = {
  parameters: loggedIn,
};

export const ActiveLink: Story = {
  parameters: { ...loggedIn, router: { initialPath: '/courses' } },
};

export const DarkLoggedOut: Story = {
  parameters: { theme: 'dark' },
};

export const DarkLoggedIn: Story = {
  parameters: { ...loggedIn, theme: 'dark' },
};

const openMobileMenu: Story['play'] = async ({ canvas, canvasElement, userEvent }) => {
  await userEvent.click(await canvas.findByRole('button', { name: 'Otwórz menu' }));

  const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: 'Menu nawigacyjne',
  });
  // The sheet fades in from opacity 0, so wait for the animation instead of checking the first frame.
  await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Wygląd' })).toBeVisible());
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile2', isRotated: false } },
  play: openMobileMenu,
};

export const MobileLoggedIn: Story = {
  ...Mobile,
  parameters: loggedIn,
};
