import { describe, expect, it } from 'vitest';
import { cn, formatDatePl, formatRating, getNicknameInitials, pluralizePl } from '@/utils';

describe('formatRating', () => {
  it.each([
    [4.3, '4,3'],
    [5, '5,0'],
    [4.25, '4,3'],
  ])('should format %s as %s', (rating, expected) => {
    expect(formatRating(rating)).toBe(expected);
  });
});

describe('formatDatePl', () => {
  it('should format an ISO date as dd.mm.yyyy', () => {
    expect(formatDatePl('2025-01-08')).toBe('08.01.2025');
  });
});

describe('getNicknameInitials', () => {
  it.each([
    ['riki tiki', 'rt'],
    ['kawa_i_kod', 'kk'],
    ['Marta-K', 'MK'],
    ['Lolek', 'Lo'],
    ['__', ''],
  ])('should turn "%s" into "%s"', (nickname, expected) => {
    expect(getNicknameInitials(nickname)).toBe(expected);
  });
});

describe('opinion count', () => {
  const forms = { one: 'opinia', few: 'opinie', many: 'opinii' };

  it.each([
    [1, '1 opinia'],
    [2, '2 opinie'],
    [12, '12 opinii'],
    [31, '31 opinii'],
    [32, '32 opinie'],
  ])('should inflect %i', (count, expected) => {
    expect(pluralizePl(count, forms)).toBe(expected);
  });
});

describe('cn', () => {
  it('should keep a custom font size next to a text color', () => {
    expect(cn('text-initials', 'text-content-accent')).toBe('text-initials text-content-accent');
  });

  it('should replace the default radius with a custom one', () => {
    expect(cn('rounded-md', 'rounded-field')).toBe('rounded-field');
  });
});
