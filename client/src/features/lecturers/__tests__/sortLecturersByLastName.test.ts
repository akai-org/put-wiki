import { describe, expect, it } from 'vitest';
import { sortLecturersByLastName } from '../utils/sortLecturersByLastName';

describe('sortLecturersByLastName', () => {
  it('sorts lecturers alphabetically by last name using Polish collation rules', () => {
    const lecturers = [
      { slug: 'jan-zak', name: 'Jan Żak' },
      { slug: 'adam-sliwa', name: 'Adam Śliwa' },
      { slug: 'pawel-szymanski', name: 'Paweł Szymański' },
      { slug: 'anna-lukasik', name: 'Anna Łukasik' },
      { slug: 'adam-lesicki', name: 'Adam Lesicki' },
      { slug: 'jan-kowalski', name: 'Jan Kowalski' },
    ];

    const sorted = sortLecturersByLastName(lecturers);

    expect(sorted.map((lecturer) => lecturer.slug)).toEqual([
      'jan-kowalski',
      'adam-lesicki',
      'anna-lukasik',
      'pawel-szymanski',
      'adam-sliwa',
      'jan-zak',
    ]);
  });

  it('breaks ties by first name and slug so ordering stays deterministic', () => {
    const lecturers = [
      { slug: 'jan-kowalski-2', name: 'Jan Kowalski' },
      { slug: 'jan-kowalski-1', name: 'Jan Kowalski' },
      { slug: 'adam-kowalski', name: 'Adam Kowalski' },
      { slug: 'marta-kowalska', name: 'Marta Kowalska' },
    ];

    const firstRun = sortLecturersByLastName(lecturers);
    const secondRun = sortLecturersByLastName([...lecturers].reverse());

    expect(firstRun.map((lecturer) => lecturer.slug)).toEqual([
      'marta-kowalska',
      'adam-kowalski',
      'jan-kowalski-1',
      'jan-kowalski-2',
    ]);
    expect(secondRun).toEqual(firstRun);
  });

  it('ignores academic titles if present in the name field', () => {
    const lecturers = [
      { slug: 'pawel-szymanski', name: 'dr inż. Paweł Szymański' },
      { slug: 'jan-kowalski', name: 'prof. dr hab. inż. Jan Kowalski' },
      { slug: 'adam-lesicki', name: 'mgr Adam Lesicki' },
    ];

    const sorted = sortLecturersByLastName(lecturers);

    expect(sorted.map((lecturer) => lecturer.slug)).toEqual([
      'jan-kowalski',
      'adam-lesicki',
      'pawel-szymanski',
    ]);
  });

  it('does not mutate the original array', () => {
    const original = [
      { slug: 'pawel-szymanski', name: 'Paweł Szymański' },
      { slug: 'jan-kowalski', name: 'Jan Kowalski' },
    ];

    const sorted = sortLecturersByLastName(original);

    expect(sorted).not.toBe(original);
    expect(original.map((lecturer) => lecturer.slug)).toEqual(['pawel-szymanski', 'jan-kowalski']);
  });
});
