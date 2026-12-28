import { http, HttpResponse } from 'msw/http';
import { server } from '@/tests/__mocks__/node';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import { DevSessionToggle, DEV_SESSION_STORAGE_KEY, useUserSession } from '..';

function SessionProbe() {
  const { user, isLoggedIn } = useUserSession();
  return <p>{isLoggedIn ? `Zalogowany jako ${user?.nickname}` : 'Brak sesji'}</p>;
}

function renderToggle() {
  renderWithProviders(
    <>
      <DevSessionToggle />
      <SessionProbe />
    </>
  );
}

describe('DevSessionToggle', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('starts with a logged-out session', async () => {
    renderToggle();

    expect(await screen.findByRole('button', { name: /niezalogowany/i })).toBeInTheDocument();
    expect(screen.getByText('Brak sesji')).toBeInTheDocument();
  });

  it('logs the mock user in', async () => {
    const user = userEvent.setup();
    renderToggle();

    await user.click(await screen.findByRole('button', { name: /niezalogowany/i }));

    expect(await screen.findByText('Zalogowany jako riki tiki XD')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /DEV: zalogowany/i })).toBeInTheDocument();
    expect(localStorage.getItem(DEV_SESSION_STORAGE_KEY)).toBe('logged-in');
  });

  it('logs the mock user out again', async () => {
    const user = userEvent.setup();
    localStorage.setItem(DEV_SESSION_STORAGE_KEY, 'logged-in');
    renderToggle();

    await screen.findByText('Zalogowany jako riki tiki XD');
    await user.click(screen.getByRole('button', { name: /DEV: zalogowany/i }));

    expect(await screen.findByText('Brak sesji')).toBeInTheDocument();
    expect(localStorage.getItem(DEV_SESSION_STORAGE_KEY)).toBe('logged-out');
  });
});

describe('useUserSession', () => {
  it('does not treat an HTML page from the SPA fallback as a session', async () => {
    server.use(http.get('/api/users/me', () => HttpResponse.html('<!doctype html><html></html>')));
    renderWithProviders(<SessionProbe />);

    expect(await screen.findByText('Brak sesji')).toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.getByText('Brak sesji')).toBeInTheDocument();
  });
});
