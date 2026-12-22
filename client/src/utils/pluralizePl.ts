export interface PolishPluralForms {
  one: string;
  few: string;
  many: string;
}

export function pluralizePl(count: number, { one, few, many }: PolishPluralForms): string {
  const normalized = Math.abs(Math.trunc(count));
  const lastDigit = normalized % 10;
  const lastTwoDigits = normalized % 100;

  if (normalized === 1) {
    return `${count} ${one}`;
  }

  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return `${count} ${few}`;
  }

  return `${count} ${many}`;
}
