import { z } from 'zod';
import { classTypeSchema } from '@/schemas/classType';

export const opinionVoteSchema = z.enum(['helpful', 'unhelpful']);

/**
 * Public contract of a student opinion. It deliberately has no user id: only the nickname is
 * public, and `isOwn` is what tells the current user's opinions apart.
 */
export const studentOpinionSchema = z.object({
  id: z.string(),
  authorNickname: z.string(),
  createdAt: z.iso.date(),
  content: z.string(),
  courseSlug: z.string(),
  classType: classTypeSchema,
  /** Academic title and full name of the person teaching the class. */
  lecturerName: z.string(),
  academicYear: z.string(),
  votes: z.object({
    helpful: z.int().nonnegative(),
    unhelpful: z.int().nonnegative(),
    own: opinionVoteSchema.nullable(),
  }),
  isOwn: z.boolean(),
});

export const opinionGroupSchema = z.object({
  course: z.object({
    slug: z.string(),
    name: z.string(),
    fieldOfStudy: z.string(),
    degree: z.string(),
    semester: z.int().positive(),
    mode: z.string(),
  }),
  /** Number of all opinions matching the filters; `opinions` holds only the first ones. */
  total: z.int().nonnegative(),
  opinions: z.array(studentOpinionSchema),
});

export const groupedOpinionsSchema = z.object({
  total: z.int().nonnegative(),
  filterOptions: z.object({
    academicYears: z.array(z.string()),
    classTypes: z.array(classTypeSchema),
  }),
  groups: z.array(opinionGroupSchema),
});

export type OpinionVote = z.infer<typeof opinionVoteSchema>;
export type StudentOpinion = z.infer<typeof studentOpinionSchema>;
export type OpinionGroupData = z.infer<typeof opinionGroupSchema>;
export type GroupedOpinions = z.infer<typeof groupedOpinionsSchema>;
