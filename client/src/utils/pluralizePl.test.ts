import { describe, expect, it } from 'vitest';
import { pluralizePl } from './pluralizePl';

const resultForms = {
  one: 'wynik',
  few: 'wyniki',
  many: 'wyników',
};

const courseForms = {
  one: 'przedmiot',
  few: 'przedmioty',
  many: 'przedmiotów',
};

describe('pluralizePl', () => {
  it('uses singular form for 1', () => {
    expect(pluralizePl(1, resultForms)).toBe('1 wynik');
    expect(pluralizePl(1, courseForms)).toBe('1 przedmiot');
  });

  it('uses "few" form for 2, 3, and 4', () => {
    expect(pluralizePl(2, resultForms)).toBe('2 wyniki');
    expect(pluralizePl(3, resultForms)).toBe('3 wyniki');
    expect(pluralizePl(4, resultForms)).toBe('4 wyniki');
    expect(pluralizePl(2, courseForms)).toBe('2 przedmioty');
  });

  it('uses "many" form for 0 and 5–21 (including teens 12–14)', () => {
    expect(pluralizePl(0, resultForms)).toBe('0 wyników');
    expect(pluralizePl(5, resultForms)).toBe('5 wyników');
    expect(pluralizePl(11, resultForms)).toBe('11 wyników');
    expect(pluralizePl(12, resultForms)).toBe('12 wyników');
    expect(pluralizePl(13, resultForms)).toBe('13 wyników');
    expect(pluralizePl(14, resultForms)).toBe('14 wyników');
    expect(pluralizePl(15, resultForms)).toBe('15 wyników');
    expect(pluralizePl(21, resultForms)).toBe('21 wyników');
    expect(pluralizePl(5, courseForms)).toBe('5 przedmiotów');
  });

  it('handles higher numbers ending in 2–4 vs 12–14 correctly', () => {
    expect(pluralizePl(22, resultForms)).toBe('22 wyniki');
    expect(pluralizePl(24, resultForms)).toBe('24 wyniki');
    expect(pluralizePl(25, resultForms)).toBe('25 wyników');
    expect(pluralizePl(102, resultForms)).toBe('102 wyniki');
    expect(pluralizePl(112, resultForms)).toBe('112 wyników');
    expect(pluralizePl(114, resultForms)).toBe('114 wyników');
  });
});
