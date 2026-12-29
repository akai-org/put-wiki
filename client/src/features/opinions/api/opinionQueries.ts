import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { toOpinionRequestParams, type OpinionFilters } from '../schemas/opinionFiltersSchema';
import {
  groupedOpinionsSchema,
  opinionGroupSchema,
  type GroupedOpinions,
  type OpinionGroupData,
} from '../schemas/studentOpinionSchema';
import { opinionQueryKeys } from './queryKeys';

async function getLecturerOpinions(
  lecturerSlug: string,
  filters: OpinionFilters
): Promise<GroupedOpinions> {
  const response = await api.get(`/api/lecturers/${lecturerSlug}/opinions`, {
    params: toOpinionRequestParams(filters),
  });
  return groupedOpinionsSchema.parse(response.data);
}

async function getLecturerCourseOpinions(
  lecturerSlug: string,
  courseSlug: string,
  filters: OpinionFilters,
  offset: number
): Promise<OpinionGroupData> {
  const response = await api.get(`/api/lecturers/${lecturerSlug}/courses/${courseSlug}/opinions`, {
    params: { ...toOpinionRequestParams(filters), offset },
  });
  return opinionGroupSchema.parse(response.data);
}

const opinionQueries = {
  /** Opinions grouped by course, with the first few opinions of every group. */
  byLecturer: (lecturerSlug: string, filters: OpinionFilters) =>
    queryOptions({
      queryKey: opinionQueryKeys.byLecturer(lecturerSlug, filters),
      queryFn: () => getLecturerOpinions(lecturerSlug, filters),
      staleTime: 1000 * 60, // 1 minute
    }),
  /** Further opinions of one group, starting after the ones returned by `byLecturer`. */
  moreByLecturer: (
    lecturerSlug: string,
    courseSlug: string,
    filters: OpinionFilters,
    initialOffset: number
  ) =>
    infiniteQueryOptions({
      queryKey: opinionQueryKeys.moreByLecturer(lecturerSlug, courseSlug, filters, initialOffset),
      queryFn: ({ pageParam }) =>
        getLecturerCourseOpinions(lecturerSlug, courseSlug, filters, pageParam),
      initialPageParam: initialOffset,
      getNextPageParam: (lastPage, _pages, lastOffset) => {
        const nextOffset = lastOffset + lastPage.opinions.length;
        return lastPage.opinions.length > 0 && nextOffset < lastPage.total ? nextOffset : undefined;
      },
      staleTime: 1000 * 60, // 1 minute
    }),
};

export { opinionQueries };
