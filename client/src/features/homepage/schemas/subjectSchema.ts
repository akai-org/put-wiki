import { z } from 'zod';

const SubjectSchema = z.object({
  name: z.string(),
  description: z.string(),
  semester: z.number(),
  rating: z.number(),
  numberOfOpinions: z.number(),
  courseSlug: z.string(),
});

type Subject = z.infer<typeof SubjectSchema>;

export type { Subject };
export { SubjectSchema };
