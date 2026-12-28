import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import AppearanceSection from '../components/AppearanceSection';

describe('AppearanceSection', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('should select the clicked theme', async () => {
    renderWithProviders(<AppearanceSection />, { theme: 'light' });

    await userEvent.click(await screen.findByRole('radio', { name: 'Ciemny' }));

    expect(screen.getByRole('radio', { name: 'Ciemny' })).toBeChecked();
  });
});
