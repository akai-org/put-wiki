import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import { queries as authQueries } from '@/features/auth';
import { routeTree } from '@/routeTree.gen';
import { currentUserHandlers } from '@/tests/__mocks__/currentUserHandlers';
import { server } from '@/tests/__mocks__/node';
import { resetMockOpinions } from '@/tests/__mocks__/opinionsHandlers';

let queryClient: QueryClient;

function renderApp(path: string) {
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createRouter({
    routeTree,
    notFoundMode: 'root',
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  render(
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  );

  return router;
}

describe('/lecturers/$slug', () => {
  beforeEach(resetMockOpinions);
  afterEach(() => queryClient.clear());

  it('should redirect logged-out visitors to the home page', async () => {
    server.use(...currentUserHandlers.loggedOut);
    const router = renderApp('/lecturers/jan-kowalski');

    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
    expect(screen.queryByText(/Jan Kowalski/)).not.toBeInTheDocument();
  });

  it('should show the profile to logged-in users', async () => {
    server.use(...currentUserHandlers.loggedIn);
    renderApp('/lecturers/jan-kowalski');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'prof. dr hab. inż. Jan Kowalski' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('prof. dr hab. inż. Jan Kowalski', { selector: '[aria-current]' })
    ).toHaveAttribute('aria-current', 'page');
    const breadcrumb = screen.getByRole('navigation', { name: 'Ścieżka nawigacji' });
    expect(within(breadcrumb).getByRole('link', { name: 'Prowadzący' })).not.toHaveAttribute(
      'aria-current'
    );
    expect(await screen.findByRole('region', { name: 'Programowanie I' })).toBeInTheDocument();
  });

  it('should leave the page when the session ends', async () => {
    server.use(...currentUserHandlers.loggedIn);
    const router = renderApp('/lecturers/jan-kowalski');
    await screen.findByRole('heading', { level: 1 });

    act(() => {
      queryClient.setQueryData(authQueries.user().queryKey, null);
    });

    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
  });

  it('should apply filters from the URL', async () => {
    server.use(...currentUserHandlers.loggedIn);
    renderApp('/lecturers/jan-kowalski?classType=wyklad');

    expect(await screen.findByText('7 opinii')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Typ zajęć' })).toHaveTextContent('Wykład');
    expect(screen.queryByRole('region', { name: 'Programowanie I' })).not.toBeInTheDocument();
  });

  it('should show the not found page for an unknown lecturer', async () => {
    server.use(...currentUserHandlers.loggedIn);
    renderApp('/lecturers/nie-ma-takiego');

    expect(await screen.findByRole('heading', { name: '404' })).toBeInTheDocument();
  });
});
