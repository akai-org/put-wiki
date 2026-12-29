import { useState } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw/http';
import { server } from '@/tests/__mocks__/node';
import { resetMockOpinions } from '@/tests/__mocks__/opinionsHandlers';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import { LecturerOpinions } from '../components/LecturerOpinions';
import { DEFAULT_OPINION_FILTERS, type OpinionFilters } from '../schemas/opinionFiltersSchema';

function StatefulOpinions({
  lecturerSlug,
  initialFilters,
}: {
  lecturerSlug: string;
  initialFilters: OpinionFilters;
}) {
  const [filters, setFilters] = useState(initialFilters);

  return (
    <LecturerOpinions filters={filters} lecturerSlug={lecturerSlug} onFiltersChange={setFilters} />
  );
}

function renderOpinions(filters: Partial<OpinionFilters> = {}, lecturerSlug = 'jan-kowalski') {
  renderWithProviders(
    <StatefulOpinions
      initialFilters={{ ...DEFAULT_OPINION_FILTERS, ...filters }}
      lecturerSlug={lecturerSlug}
    />
  );
}

const findAlgorithmsGroup = () =>
  screen.findByRole('region', { name: 'Algorytmy i struktury danych' }, { timeout: 5000 });

describe('LecturerOpinions', () => {
  beforeEach(resetMockOpinions);

  it('should group opinions by course with their real totals', async () => {
    renderOpinions();

    const algorithms = await findAlgorithmsGroup();
    const programming = screen.getByRole('region', { name: 'Programowanie I' });

    expect(algorithms).toHaveTextContent('32 opinie');
    expect(algorithms).toHaveTextContent('Informatyka · I stopień · semestr 2 · stacjonarne');
    expect(within(algorithms).getAllByRole('article')).toHaveLength(2);
    expect(
      within(algorithms).getByRole('link', { name: 'Algorytmy i struktury danych' })
    ).toHaveAttribute('href', '/courses/algorytmy-i-struktury-danych');
    expect(programming).toHaveTextContent('1 opinia');
    expect(screen.getByRole('status')).toHaveTextContent('Znaleziono: 33 opinie');
  });

  it('should load further opinions of a group without duplicates', async () => {
    const user = userEvent.setup();
    renderOpinions();
    const group = await findAlgorithmsGroup();
    const loadMore = () =>
      user.click(within(group).getByRole('button', { name: /Pokaż kolejne opinie/ }));

    await loadMore();
    await waitFor(() => expect(within(group).getAllByRole('article')).toHaveLength(7));
    await loadMore();
    await waitFor(() => expect(within(group).getAllByRole('article')).toHaveLength(12));

    const contents = within(group)
      .getAllByRole('article')
      .map((article) => article.textContent);
    expect(new Set(contents).size).toBe(12);
  });

  it('should save a vote', async () => {
    const user = userEvent.setup();
    renderOpinions();
    const group = await findAlgorithmsGroup();

    await user.click(within(group).getByRole('button', { name: 'Pomocna: 24' }));

    expect(await within(group).findByRole('button', { name: 'Pomocna: 25' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('should take back a vote given before', async () => {
    const user = userEvent.setup();
    renderOpinions();
    const group = await screen.findByRole('region', { name: 'Programowanie I' });
    const pressed = within(group).getByRole('button', { name: 'Pomocna: 18' });
    expect(pressed).toHaveAttribute('aria-pressed', 'true');

    await user.click(pressed);

    expect(await within(group).findByRole('button', { name: 'Pomocna: 17' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('should delete own opinion only after confirmation', async () => {
    const user = userEvent.setup();
    renderOpinions();
    const group = await screen.findByRole('region', { name: 'Programowanie I' });

    await user.click(within(group).getByRole('button', { name: 'Usuń opinię' }));
    await user.click(await screen.findByRole('button', { name: 'Anuluj' }));
    expect(screen.getByRole('region', { name: 'Programowanie I' })).toBeInTheDocument();

    await user.click(within(group).getByRole('button', { name: 'Usuń opinię' }));
    const dialog = await screen.findByRole('alertdialog');
    await user.click(within(dialog).getByRole('button', { name: 'Usuń opinię' }));

    await waitFor(() =>
      expect(screen.queryByRole('region', { name: 'Programowanie I' })).not.toBeInTheDocument()
    );
  });

  it('should offer clearing filters that match nothing', async () => {
    const user = userEvent.setup();
    renderOpinions({ classType: 'projekt' });

    await user.click(await screen.findByRole('button', { name: 'Wyczyść filtry' }));

    expect(await findAlgorithmsGroup()).toBeInTheDocument();
  });

  it('should say when the lecturer has no opinions at all', async () => {
    renderOpinions({}, 'adam-lesicki');

    expect(await screen.findByText('Brak opinii')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Wyczyść filtry' })).not.toBeInTheDocument();
  });

  it('should allow retrying after an error', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(
        '/api/lecturers/:slug/opinions',
        () => HttpResponse.json({ message: 'Error' }, { status: 500 }),
        { once: true }
      )
    );
    renderOpinions();

    await user.click(await screen.findByRole('button', { name: 'Spróbuj ponownie' }));

    expect(await findAlgorithmsGroup()).toBeInTheDocument();
  });
});
