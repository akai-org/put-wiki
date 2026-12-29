import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import { OpinionCard } from '../components/OpinionCard';
import { opinionMock } from '../stories/opinionMock';

describe('OpinionCard', () => {
  it('should render the author, date, context and votes', async () => {
    renderWithProviders(<OpinionCard opinion={opinionMock} />);

    expect(
      await screen.findByRole('article', { name: 'Opinia użytkownika kawa_i_kod' })
    ).toHaveTextContent('Laboratoria · prof. dr hab. inż. Jan Kowalski · 2024/25');
    expect(screen.getByText('kk')).toBeInTheDocument();
    expect(screen.getByText('28.01.2025')).toHaveAttribute('datetime', '2025-01-28');
    expect(screen.getByRole('button', { name: 'Pomocna: 12' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('should not offer deleting an opinion of someone else', async () => {
    renderWithProviders(<OpinionCard opinion={opinionMock} />);

    expect(await screen.findByRole('button', { name: 'Zgłoś' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Usuń opinię' })).not.toBeInTheDocument();
  });

  it('should offer deleting own opinion', async () => {
    renderWithProviders(<OpinionCard opinion={{ ...opinionMock, isOwn: true }} />);

    expect(await screen.findByRole('button', { name: 'Usuń opinię' })).toBeInTheDocument();
  });
});
