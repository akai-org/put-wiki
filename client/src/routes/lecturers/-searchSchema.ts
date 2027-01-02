import { z } from 'zod';

const FIELD_VALUES = ['informatyka', 'sztuczna-inteligencja', 'automatyka'] as const;
const DEGREE_VALUES = ['i-stopien', 'ii-stopien'] as const;
const CLASS_TYPE_VALUES = ['wyklad', 'cwiczenia', 'laboratorium', 'projekt'] as const;

export const FIELD_OPTIONS = [
  { value: 'informatyka', label: 'Informatyka' },
  { value: 'sztuczna-inteligencja', label: 'Sztuczna inteligencja' },
  { value: 'automatyka', label: 'Automatyka i robotyka' },
] as const satisfies readonly { value: (typeof FIELD_VALUES)[number]; label: string }[];

export const DEGREE_OPTIONS = [
  { value: 'i-stopien', label: 'I stopień' },
  { value: 'ii-stopien', label: 'II stopień' },
] as const satisfies readonly { value: (typeof DEGREE_VALUES)[number]; label: string }[];

export const CLASS_TYPE_OPTIONS = [
  { value: 'wyklad', label: 'wykład' },
  { value: 'cwiczenia', label: 'ćwiczenia' },
  { value: 'laboratorium', label: 'laboratorium' },
  { value: 'projekt', label: 'projekt' },
] as const satisfies readonly { value: (typeof CLASS_TYPE_VALUES)[number]; label: string }[];

export const LECTURERS_DEFAULT_SEARCH = {
  q: '',
  field: '' as '' | (typeof FIELD_VALUES)[number],
  degree: '' as '' | (typeof DEGREE_VALUES)[number],
  classType: '' as '' | (typeof CLASS_TYPE_VALUES)[number],
  page: 1,
};

export const lecturersSearchSchema = z.object({
  q: z.string().default(LECTURERS_DEFAULT_SEARCH.q).catch(LECTURERS_DEFAULT_SEARCH.q),
  field: z
    .enum(['', ...FIELD_VALUES])
    .default(LECTURERS_DEFAULT_SEARCH.field)
    .catch(LECTURERS_DEFAULT_SEARCH.field),
  degree: z
    .enum(['', ...DEGREE_VALUES])
    .default(LECTURERS_DEFAULT_SEARCH.degree)
    .catch(LECTURERS_DEFAULT_SEARCH.degree),
  classType: z
    .enum(['', ...CLASS_TYPE_VALUES])
    .default(LECTURERS_DEFAULT_SEARCH.classType)
    .catch(LECTURERS_DEFAULT_SEARCH.classType),
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(LECTURERS_DEFAULT_SEARCH.page)
    .catch(LECTURERS_DEFAULT_SEARCH.page),
});

export type LecturersSearch = z.infer<typeof lecturersSearchSchema>;
