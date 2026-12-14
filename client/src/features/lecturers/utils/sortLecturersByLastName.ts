import { stripAcademicTitles } from './getLecturerInitials';

const polishCollator = new Intl.Collator('pl', { sensitivity: 'variant' });

export interface SortableLecturer {
  name: string;
  slug: string;
}

function getLastNameAndFirstName(name: string): { lastName: string; firstName: string } {
  const parts = stripAcademicTitles(name);

  if (parts.length === 0) {
    return { lastName: '', firstName: '' };
  }

  if (parts.length === 1) {
    return { lastName: parts[0], firstName: '' };
  }

  return {
    lastName: parts[parts.length - 1],
    firstName: parts.slice(0, -1).join(' '),
  };
}

export function sortLecturersByLastName<T extends SortableLecturer>(lecturers: readonly T[]): T[] {
  return [...lecturers].sort((a, b) => {
    const personA = getLastNameAndFirstName(a.name);
    const personB = getLastNameAndFirstName(b.name);

    const lastNameDiff = polishCollator.compare(personA.lastName, personB.lastName);
    if (lastNameDiff !== 0) {
      return lastNameDiff;
    }

    const firstNameDiff = polishCollator.compare(personA.firstName, personB.firstName);
    if (firstNameDiff !== 0) {
      return firstNameDiff;
    }

    return polishCollator.compare(a.slug, b.slug);
  });
}
