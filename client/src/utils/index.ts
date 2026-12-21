import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { calculateAverage } from '@/utils/calculateAverage';
import { getPaginationRange, type PaginationToken } from '@/utils/getPaginationRange';
import { pluralizePl, type PolishPluralForms } from '@/utils/pluralizePl';

function cn(...inputs: ClassValue[]) {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return twMerge(clsx(inputs));
}

export {
  cn,
  calculateAverage,
  getPaginationRange,
  pluralizePl,
  type PaginationToken,
  type PolishPluralForms,
};
