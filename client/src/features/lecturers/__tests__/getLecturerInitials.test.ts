import { describe, expect, it } from 'vitest';
import { getLecturerInitials } from '../utils/getLecturerInitials';

describe('getLecturerInitials', () => {
  it('returns first letter of first and last name for a plain name', () => {
    expect(getLecturerInitials('Jan Kowalski')).toBe('JK');
    expect(getLecturerInitials('Marta Kowalska')).toBe('MK');
  });

  it('ignores Polish academic titles before the name', () => {
    expect(getLecturerInitials('prof. dr hab. inż. Jan Kowalski')).toBe('JK');
    expect(getLecturerInitials('dr inż. Adam Lesicki')).toBe('AL');
    expect(getLecturerInitials('mgr inż. Paweł Szymański')).toBe('PS');
    expect(getLecturerInitials('dr hab. Anna Nowak, prof. PP')).toBe('AN');
  });

  it('handles Polish diacritics properly', () => {
    expect(getLecturerInitials('dr inż. Łukasz Żółć')).toBe('ŁŻ');
    expect(getLecturerInitials('Światosław Ćwikliński')).toBe('ŚĆ');
  });

  it('uses first and last word when a lecturer has middle names or hyphenated surname', () => {
    expect(getLecturerInitials('dr Anna Maria Nowak')).toBe('AN');
    expect(getLecturerInitials('dr inż. Anna Nowak-Kowalska')).toBe('AN');
  });

  it('handles single-word names and empty or title-only strings gracefully', () => {
    expect(getLecturerInitials('Kowalski')).toBe('K');
    expect(getLecturerInitials('')).toBe('');
    expect(getLecturerInitials('   ')).toBe('');
    expect(getLecturerInitials('prof. dr hab.')).toBe('');
  });
});
