import { z } from 'zod';
import { SubjectSchema } from './subjectSchema';

const HomePageSchema = z.object({
  title: z.string(),
  description: z.string(),
  opinionDescription: z.string(),
  subjects: z.array(SubjectSchema),
});

export type HomePage = z.infer<typeof HomePageSchema>;
export { HomePageSchema };
