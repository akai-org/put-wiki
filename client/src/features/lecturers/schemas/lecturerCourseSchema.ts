import { z } from 'zod';
import { classTypeSchema } from '@/schemas/classType';

export const lecturerCourseSchema = z.object({
  slug: z.string(),
  name: z.string(),
  fieldOfStudy: z.string(),
  degree: z.string(),
  mode: z.string(),
  semester: z.int().positive(),
  classType: classTypeSchema,
  hours: z.int().positive(),
  /** Rating of the course, never of the person. `null` when nobody has rated it yet. */
  rating: z.number().min(1).max(5).nullable(),
});

export type LecturerCourse = z.infer<typeof lecturerCourseSchema>;
