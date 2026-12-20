import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Header } from '@/components/layout/header';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { server } from '@/tests/__mocks__/node';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import AppearanceSection from '../components/AppearanceSection';

describe('AppearanceSection', () => {
  beforeEach(() => {
    server.use(...currentUserHandlers.loggedOut);
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark', 'high-contrast');
  });

  it('should change the theme and remember it', async () => {
    renderWithProviders(<AppearanceSection />, { theme: 'light' });
    expect(await screen.findByRole('radio', { name: 'Jasny' })).toBeChecked();

    await userEvent.click(screen.getByRole('radio', { name: 'Wysoki kontrast' }));

    expect(screen.getByRole('radio', { name: 'Wysoki kontrast' })).toBeChecked();
    expect(document.documentElement).toHaveClass('high-contrast');
    expect(localStorage.getItem('theme')).toBe('high-contrast');
  });

  it('should change the switch in the header too', async () => {
    renderWithProviders(
      <>
        <Header />
        <AppearanceSection />
      </>,
      { theme: 'light' }
    );
    const header = await screen.findByRole('banner');

    await userEvent.click(screen.getByRole('radio', { name: 'Ciemny' }));
    await userEvent.click(within(header).getByRole('button', { name: 'Wygląd' }));

    expect(await screen.findByRole('menuitemradio', { name: 'Ciemny' })).toBeChecked();
  });
});
