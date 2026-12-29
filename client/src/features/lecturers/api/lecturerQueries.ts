import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { api } from '@/lib/api';

import { lecturerSchema, type Lecturer } from '../schemas/lecturerSchema';
import { lecturerCourseSchema, type LecturerCourse } from '../schemas/lecturerCourseSchema';
import { lecturerQueryKeys } from './queryKeys';

async function getLecturer(slug: string): Promise<Lecturer> {
  const response = await api.get(`/api/lecturers/${slug}`);
  return lecturerSchema.parse(response.data);
}

async function getLecturerCourses(slug: string): Promise<LecturerCourse[]> {
  const response = await api.get(`/api/lecturers/${slug}/courses`);
  return z.array(lecturerCourseSchema).parse(response.data);
}

const lecturerQueries = {
  bySlug: (slug: string) =>
    queryOptions({
      queryKey: lecturerQueryKeys.bySlug(slug),
      queryFn: () => getLecturer(slug),
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
  courses: (slug: string) =>
    queryOptions({
      queryKey: lecturerQueryKeys.courses(slug),
      queryFn: () => getLecturerCourses(slug),
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
};

export { lecturerQueries };
