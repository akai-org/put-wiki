import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { server } from '@/tests/__mocks__/node';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import type { AppProvidersOptions } from '@/tests/utils/AppProviders';
import { Header } from '..';

async function renderHeader(options: AppProvidersOptions = {}) {
  renderWithProviders(<Header />, { theme: 'light', ...options });
  return screen.findByRole('banner');
}

async function renderLoggedInHeader(options: AppProvidersOptions = {}) {
  server.use(...currentUserHandlers.loggedIn);
  const header = await renderHeader(options);
  await within(header).findByText('Witaj, riki tiki XD');
  return header;
}

function getMainNav() {
  return screen.getByRole('navigation', { name: 'Główna nawigacja' });
}

describe('Header', () => {
  beforeEach(() => {
    server.use(...currentUserHandlers.loggedOut);
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  describe('logged out', () => {
    it('shows only the logo, the "Wygląd" control and the login button', async () => {
      const header = await renderHeader();

      expect(within(header).getByRole('link', { name: 'PUTWiki – strona główna' })).toHaveAttribute(
        'href',
        '/'
      );
      expect(within(header).getByRole('button', { name: 'Wygląd' })).toBeInTheDocument();
      expect(within(header).getByRole('button', { name: /Zaloguj z USOS/ })).toBeInTheDocument();
      expect(within(header).queryByRole('navigation')).not.toBeInTheDocument();
      expect(within(header).queryByRole('search')).not.toBeInTheDocument();
    });

    it('keeps the mobile menu to the "Wygląd" control and the login button', async () => {
      const user = userEvent.setup();
      await renderHeader();

      await user.click(screen.getByRole('button', { name: 'Otwórz menu' }));

      const dialog = await screen.findByRole('dialog', { name: 'Menu nawigacyjne' });
      expect(within(dialog).getByRole('button', { name: 'Wygląd' })).toBeInTheDocument();
      expect(within(dialog).getByRole('button', { name: /Zaloguj z USOS/ })).toBeInTheDocument();
      expect(within(dialog).queryByRole('navigation')).not.toBeInTheDocument();
      expect(within(dialog).queryByRole('search')).not.toBeInTheDocument();
    });
  });

  describe('logged in', () => {
    it('greets the user instead of offering the login', async () => {
      const header = await renderLoggedInHeader();

      expect(
        within(header).queryByRole('button', { name: /Zaloguj z USOS/ })
      ).not.toBeInTheDocument();
    });

    it('renders catalog links in the main navigation', async () => {
      await renderLoggedInHeader();

      const nav = getMainNav();
      expect(within(nav).getByRole('link', { name: 'Przedmioty' })).toHaveAttribute(
        'href',
        '/courses'
      );
      expect(within(nav).getByRole('link', { name: 'Prowadzący' })).toHaveAttribute(
        'href',
        '/lecturers'
      );
    });

    it('marks the link of the current section as the current page', async () => {
      await renderLoggedInHeader({ initialPath: '/courses/algorytmy' });

      const nav = getMainNav();
      expect(within(nav).getByRole('link', { name: 'Przedmioty' })).toHaveAttribute(
        'aria-current',
        'page'
      );
      expect(within(nav).getByRole('link', { name: 'Prowadzący' })).not.toHaveAttribute(
        'aria-current'
      );
    });

    it('does not mark any section link on the welcome page', async () => {
      await renderLoggedInHeader({ initialPath: '/' });

      const nav = getMainNav();
      for (const name of ['Przedmioty', 'Prowadzący']) {
        expect(within(nav).getByRole('link', { name })).not.toHaveAttribute('aria-current');
      }
    });

    it('renders a labelled search field with the catalog placeholder', async () => {
      await renderLoggedInHeader();

      const search = within(screen.getByRole('search')).getByRole('searchbox', {
        name: 'Szukaj przedmiotów i prowadzących',
      });
      expect(search).toHaveAttribute('placeholder', 'Szukaj przedmiotów i prowadzących');
    });

    it('opens a mobile menu with navigation, search and the "Wygląd" control', async () => {
      const user = userEvent.setup();
      await renderLoggedInHeader();

      const toggle = screen.getByRole('button', { name: 'Otwórz menu' });
      expect(toggle).toHaveAttribute('aria-expanded', 'false');

      await user.click(toggle);

      const dialog = await screen.findByRole('dialog', { name: 'Menu nawigacyjne' });
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(within(dialog).getByRole('link', { name: 'Przedmioty' })).toBeInTheDocument();
      expect(within(dialog).getByRole('link', { name: 'Prowadzący' })).toBeInTheDocument();
      expect(within(dialog).getByRole('searchbox')).toBeInTheDocument();
      expect(within(dialog).getByRole('button', { name: 'Wygląd' })).toBeInTheDocument();
    });

    it('closes the mobile menu after choosing a link', async () => {
      const user = userEvent.setup();
      await renderLoggedInHeader();

      await user.click(screen.getByRole('button', { name: 'Otwórz menu' }));
      const dialog = await screen.findByRole('dialog', { name: 'Menu nawigacyjne' });
      await user.click(within(dialog).getByRole('link', { name: 'Prowadzący' }));

      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });
  });

  describe('"Wygląd" control', () => {
    it('shows the current theme as the selected option', async () => {
      const user = userEvent.setup();
      await renderHeader();

      await user.click(screen.getByRole('button', { name: 'Wygląd' }));

      expect(await screen.findByRole('menuitemradio', { name: 'Jasny' })).toHaveAttribute(
        'aria-checked',
        'true'
      );
      expect(screen.getByRole('menuitemradio', { name: 'Ciemny' })).toHaveAttribute(
        'aria-checked',
        'false'
      );
    });

    it('switches to the dark theme when "Ciemny" is chosen', async () => {
      const user = userEvent.setup();
      await renderHeader();

      await user.click(screen.getByRole('button', { name: 'Wygląd' }));
      await user.click(await screen.findByRole('menuitemradio', { name: 'Ciemny' }));

      expect(document.documentElement).toHaveClass('dark');
      expect(localStorage.getItem('theme')).toBe('dark');
    });

    it('can be operated with the keyboard', async () => {
      const user = userEvent.setup();
      await renderHeader();
      const trigger = screen.getByRole('button', { name: 'Wygląd' });

      act(() => trigger.focus());
      await user.keyboard('{Enter}');
      expect(await screen.findByRole('menuitemradio', { name: 'Jasny' })).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('menuitemradio', { name: 'Ciemny' })).toHaveFocus();

      await user.keyboard('{Enter}');
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      expect(document.documentElement).toHaveClass('dark');
      expect(trigger).toHaveFocus();
    });
  });

  describe('mobile menu', () => {
    it('closes with its close button', async () => {
      const user = userEvent.setup();
      await renderHeader();

      await user.click(screen.getByRole('button', { name: 'Otwórz menu' }));
      const dialog = await screen.findByRole('dialog', { name: 'Menu nawigacyjne' });
      await user.click(within(dialog).getByRole('button', { name: 'Zamknij menu' }));

      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });

    it('hides the bar while the menu covers it and brings it back once the menu is gone', async () => {
      const user = userEvent.setup();
      const header = await renderHeader();

      await user.click(screen.getByRole('button', { name: 'Otwórz menu' }));
      const dialog = await screen.findByRole('dialog', { name: 'Menu nawigacyjne' });
      expect(header).toHaveClass('invisible');

      await user.click(within(dialog).getByRole('button', { name: 'Zamknij menu' }));
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
      expect(header).not.toHaveClass('invisible');
    });
  });
});
