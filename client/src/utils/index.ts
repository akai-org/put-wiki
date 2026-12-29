import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { calculateAverage } from '@/utils/calculateAverage';
import { formatDatePl } from '@/utils/formatDatePl';
import { formatRating } from '@/utils/formatRating';
import { getNicknameInitials } from '@/utils/getNicknameInitials';
import { getPaginationRange, type PaginationToken } from '@/utils/getPaginationRange';
import { pluralizePl, type PolishPluralForms } from '@/utils/pluralizePl';

// Theme tokens tailwind-merge cannot guess: without this a font size is taken for a text color
// (and dropped next to a real one), and a custom radius does not replace the default one.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['compact', 'rating', 'card-heading', 'section-heading', 'initials'],
      radius: ['field', 'panel'],
    },
  },
});

function cn(...inputs: ClassValue[]) {
  // eslint-disable-next-line tailwindcss/no-custom-classname
  return twMerge(clsx(inputs));
}

export {
  cn,
  calculateAverage,
  formatDatePl,
  formatRating,
  getNicknameInitials,
  getPaginationRange,
  pluralizePl,
  type PaginationToken,
  type PolishPluralForms,
};
