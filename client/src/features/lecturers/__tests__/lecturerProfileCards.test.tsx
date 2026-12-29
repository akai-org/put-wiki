import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { lecturerCoursesMock, lecturerMock } from '@/tests/__mocks__/lecturersHandlers';
import { renderWithProviders } from '@/tests/utils/renderWithProviders';
import { LecturerContactCard } from '../components/profile/LecturerContactCard';
import { LecturerCoursesSection } from '../components/profile/LecturerCoursesSection';
import { LecturerHeaderCard } from '../components/profile/LecturerHeaderCard';

const { baseInfo, contactInfo } = lecturerMock;

describe('LecturerHeaderCard', () => {
  it('should render the title with the name as the main heading and the areas', () => {
    render(<LecturerHeaderCard baseInfo={baseInfo} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'prof. dr hab. inż. Jan Kowalski'
    );
    expect(
      within(screen.getByRole('list', { name: 'Obszary' })).getAllByRole('listitem')
    ).toHaveLength(baseInfo.areas.length);
    expect(screen.getByText('JK')).toBeInTheDocument();
  });

  it('should not render the list of areas when there are none', () => {
    render(<LecturerHeaderCard baseInfo={{ ...baseInfo, areas: [] }} />);

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('should treat the photo as decorative', () => {
    const { container } = render(
      <LecturerHeaderCard baseInfo={{ ...baseInfo, photoUrl: 'https://example.com/photo.jpg' }} />
    );

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });
});

describe('LecturerCoursesSection', () => {
  it('should render every course as a single link with its context and rating', async () => {
    renderWithProviders(<LecturerCoursesSection courses={lecturerCoursesMock} />);

    const link = await screen.findByRole('link', { name: /Algorytmy i struktury danych/ });

    expect(screen.getAllByRole('link')).toHaveLength(lecturerCoursesMock.length);
    expect(link).toHaveAttribute('href', '/courses/algorytmy-i-struktury-danych');
    expect(link).toHaveAccessibleName(/ocena przedmiotu 4,3 na 5/);
    expect(link).toHaveTextContent(
      'Informatyka · I stopień · stacjonarne · Semestr 2 · Laboratoria · 30 h'
    );
  });

  it('should say when a course has no ratings', async () => {
    renderWithProviders(
      <LecturerCoursesSection courses={[{ ...lecturerCoursesMock[0], rating: null }]} />
    );

    expect(await screen.findByText('Brak ocen')).toBeInTheDocument();
  });

  it('should render a message when there are no courses', async () => {
    renderWithProviders(<LecturerCoursesSection courses={[]} />);

    expect(await screen.findByText(/nie ma jeszcze przypisanych przedmiotów/)).toBeInTheDocument();
  });
});

describe('LecturerContactCard', () => {
  it('should render all contact data', () => {
    render(<LecturerContactCard contactInfo={contactInfo} />);

    expect(screen.getByText('Miejsce')).toBeInTheDocument();
    expect(screen.getByText('Termin')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: String(contactInfo.email) })).toHaveAttribute(
      'href',
      `mailto:${contactInfo.email}`
    );
  });

  it('should hide fields without data', () => {
    render(<LecturerContactCard contactInfo={{ ...contactInfo, place: null, email: null }} />);

    expect(screen.queryByText('Miejsce')).not.toBeInTheDocument();
    expect(screen.queryByText('E-mail')).not.toBeInTheDocument();
    expect(screen.getByText('Termin')).toBeInTheDocument();
  });

  it('should keep only the staff directory link when there is no contact data', () => {
    render(
      <LecturerContactCard
        contactInfo={{ ...contactInfo, place: null, officeHours: null, email: null }}
      />
    );

    const link = screen.getByRole('link', { name: /Baza pracowników PP.*nowej karcie/ });

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText(/Przykładowe dane kontaktowe/)).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
});
