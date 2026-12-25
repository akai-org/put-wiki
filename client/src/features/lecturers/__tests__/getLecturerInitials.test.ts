import { describe, expect, it } from 'vitest';
import { getLecturerInitials } from '../utils/getLecturerInitials';

describe('getLecturerInitials', () => {
  it('returns first letter of first and last name', () => {
    expect(getLecturerInitials('Jan Kowalski')).toBe('JK');
    expect(getLecturerInitials('Marta Kowalska')).toBe('MK');
  });

  it('handles Polish diacritics properly', () => {
    expect(getLecturerInitials('Łukasz Żółć')).toBe('ŁŻ');
    expect(getLecturerInitials('Światosław Ćwikliński')).toBe('ŚĆ');
  });

  it('uses first and last word for middle names or hyphenated surnames', () => {
    expect(getLecturerInitials('Anna Maria Nowak')).toBe('AN');
    expect(getLecturerInitials('Anna Nowak-Kowalska')).toBe('AN');
  });

  it('handles single-word names and empty or whitespace strings gracefully', () => {
    expect(getLecturerInitials('Kowalski')).toBe('K');
    expect(getLecturerInitials('')).toBe('');
    expect(getLecturerInitials('   ')).toBe('');
  });
});
