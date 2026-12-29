import { z } from 'zod';
import { CLASS_TYPES, type ClassType } from '@/schemas/classType';

const OPINION_SORT_VALUES = ['najnowsze', 'najstarsze', 'najbardziej-pomocne'] as const;

export type OpinionSort = (typeof OPINION_SORT_VALUES)[number];

export const OPINION_SORT_OPTIONS: { value: OpinionSort; label: string }[] = [
  { value: 'najnowsze', label: 'Najnowsze' },
  { value: 'najstarsze', label: 'Najstarsze' },
  { value: 'najbardziej-pomocne', label: 'Najbardziej pomocne' },
];

/** An empty string means "all", the same way as in the catalog filters. */
export const DEFAULT_OPINION_FILTERS = {
  academicYear: '',
  classType: '' as '' | ClassType,
  sort: 'najnowsze' as OpinionSort,
};

/** Search params of every page listing opinions. Invalid values fall back to the defaults. */
export const opinionFiltersSchema = z.object({
  academicYear: z
    .string()
    .regex(/^(\d{4}\/\d{2})?$/)
    .default(DEFAULT_OPINION_FILTERS.academicYear)
    .catch(DEFAULT_OPINION_FILTERS.academicYear),
  classType: z
    .enum(['', ...CLASS_TYPES])
    .default(DEFAULT_OPINION_FILTERS.classType)
    .catch(DEFAULT_OPINION_FILTERS.classType),
  sort: z
    .enum(OPINION_SORT_VALUES)
    .default(DEFAULT_OPINION_FILTERS.sort)
    .catch(DEFAULT_OPINION_FILTERS.sort),
});

export type OpinionFilters = z.infer<typeof opinionFiltersSchema>;

/** Request params for the given filters; "all" is expressed by leaving the param out. */
export function toOpinionRequestParams({ academicYear, classType, sort }: OpinionFilters) {
  return {
    ...(academicYear ? { academicYear } : {}),
    ...(classType ? { classType } : {}),
    sort,
  };
}
