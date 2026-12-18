import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { server } from '@/tests/__mocks__/node';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import { MainLayout } from '../MainLayout';

async function renderLayoutAt(initialPath: string) {
  renderWithProviders(
    <MainLayout>
      <p>Treść strony</p>
    </MainLayout>,
    { initialPath, theme: 'light' }
  );
  return screen.findByRole('banner');
}

describe('MainLayout', () => {
  beforeEach(() => {
    server.use(...currentUserHandlers.loggedOut);
  });

  it('renders the page content', async () => {
    await renderLayoutAt('/courses');

    expect(screen.getByText('Treść strony')).toBeInTheDocument();
  });

  it.each(['/', '/lecturers/jan-kowalski'])(
    'offers the login in the header of %s to a logged-out user',
    async (path) => {
      const header = await renderLayoutAt(path);

      expect(within(header).getByRole('button', { name: /Zaloguj z USOS/ })).toBeInTheDocument();
    }
  );
});
