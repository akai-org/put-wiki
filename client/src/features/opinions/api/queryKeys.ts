import type { OpinionFilters } from '../schemas/opinionFiltersSchema';

export const opinionQueryKeys = {
  all: ['opinions'] as const,
  byLecturer: (lecturerSlug: string, filters: OpinionFilters) =>
    [...opinionQueryKeys.all, 'lecturer', lecturerSlug, filters] as const,
  moreByLecturer: (
    lecturerSlug: string,
    courseSlug: string,
    filters: OpinionFilters,
    initialOffset: number
  ) =>
    [
      ...opinionQueryKeys.byLecturer(lecturerSlug, filters),
      'more',
      courseSlug,
      initialOffset,
    ] as const,
};
